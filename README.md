# Event Management Platform

A full-stack MERN event management platform with JWT authentication, role-based access control, event CRUD, ticket booking, booking cancellation, organizer analytics, admin management, responsive Tailwind UI, and MongoDB seed data.

## Roles

- **User:** browse/search/filter events, book tickets, view/cancel eligible bookings, manage profile.
- **Organizer:** create/edit/delete own events, manage capacity, view attendees and organizer analytics.
- **Admin:** platform statistics, users/roles, events, and bookings management.

## Tech Stack

React + Vite, Tailwind CSS, React Router, Axios, React Icons, Context API, Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs, dotenv, CORS.

## Setup

### 1. Backend
```bash
cd backend
npm install
copy .env.example .env
```
Set `MONGO_URI` and `JWT_SECRET` in `.env`.

### 2. Frontend
```bash
cd frontend
npm install
copy .env.example .env
```

### 3. Seed demo data
```bash
cd backend
npm run seed
```

Demo credentials:
- Admin: `admin@example.com` / `Admin@123`
- Organizer: `organizer1@example.com` / `Organizer@123`
- User: `user1@example.com` / `User@123`

### 4. Run
From the root:
```bash
npm install
npm run install-all
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## API

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me`

### Users
- GET `/api/users/profile`
- PUT `/api/users/profile`
- PUT `/api/users/change-password`

### Events
- GET `/api/events`
- GET `/api/events/:id`
- POST `/api/events`
- PUT `/api/events/:id`
- DELETE `/api/events/:id`
- GET `/api/events/organizer/my-events`
- GET `/api/events/:id/attendees`

### Bookings
- POST `/api/bookings`
- GET `/api/bookings/my-bookings`
- GET `/api/bookings/:id`
- PUT `/api/bookings/:id/cancel`

### Admin
- GET `/api/admin/dashboard`
- GET `/api/admin/users`
- PUT `/api/admin/users/:id/role`
- DELETE `/api/admin/users/:id`
- GET `/api/admin/events`
- DELETE `/api/admin/events/:id`
- GET `/api/admin/bookings`

## Notes

This project uses a Bearer JWT stored in browser localStorage for a simple portfolio/demo setup. For a production deployment, prefer secure HttpOnly cookies, CSRF protection, rate limiting, stricter validation, and a transactional booking strategy such as MongoDB sessions/transactions.
