import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  description: { type: String, required: true, maxlength: 5000 },
  category: { type: String, enum: ["Technology","Music","Sports","Business","Education","Entertainment","Workshop","Other"], required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  venue: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  image: { type: String, default: "" },
  ticketPrice: { type: Number, min: 0, required: true },
  totalCapacity: { type: Number, min: 1, required: true },
  availableSeats: { type: Number, min: 0, required: true },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["Upcoming","Ongoing","Completed","Cancelled"], default: "Upcoming" }
}, { timestamps: true });

eventSchema.index({ title: "text", description: "text", venue: "text", city: "text" });
eventSchema.index({ category: 1, date: 1 });
eventSchema.index({ organizer: 1, date: 1 });
eventSchema.index({ status: 1, date: 1 });
eventSchema.index({ city: 1 });

export default mongoose.model("Event", eventSchema);

