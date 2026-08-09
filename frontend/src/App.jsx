import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

// Public Pages
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// User Pages
import Profile from "./pages/Profile";
import MyBookings from "./pages/MyBookings";

// Organizer Pages
import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import OrganizerEvents from "./pages/organizer/OrganizerEvents";
import CreateEvent from "./pages/organizer/CreateEvent";
import EditEvent from "./pages/organizer/EditEvent";
import EventAttendees from "./pages/organizer/EventAttendees";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminBookings from "./pages/admin/AdminBookings";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <Routes>
        {/* ==================== PUBLIC ROUTES ==================== */}

        <Route path="/" element={<Home />} />

        <Route path="/events" element={<Events />} />

        <Route path="/events/:id" element={<EventDetails />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* ==================== PROTECTED ROUTES ==================== */}

        <Route element={<ProtectedRoute />}>
          {/* User Routes */}

          <Route path="/profile" element={<Profile />} />

          <Route path="/bookings" element={<MyBookings />} />

          {/* ==================== ORGANIZER PORTAL ==================== */}

          <Route element={<RoleRoute roles={["organizer"]} />}>
            {/* Organizer Dashboard */}
            <Route
              path="/organizer"
              element={<OrganizerDashboard />}
            />

            {/* Organizer Events */}
            <Route
              path="/organizer/events"
              element={<OrganizerEvents />}
            />

            {/* Create Event */}
            <Route
              path="/organizer/events/new"
              element={<CreateEvent />}
            />

            {/* Edit Event */}
            <Route
              path="/organizer/events/:id/edit"
              element={<EditEvent />}
            />

            {/* Event Attendees */}
            <Route
              path="/organizer/events/:id/attendees"
              element={<EventAttendees />}
            />
          </Route>

          {/* ==================== ADMIN PORTAL ==================== */}

          <Route element={<RoleRoute roles={["admin"]} />}>
            {/* Admin Dashboard */}
            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

            {/* Manage Users */}
            <Route
              path="/admin/users"
              element={<AdminUsers />}
            />

            {/* Manage Events */}
            <Route
              path="/admin/events"
              element={<AdminEvents />}
            />

            {/* Manage Bookings */}
            <Route
              path="/admin/bookings"
              element={<AdminBookings />}
            />
          </Route>
        </Route>

        {/* ==================== 404 ==================== */}

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>

      <Footer />
    </div>
  );
}