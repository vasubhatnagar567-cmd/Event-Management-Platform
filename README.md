# 🎟️ Event Management Platform

A modern **full-stack MERN Event Management Platform** for discovering events, booking tickets, managing events, tracking attendees, and administering the entire platform.

The application provides dedicated experiences for **Users, Organizers, and Administrators**, with JWT authentication, role-based access control, event CRUD operations, ticket booking, booking cancellation, organizer analytics, and a responsive Tailwind CSS interface.

---

## 🚀 Features

### 👤 User

- Browse available events
- Search and filter events
- View detailed event information
- Book event tickets
- View booking history
- Cancel eligible bookings
- Manage profile information
- Change account password
- JWT-based authentication

### 🎤 Organizer

- Create new events
- Edit existing events
- Delete owned events
- Manage event capacity
- View event attendees
- Track bookings
- View organizer analytics
- Manage personal events

### 🛡️ Admin

- View platform statistics
- Manage registered users
- Change user roles
- Delete users
- Manage all events
- Delete events
- Manage platform bookings
- Monitor overall platform activity

---

## ✨ Key Highlights

- 🔐 JWT Authentication
- 👥 Role-Based Access Control
- 🎫 Ticket Booking System
- ❌ Booking Cancellation
- 📅 Event CRUD Management
- 📊 Organizer Analytics
- 👨‍💼 Admin Dashboard
- 🔎 Event Search & Filtering
- 📱 Responsive UI
- 🗄️ MongoDB Database
- 🌱 Demo Data Seeding
- ⚡ Vite-powered React frontend
- 🔒 Protected Routes
- 🛡️ Backend authorization middleware

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- React Icons
- Context API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- CORS

### Development

- Git
- GitHub
- npm

---

## 🏗️ Application Architecture

```text
Event Management Platform
│
├── Frontend
│   ├── React
│   ├── React Router
│   ├── Context API
│   ├── Axios
│   └── Tailwind CSS
│
├── Backend
│   ├── Node.js
│   ├── Express.js
│   ├── Controllers
│   ├── Routes
│   ├── Middleware
│   └── Models
│
└── Database
    └── MongoDB
```

---

## 📂 Project Structure

```text
event-management-platform/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   ├── eventController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Event.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── eventRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── utils/
│   │   ├── generateBookingId.js
│   │   ├── generateToken.js
│   │   └── validators.js
│   │
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── package.json
├── README.md
└── .gitignore
```

---

# ⚙️ Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/vasubhatnagar567-cmd/Event-Management-Platform.git
cd Event-Management-Platform
```

---

## 2. Install Backend Dependencies

```bash
cd backend
npm install
```

Create a `.env` file:

```bash
copy .env.example .env
```

Configure your environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

> Never commit your `.env` file or expose database credentials, JWT secrets, API keys, or passwords publicly.

---

## 3. Install Frontend Dependencies

Open another terminal or return to the project root:

```bash
cd frontend
npm install
```

Create the frontend environment file:

```bash
copy .env.example .env
```

Configure the frontend API URL if required:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🌱 Seed Demo Data

To populate the database with demo users and events:

```bash
cd backend
npm run seed
```

The seed script creates sample accounts for testing different roles.

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | Admin@123 |
| Organizer | organizer1@example.com | Organizer@123 |
| User | user1@example.com | User@123 |

> These credentials are intended for local/demo development only. Change or remove them before production deployment.

---

# ▶️ Running the Application

From the project root:

```bash
npm install
npm run install-all
npm run dev
```

### Frontend

```text
http://localhost:5173
```

### Backend

```text
http://localhost:5000
```

---

# 🔌 API Reference

## 🔐 Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |

---

## 👤 Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get profile |
| PUT | `/api/users/profile` | Update profile |
| PUT | `/api/users/change-password` | Change password |

---

## 📅 Events

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | Get all events |
| GET | `/api/events/:id` | Get event details |
| POST | `/api/events` | Create event |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |
| GET | `/api/events/organizer/my-events` | Get organizer events |
| GET | `/api/events/:id/attendees` | Get event attendees |

---

## 🎫 Bookings

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings/my-bookings` | Get current user's bookings |
| GET | `/api/bookings/:id` | Get booking details |
| PUT | `/api/bookings/:id/cancel` | Cancel booking |

---

## 🛡️ Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Get admin statistics |
| GET | `/api/admin/users` | Get users |
| PUT | `/api/admin/users/:id/role` | Update user role |
| DELETE | `/api/admin/users/:id` | Delete user |
| GET | `/api/admin/events` | Get all events |
| DELETE | `/api/admin/events/:id` | Delete event |
| GET | `/api/admin/bookings` | Get all bookings |

---

# 🔐 Authentication & Authorization

The application uses **JWT-based authentication** and role-based authorization.

### Supported Roles

```text
USER
ORGANIZER
ADMIN
```

Protected routes are handled using authentication and role-based middleware on the backend and protected route components on the frontend.

---

# 🗄️ Database

The project uses:

**MongoDB + Mongoose**

Main collections/models include:

- Users
- Events
- Bookings

The application uses MongoDB for persistent storage of users, events, and booking information.

---

# 📊 Core Workflow

```text
User
 │
 ├── Register / Login
 │
 ├── Browse Events
 │
 ├── Search / Filter
 │
 ├── View Event
 │
 └── Book Ticket
        │
        ▼
     Booking
        │
        ├── View Booking
        └── Cancel Booking


Organizer
 │
 ├── Create Event
 ├── Edit Event
 ├── Delete Event
 ├── Manage Capacity
 ├── View Attendees
 └── View Analytics


Admin
 │
 ├── Dashboard
 ├── Manage Users
 ├── Manage Roles
 ├── Manage Events
 └── Manage Bookings
```

---

# 📱 Responsive Design

The frontend is designed with responsive layouts to provide a consistent experience across:

- 💻 Desktop
- 📱 Mobile
- 📟 Tablet

The UI is built using **Tailwind CSS** with reusable React components.

---

# 🔒 Security Considerations

This project currently uses a **Bearer JWT stored in browser localStorage**, which is suitable for a portfolio/demo application.

For a production environment, consider implementing:

- Secure HttpOnly cookies
- CSRF protection
- Rate limiting
- Stronger input validation
- Improved password policies
- Security headers
- MongoDB transactions for booking operations
- Better error monitoring
- Production-grade logging
- Secure secret management

---

# 🚧 Future Improvements

Possible future enhancements include:

- 💳 Online payment integration
- 📧 Email booking confirmations
- 🎟️ QR-code based tickets
- 📅 Calendar integration
- 🔔 Real-time notifications
- ⭐ Event reviews and ratings
- ❤️ Favorite events
- 📈 Advanced analytics
- 🖼️ Event image management
- ☁️ Cloud deployment
- 🧪 Automated testing
- 🔄 CI/CD pipeline

---

# 🧪 Testing

Before deployment, test the major application flows:

### User

- Registration
- Login
- Event discovery
- Booking
- Booking cancellation
- Profile management

### Organizer

- Event creation
- Event editing
- Event deletion
- Capacity management
- Attendee management
- Analytics

### Admin

- Dashboard
- User management
- Role management
- Event management
- Booking management

---

# 🌐 Deployment

The application can be deployed using services such as:

- Frontend: Vercel / Netlify
- Backend: Render / Railway
- Database: MongoDB Atlas

Production deployment should use secure environment variables and HTTPS.

---

# 📸 Screenshots

Add screenshots of the main application screens here.

Recommended screenshots:

1. Home Page
2. Events Page
3. Event Details
4. Login / Register
5. User Dashboard
6. Organizer Dashboard
7. Create Event
8. Admin Dashboard

Example:

```md
![Home Page](screenshots/home.png)
![Events Page](screenshots/events.png)
![Admin Dashboard](screenshots/admin-dashboard.png)
```

---

# 📌 Project Status

🟢 **Active Development**

The core event management, authentication, booking, organizer, and admin functionality has been implemented.

---

# 👨‍💻 Author

**Vasu Bhatnagar**

GitHub:  
https://github.com/vasubhatnagar567-cmd

---

## ⭐ Support

If you find this project useful or interesting, consider giving it a ⭐ on GitHub.

---

## 📄 License

This project is intended for educational and portfolio purposes.