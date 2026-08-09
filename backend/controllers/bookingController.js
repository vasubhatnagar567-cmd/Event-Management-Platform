import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Event from "../models/Event.js";
import { generateBookingId } from "../utils/generateBookingId.js";

export async function createBooking(req, res, next) {
  try {
    const { eventId, numberOfTickets } = req.body;
    const qty = Number(numberOfTickets);

    if (
      !mongoose.Types.ObjectId.isValid(eventId) ||
      !Number.isInteger(qty) ||
      qty < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid event or ticket quantity",
      });
    }

    // Prevent booking for past events
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Atomically reduce available seats
    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        date: { $gte: today },
        availableSeats: { $gte: qty },
      },
      {
        $inc: { availableSeats: -qty },
      },
      {
        new: true,
      }
    );

    if (!event) {
      return res.status(409).json({
        success: false,
        message: "Not enough seats or event is unavailable",
      });
    }

    try {
      const booking = await Booking.create({
        bookingId: generateBookingId(),
        user: req.user._id,
        event: event._id,
        numberOfTickets: qty,
        totalAmount: event.ticketPrice * qty,
      });

      await booking.populate(
        "event",
        "title image date venue city ticketPrice"
      );

      return res.status(201).json({
        success: true,
        message: "Ticket booked successfully",
        data: { booking },
      });
    } catch (err) {
      // Restore seats if booking creation fails
      await Event.findByIdAndUpdate(event._id, {
        $inc: { availableSeats: qty },
      });

      throw err;
    }
  } catch (err) {
    next(err);
  }
}

export async function myBookings(req, res, next) {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("event", "title image date startTime endTime venue address city ticketPrice")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: { bookings } });
  } catch (err) { next(err); }
}

export async function getBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("event", "title image date startTime endTime venue address city ticketPrice organizer")
      .populate("user", "name email");
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
    const isOwner = booking.user._id.toString() === req.user._id.toString();
    const isOrganizer = booking.event.organizer?.toString() === req.user._id.toString();
    if (!isOwner && !isOrganizer && req.user.role !== "admin")
      return res.status(403).json({ success: false, message: "Not authorized" });
    res.json({ success: true, data: { booking } });
  } catch (err) { next(err); }
}

export async function cancelBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
    if (booking.user.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: "Not authorized" });
    if (booking.status === "Cancelled")
      return res.status(400).json({ success: false, message: "Booking is already cancelled" });

    const event = await Event.findById(booking.event);
    if (!event) return res.status(404).json({ success: false, message: "Event not found" });
    if (new Date(event.date) <= new Date())
      return res.status(400).json({ success: false, message: "Past event bookings cannot be cancelled" });

    booking.status = "Cancelled";
    await booking.save();
    await Event.findByIdAndUpdate(event._id, { $inc: { availableSeats: booking.numberOfTickets } });
    res.json({ success: true, message: "Booking cancelled and seats restored" });
  } catch (err) { next(err); }
}
