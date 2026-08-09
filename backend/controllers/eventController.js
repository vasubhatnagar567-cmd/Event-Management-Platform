import mongoose from "mongoose";
import Event from "../models/Event.js";
import Booking from "../models/Booking.js";
import { isStartTimeBeforeEndTime, sanitizeString } from "../utils/validators.js";

function deriveStatus(date) {
  const now = new Date();
  const d = new Date(date);
  if (d < now) return "Completed";
  return "Upcoming";
}

export async function listEvents(req, res, next) {
  try {
    const { search, category, city, sort = "date", order = "asc", date, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.$text = { $search: search.trim() };
    }
    if (category && category !== "All") filter.category = category;
    if (city && city.trim()) filter.city = { $regex: city.trim(), $options: "i" };
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(end.getDate() + 1);
      filter.date = { $gte: start, $lt: end };
    }

    const sortMap = { date: "date", price: "ticketPrice", title: "title" };
    const sortField = sortMap[sort] || "date";
    const sortOrder = order === "desc" ? -1 : 1;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    const [events, total] = await Promise.all([
      Event.find(filter)
        .populate("organizer", "name email")
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(limitNum),
      Event.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: {
        events,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          pages: Math.ceil(total / limitNum) || 1
        }
      }
    });
  } catch (err) { next(err); }
}

export async function getEvent(req, res, next) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return res.status(400).json({ success: false, message: "Invalid event ID" });
    const event = await Event.findById(req.params.id).populate("organizer", "name email");
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });
    res.json({ success: true, data: { event } });
  } catch (err) { next(err); }
}

function normalizeEvent(body, existing = {}) {
  const totalCapacity = Number(body.totalCapacity);
  return {
    title: sanitizeString(body.title),
    description: sanitizeString(body.description),
    category: sanitizeString(body.category),
    date: body.date,
    startTime: sanitizeString(body.startTime),
    endTime: sanitizeString(body.endTime),
    venue: sanitizeString(body.venue),
    address: sanitizeString(body.address),
    city: sanitizeString(body.city),
    image: sanitizeString(body.image) || "",
    ticketPrice: Number(body.ticketPrice),
    totalCapacity,
    availableSeats: existing.availableSeats ?? totalCapacity,
    status: body.status || deriveStatus(body.date)
  };
}

export async function createEvent(req, res, next) {
  try {
    const data = normalizeEvent(req.body);
    if (!data.title || !data.description || !data.date || !data.startTime || !data.endTime || !data.venue || !data.address || !data.city || !data.category)
      return res.status(400).json({ success: false, message: "Please fill all required event fields" });
    if (!Number.isFinite(data.ticketPrice) || data.ticketPrice < 0 || !Number.isInteger(data.totalCapacity) || data.totalCapacity < 1)
      return res.status(400).json({ success: false, message: "Invalid price or capacity" });
    if (!isStartTimeBeforeEndTime(data.startTime, data.endTime))
      return res.status(400).json({ success: false, message: "Event start time must be before end time" });

    const event = await Event.create({ ...data, organizer: req.user._id });
    res.status(201).json({ success: true, message: "Event created successfully", data: { event } });
  } catch (err) { next(err); }
}

export async function updateEvent(req, res, next) {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });
    if (event.organizer.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: "You can only edit your own events" });

    // Accurately calculate active confirmed sold tickets directly from Booking model
    const confirmedAgg = await Booking.aggregate([
      { $match: { event: event._id, status: "Confirmed" } },
      { $group: { _id: null, total: { $sum: "$numberOfTickets" } } }
    ]);
    const sold = confirmedAgg[0]?.total || 0;

    const newCapacity = Number(req.body.totalCapacity);
    if (Number.isInteger(newCapacity) && newCapacity < sold)
      return res.status(400).json({ success: false, message: `Capacity cannot be lower than ${sold} already confirmed tickets sold` });

    const data = normalizeEvent(req.body, event);
    if (!isStartTimeBeforeEndTime(data.startTime, data.endTime))
      return res.status(400).json({ success: false, message: "Event start time must be before end time" });

    if (Number.isInteger(newCapacity)) {
      data.availableSeats = newCapacity - sold;
    }

    Object.assign(event, data);
    await event.save();
    res.json({ success: true, message: "Event updated successfully", data: { event } });
  } catch (err) { next(err); }
}

export async function deleteEvent(req, res, next) {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });
    if (event.organizer.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: "You can only delete your own events" });
    const activeBooking = await Booking.exists({ event: event._id, status: "Confirmed" });
    if (activeBooking) return res.status(409).json({ success: false, message: "Cannot delete an event with active confirmed bookings" });

    // Clean up any remaining cancelled bookings to prevent orphaned references
    await Booking.deleteMany({ event: event._id });
    await event.deleteOne();
    res.json({ success: true, message: "Event deleted successfully" });
  } catch (err) { next(err); }
}

export async function myEvents(req, res, next) {
  try {
    const events = await Event.find({ organizer: req.user._id }).sort({ date: 1 });
    res.json({ success: true, data: { events } });
  } catch (err) { next(err); }
}

export async function organizerDashboard(req, res, next) {
  try {
    const organizerId = req.user._id;

    // Get all events created by this organizer
    const events = await Event.find({
      organizer: organizerId,
    }).sort({ date: 1 });

    const eventIds = events.map((event) => event._id);

    const totalEvents = events.length;

    const upcomingEvents = events.filter(
      (event) => new Date(event.date) >= new Date()
    ).length;

    // Overall organizer statistics
    const [ticketAgg, revenueAgg] = await Promise.all([
      Booking.aggregate([
        {
          $match: {
            event: { $in: eventIds },
            status: "Confirmed",
          },
        },
        {
          $group: {
            _id: null,
            tickets: { $sum: "$numberOfTickets" },
          },
        },
      ]),

      Booking.aggregate([
        {
          $match: {
            event: { $in: eventIds },
            status: "Confirmed",
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: "$totalAmount" },
          },
        },
      ]),
    ]);

    // Event-wise tickets sold and revenue
    const eventStats = await Booking.aggregate([
      {
        $match: {
          event: { $in: eventIds },
          status: "Confirmed",
        },
      },
      {
        $group: {
          _id: "$event",
          ticketsSold: {
            $sum: "$numberOfTickets",
          },
          revenue: {
            $sum: "$totalAmount",
          },
        },
      },
    ]);

    // Convert aggregation result into a Map
    const eventStatsMap = new Map(
      eventStats.map((item) => [
        item._id.toString(),
        {
          ticketsSold: item.ticketsSold,
          revenue: item.revenue,
        },
      ])
    );

    // Attach sales statistics to every event
    const eventsWithStats = events.map((event) => {
      const stats = eventStatsMap.get(event._id.toString()) || {
        ticketsSold: 0,
        revenue: 0,
      };

      return {
        ...event.toObject(),
        ticketsSold: stats.ticketsSold,
        revenue: stats.revenue,
      };
    });

    res.json({
      success: true,
      data: {
        stats: {
          totalEvents,
          upcomingEvents,
          totalTicketsSold: ticketAgg[0]?.tickets || 0,
          totalRevenue: revenueAgg[0]?.revenue || 0,
        },
        events: eventsWithStats,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function attendees(req, res, next) {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin")
      return res.status(403).json({ success: false, message: "Not authorized" });

    const bookings = await Booking.find({ event: event._id, status: "Confirmed" })
      .populate("user", "name email")
      .sort({ bookingDate: -1 });

    res.json({ success: true, data: { bookings } });
  } catch (err) { next(err); }
}

