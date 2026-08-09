import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";
import Event from "./models/Event.js";
import Booking from "./models/Booking.js";
import { generateBookingId } from "./utils/generateBookingId.js";

const users = [
  { name: "Admin User", email: "admin@example.com", password: "Admin@123", role: "admin" },
  { name: "Aarav Organizer", email: "organizer1@example.com", password: "Organizer@123", role: "organizer" },
  { name: "Meera Organizer", email: "organizer2@example.com", password: "Organizer@123", role: "organizer" },
  { name: "Vasu User", email: "user1@example.com", password: "User@123", role: "user" },
  { name: "Rahul User", email: "user2@example.com", password: "User@123", role: "user" },
  { name: "Priya User", email: "user3@example.com", password: "User@123", role: "user" },
  { name: "Karan User", email: "user4@example.com", password: "User@123", role: "user" },
  { name: "Ananya User", email: "user5@example.com", password: "User@123", role: "user" }
];

await mongoose.connect(process.env.MONGO_URI);
await Promise.all([User.deleteMany(), Event.deleteMany(), Booking.deleteMany()]);
const created = await User.create(users);
const organizers = created.filter(u => u.role === "organizer");
const normalUsers = created.filter(u => u.role === "user");

const categories = ["Technology","Music","Sports","Business","Education","Entertainment","Workshop","Other"];
const cities = ["Noida","Delhi","Gurugram","Bengaluru","Mumbai","Pune","Hyderabad","Jaipur","Dehradun","Chandigarh"];

const events = Array.from({ length: 10 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() + i + 3);
  const capacity = 80 + i * 20;
  return {
    title: [
      "Future Tech Summit", "Indie Music Night", "Startup Growth Meetup", "AI Workshop",
      "Corporate Leadership Forum", "City Sports Fest", "Design & Product Conference",
      "Digital Marketing Masterclass", "Developer Community Day", "Entrepreneurship Bootcamp"
    ][i],
    description: "A professionally organized event designed for learning, networking and meaningful experiences.",
    category: categories[i % categories.length],
    date,
    startTime: "10:00",
    endTime: "17:00",
    venue: `Convention Hall ${i + 1}`,
    address: `${100 + i}, Main Event Road`,
    city: cities[i % cities.length],
    image: `https://images.unsplash.com/photo-${[
      "1505373877841-8d25f7d46678","1492684223066-81342ee5ff62","1540575467063-178a50c2df87",
      "1531058020387-3be344556be6","1511578314322-379afb476865","1517457373958-b7bdd4587205",
      "1497366754035-f200968a6e72","1556761175-b413da4baf72","1516321318423-f06f85e504b3",
      "1521737711867-e3b97375f902"
    ][i]}`,
    ticketPrice: 499 + i * 150,
    totalCapacity: capacity,
    availableSeats: capacity,
    organizer: organizers[i % organizers.length],
    status: "Upcoming"
  };
});
const createdEvents = await Event.create(events);

for (let i = 0; i < 5; i++) {
  const event = createdEvents[i];
  const qty = 1 + (i % 3);
  event.availableSeats -= qty;
  await event.save();
  await Booking.create({
    bookingId: generateBookingId(),
    user: normalUsers[i % normalUsers.length],
    event: event._id,
    numberOfTickets: qty,
    totalAmount: qty * event.ticketPrice
  });
}

console.log("Seed completed.");
console.log("Admin: admin@example.com / Admin@123");
console.log("Organizer: organizer1@example.com / Organizer@123");
console.log("User: user1@example.com / User@123");
await mongoose.disconnect();
