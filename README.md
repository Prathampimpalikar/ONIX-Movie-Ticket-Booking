# 🎬 OINX — Full-Stack Movie Ticket Booking

<div align="center">

<img src="./client/public/images/oinx-logo.png" alt="ONIX Logo" width="200" height="200" style="border-radius: 50%; object-fit: cover;">

<h2>OINX — Movie Ticket Booking</h2>

<p>A full-stack movie discovery, seat selection, booking, and admin management platform with a clean light theme.</p>

<p>
  <strong>🎥 Discover Movies • 💺 Book Seats • ❤️ Save Favorites • 🛠️ Admin Dashboard</strong>
</p>

</div>

---

## ✨ Features

* ☀️ **Light / White Theme UI** — Clean white surfaces, crisp typography, and `#E20137` cinema red accents across all user and admin pages.
* 🎬 **Movie Discovery & Live Search** — Browse trending/upcoming movies, filter by genre, watch trailers, and search movies from the navbar.
* 🔐 **Authentication** — Secure login and session management using Clerk.
* 💺 **Interactive Seat Booking** — Real-time seat layout with VIP Recliner, Executive, and Standard tiers, showtime & theatre selection, and email ticket confirmations.
* 🎟️ **My Bookings & E-Tickets** — View digital QR ticket passes, resend email tickets, complete payments, or cancel bookings.
* ❤️ **Favorites** — Save and manage favorite movies.
* 🛠️ **Admin Dashboard (`/admin`)** — Manage shows (`Dashboard`, `Add Shows`, `List Shows`, `List Bookings`) with live analytics and local/API persistence.
* ⚡ **Full-Stack Backend (`server/`)** — Express API, MongoDB/Mongoose models, Clerk admin protection, TMDB movie fetching, Stripe checkout & webhooks, and Inngest background jobs (10-minute unpaid seat release, confirmation emails, show reminders).

---

## 🛠️ Tech Stack

| Technology | Purpose |
| --- | --- |
| ⚛️ React 19 + Vite | Frontend |
| 🎨 Tailwind CSS v4 | Light Theme UI Styling |
| 🧭 React Router v6 | Client & Admin Routing |
| 🔐 Clerk | Authentication & Admin Roles |
| 🟢 Node.js + Express | Backend REST API |
| 🍃 MongoDB + Mongoose | Database |
| 💳 Stripe | Checkout & Webhooks |
| ⚡ Inngest | Background Jobs & Reminders |

---

## 📂 Project Structure

```text
OINX/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── component/       # Navbar, HeroSection, MovieCard, Footer, admin/*
│   │   ├── context/         # AppContext, BookingsContext, FavoritesContext
│   │   ├── lib/             # emailService, dateFormat, isoTimeFormat, kConverter, timeformat
│   │   └── pages/           # Home, Movie, MovieDetail, SeatLayout, MyBooking, admin/*
│   └── package.json
├── server/                  # Express + MongoDB + Stripe + Inngest backend
│   ├── configs/             # db.js, nodeMailer.js
│   ├── controllers/         # admin, booking, show, stripeWebhooks, user
│   ├── inngest/             # Clerk sync, 10-min seat release, reminders, notifications
│   ├── middleware/          # protectAdmin Clerk role check
│   ├── models/              # User, Movie, Show, Booking
│   ├── routes/              # adminRoutes, bookingRoutes, showRoutes, userRoutes
│   ├── .env.example
│   └── server.js
└── package.json
```

---

## 🚀 Getting Started

### 1. Frontend Setup

```bash
cd client
npm install
npm run dev
```

Optional environment variables in `client/.env.local`:
```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BASE_URL=http://localhost:3000
```

### 2. Backend Setup (Optional for Full-Stack Mode)

```bash
cd server
npm install
cp .env.example .env
# Fill in MONGODB_URI, CLERK keys, STRIPE keys, TMDB_API_KEY, INNGEST & SMTP keys
npm run server
```
