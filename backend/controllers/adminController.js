import User from "../models/User.js";
import Event from "../models/Event.js";
import Booking from "../models/Booking.js";

export async function dashboard(req, res, next) {
  try {
    const [totalUsers, totalOrganizers, totalEvents, totalBookings, ticketAgg, revenueAgg] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "organizer" }),
      Event.countDocuments(),
      Booking.countDocuments(),
      Booking.aggregate([{ $match: { status: "Confirmed" } }, { $group: { _id: null, tickets: { $sum: "$numberOfTickets" } } }]),
      Booking.aggregate([{ $match: { status: "Confirmed" } }, { $group: { _id: null, revenue: { $sum: "$totalAmount" } } }])
    ]);
    res.json({ success: true, data: {
      stats: { totalUsers, totalOrganizers, totalEvents, totalBookings, totalTicketsSold: ticketAgg[0]?.tickets || 0, totalRevenue: revenueAgg[0]?.revenue || 0 }
    }});
  } catch (err) { next(err); }
}

export async function users(req, res, next) {
  try {
    const data = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ success: true, data: { users: data } });
  } catch (err) { next(err); }
}

export async function changeRole(req, res, next) {
  try {
    const { role } = req.body;
    if (!["user","organizer","admin"].includes(role))
      return res.status(400).json({ success: false, message: "Invalid role" });
    if (req.params.id === req.user._id.toString() && role !== "admin")
      return res.status(400).json({ success: false, message: "You cannot remove your own admin role" });
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: "Role updated", data: { user } });
  } catch (err) { next(err); }
}

export async function deleteUser(req, res, next) {
  try {
    if (req.params.id === req.user._id.toString())
      return res.status(400).json({ success: false, message: "You cannot delete yourself" });
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // Clean up bookings made by this user
    await Booking.deleteMany({ user: user._id });

    // Clean up events organized by this user and their bookings
    const userEvents = await Event.find({ organizer: user._id });
    const eventIds = userEvents.map(e => e._id);
    if (eventIds.length) {
      await Booking.deleteMany({ event: { $in: eventIds } });
      await Event.deleteMany({ _id: { $in: eventIds } });
    }

    await user.deleteOne();
    res.json({ success: true, message: "User and associated events/bookings deleted" });
  } catch (err) { next(err); }
}

export async function events(req, res, next) {
  try {
    const events = await Event.find().populate("organizer", "name email").sort({ createdAt: -1 });
    res.json({ success: true, data: { events } });
  } catch (err) { next(err); }
}

export async function deleteEvent(req, res, next) {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });

    await Booking.deleteMany({ event: event._id });
    await event.deleteOne();
    res.json({ success: true, message: "Event and associated bookings deleted by admin" });
  } catch (err) { next(err); }
}

export async function bookings(req, res, next) {
  try {
    const data = await Booking.find()
      .populate("user", "name email")
      .populate("event", "title date ticketPrice")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: { bookings: data } });
  } catch (err) { next(err); }
}

