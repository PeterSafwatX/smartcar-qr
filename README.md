# 🚗 SmartCar QR

**Reach any vehicle owner instantly — no phone number required.**

SmartCar QR gives every registered vehicle a unique QR code. Anyone can scan it to message the owner, report a blocked car, or send an emergency alert with their location — all without ever seeing a private phone number. Registered users get a persistent inbox; anonymous scanners are still tracked so their conversation can carry over if they sign up later.

---

## Table of Contents

- [Features](#features)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [API Overview](#api-overview)
- [Deployment](#deployment)

---

## ✨ Features

- 📝 **Simple onboarding** — sign up, complete your profile, register your vehicle, and get a QR code in one flow
- 🔒 **Private QR contact** — visitors can message you without ever seeing your phone number
- 🚨 **Emergency alerts** — one-tap emergency notifications with GPS location
- 🚧 **Blocked-car reports** — quick, predefined messages for common situations
- 📩 **Unified inbox** — a single place for all conversations, with unread tracking and quick replies
- 🕵️ **Anonymous-friendly** — people can reach out without an account, and claim that conversation later by signing up
- 🔧 **Vehicle services directory** — browse, search, and filter 10 automotive services across Egyptian governorates
- 📲 **Installable PWA** — works like a native app on desktop, Android, and iOS (Add to Home Screen)
- 🌗 **Light & dark themes** — accessible contrast, unified buttons, and keyboard-accessible modals

---

## 🔄 How It Works

### 🚘 For vehicle owners
1. **Sign up** and complete your profile — personal details, an emergency contact, and your vehicle info.
2. Get a **unique QR code** for your vehicle, ready to download, copy, or print.
3. Manage everything from your dashboard — profile, password, appearance, QR code, and messages.

### 📱 For anyone scanning a QR code
1. **Scan** the code on a vehicle to open its public contact page — no login needed.
2. Choose an action: send an **automated or custom message**, report a **blocked vehicle**, or trigger an **emergency alert** (shares your GPS location).
3. The owner receives it instantly in their inbox. If you're logged in, it starts a proper conversation. If not, you're shown as **Unknown** — but your messages stay grouped together.

### 🔄 Anonymous → registered handoff
If you message someone anonymously and later create an account, your previous messages are automatically linked to your new profile. The owner sees your username instead of "Unknown," and the full conversation history is preserved.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, PWA (`vite-plugin-pwa`) |
| Backend | Node.js, Express 5, JWT authentication |
| Database | PostgreSQL (Supabase + RLS), Prisma ORM |
| Deployment | Vercel (separate Backend & Frontend projects) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm
- A PostgreSQL database (Supabase recommended)

### 1. Clone and install

```bash
git clone https://github.com/PeterSafwatX/smartcar-qr.git
cd "SmartCar QR"

cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` in both `backend/` and `frontend/`, and fill in your values (see [Environment Variables](#environment-variables)).

### 3. Set up the database

```bash
cd backend
npx prisma generate
npx prisma migrate deploy
npm run seed:services   # seeds the 10 Egyptian automotive services
```

### 4. Run the app

```bash
# Terminal 1 — backend
cd backend
npm run dev        # runs on http://localhost:3000

# Terminal 2 — frontend
cd frontend
npm run dev        # runs on http://localhost:5173
```

Open `http://localhost:5173`, sign up, complete registration, and you're in.

---

## 🔐 Environment Variables

**Backend (`backend/.env`)**

```env
PORT=3000
DATABASE_URL="your-supabase-transaction-pooler-url?pgbouncer=true"
DIRECT_URL="your-supabase-session-pooler-url"
JWT_SECRET="a-strong-random-secret"
```

**Frontend (`frontend/.env`)**

```env
VITE_API_URL=http://localhost:3000/api
```

> Never commit `.env` files or secrets to version control.

---

## 📁 Project Structure

```text
SmartCar QR/
├── backend/
│   ├── api/               # Vercel serverless entry (index.js)
│   ├── controllers/       # Route logic (auth, registration, messages, qr, services, users, vehicles)
│   ├── middleware/        # JWT authentication middleware
│   ├── prisma/            # Database schema and migrations
│   ├── routes/            # Express API route definitions
│   ├── scripts/           # Seed and smoke-test scripts
│   ├── utils/             # Helpers (JWT, passwords, QR tokens, anonymous IDs, claiming)
│   ├── validators/        # Request validation
│   ├── db.js              # PrismaClient with @prisma/adapter-pg
│   ├── prisma.config.ts   # Prisma CLI configuration
│   ├── server.js          # Express application entry
│   └── vercel.json        # Vercel Node routing config
│
├── frontend/
│   ├── public/            # Brandmark, hero images, and PWA icons
│   ├── src/
│   │   ├── components/    # Shared UI components (Button, Modal, PasswordField, profile/)
│   │   ├── constants/     # App config and service types
│   │   ├── context/       # Auth and message polling context
│   │   ├── hooks/         # Reusable polling hook
│   │   ├── pages/         # Landing, auth, dashboard, users, and public ScannedQR pages
│   │   ├── services/      # Centralized API client
│   │   ├── styles/        # Auth stylesheet
│   │   └── utils/         # Anonymous device ID and theme helpers
│   ├── vercel.json        # SPA rewrites and PWA cache headers
│   └── vite.config.js     # Vite + VitePWA configuration
│
├── README.md
└── USERSTORIES.md
```

---

## 🔌 API Overview

| Endpoint | Method | Auth | Description |
|---|---|---|---|
| `/api/test-db` | GET | Public | Verify Supabase PostgreSQL connection |
| `/api/auth/signup` | POST | Public | Create an account (and claim anonymous messages if present) |
| `/api/auth/login` | POST | Public | Log in |
| `/api/auth/me` | GET / PUT | Bearer | View or update your profile |
| `/api/auth/password` | PUT | Bearer | Change password |
| `/api/registration` | POST | Bearer | Complete registration and generate a QR code |
| `/api/services` | GET | Public | List the 10 Egyptian vehicle services |
| `/api/users` | GET | Bearer | List registered users and their vehicle QR links |
| `/api/vehicles/me/qr` | GET | Bearer | Get the authenticated user's vehicle and QR token |
| `/api/vehicles/:vehicleId/qr` | GET | Bearer | Get a specific owned vehicle's QR info |
| `/api/qr/:token` | GET | Public | Look up a vehicle by its QR code (without exposing phone number) |
| `/api/qr/:token/message` | POST | Optional | Send a message or emergency alert via a scanned QR code |
| `/api/messages` | GET | Bearer | List your conversation threads |
| `/api/messages/send` | POST | Bearer | Send a reply in a thread (also aliased at `/api/messages/reply`) |
| `/api/messages/read` | POST | Bearer | Mark a thread as read |

Full request/response details are documented in the codebase.

---

## 🌐 Deployment

- **Backend (`https://smartcar-qr-backend-omega.vercel.app`)** — Vercel project with Root Directory set to `backend` (`DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`)
- **Frontend (`https://smartcar-qrrr.vercel.app`)** — Vercel project with Root Directory set to `frontend` (`VITE_API_URL=https://smartcar-qr-backend-omega.vercel.app/api`)
- **Database** — Supabase PostgreSQL, migrated via `npx prisma migrate deploy`, seeded via `npm run seed:services`, with Row Level Security (RLS) enabled on `public` tables

---

**🚗 SmartCar QR** — *Scan it. Reach them. Keep moving.*
