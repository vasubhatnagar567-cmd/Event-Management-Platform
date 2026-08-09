import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  myEvents,
  attendees,
  organizerDashboard,
} from "../controllers/eventController.js";
const router = Router();
router.get("/", listEvents);
router.get("/organizer/my-events", protect, authorize("organizer"), myEvents);
router.get(
  "/organizer/dashboard",
  protect,
  authorize("organizer"),
  organizerDashboard
);
router.get("/:id/attendees", protect, authorize("organizer", "admin"), attendees);
router.get("/:id", getEvent);
router.post("/", protect, authorize("organizer"), createEvent);
router.put("/:id", protect, authorize("organizer"), updateEvent);
router.delete("/:id", protect, authorize("organizer"), deleteEvent);
export default router;
