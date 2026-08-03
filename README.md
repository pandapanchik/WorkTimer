# 🔥 Kebab WMS — Work Management System

A full-stack work time tracking and management system for a kebab restaurant chain in Poland.

---

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 18 + Tailwind CSS + Vite |
| Backend  | Node.js + Express |
| Database | PostgreSQL |
| Auth     | JWT tokens |

---

## Project Structure

```
kebab-wms/
├── database/
│   └── schema.sql          ← Full PostgreSQL schema + seed data (17 branches)
├── backend/
│   ├── server.js           ← Express app entry point
│   ├── db/index.js         ← PostgreSQL connection pool
│   ├── middleware/auth.js  ← JWT authentication + role checking
│   └── routes/
│       ├── auth.js         ← Login, /me, change-password
│       ├── workers.js      ← CRUD for workers
│       ├── branches.js     ← Branch management
│       ├── schedules.js    ← Weekly schedule management
│       ├── timetracking.js ← Start/Stop work, suspicious time approval
│       ├── reports.js      ← Hours + salary reports
│       ├── requests.js     ← Day-off requests
│       ├── notifications.js
│       ├── messages.js
│       ├── activity.js     ← Audit log
│       └── settings.js     ← App settings + public holidays
└── frontend/
    └── src/
        ├── pages/admin/    ← All 11 admin pages
        ├── pages/worker/   ← All 9 worker pages
        ├── contexts/       ← Auth + Language context
        ├── data/mockData.js ← Full mock data (runs without backend)
        └── i18n/index.js   ← EN / PL / UZ translations
```

---

## Quick Start (Frontend only — no backend needed)

The frontend runs with mock data out of the box:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 and log in with any demo account shown on the login page.

---

## Full Stack Setup

### 1. Database

```bash
createdb kebab_wms
psql kebab_wms < database/schema.sql
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env — set DATABASE_URL and JWT_SECRET
npm run dev
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Demo Accounts

| ID   | Password | Role          |
|------|----------|---------------|
| 1000 | KB-1000  | Super Admin   |
| 1001 | KB-1001  | Local Manager |
| 1005 | KB-1005  | Cook          |
| 1015 | KB-1015  | Girl Worker   |
| 1021 | KB-1021  | Driver        |

---

## Features

### Admin Panel
- **Dashboard** — Live stats: workers active now, understaffed branches, alerts, today's payroll
- **Workers** — Add/edit/delete workers, show/hide passwords, role management
- **Branches** — All 17 branches, shift times, tolerance per branch
- **Cooks' Schedule** — Interactive weekly schedule (click cells to cycle shifts)
- **Girls' Schedule** — Completely separate, hidden from cooks
- **Reports** — Hours and salary by worker and branch, filterable by period
- **Alerts** — Missing departures, suspicious times, no-shows, double-branch conflicts
- **Requests** — Approve/reject day-off and sick leave requests
- **Messages** — Broadcast or individual messages
- **Activity Log** — Full audit trail
- **Settings** — Language, public holidays, suspicious time threshold

### Worker Panel
- **Dashboard** — Today's shift, weekly/monthly earnings, quick actions
- **Schedule** — Personal weekly schedule with day-by-day view
- **Work Time** — Start/Stop Work buttons with animated clock and real-time earnings
- **Salary** — Earnings chart, breakdown by day/week
- **History** — Previous weeks collapsible with full time records
- **Shift Swap** — Search workers, send/accept/reject swap requests
- **Requests** — Submit day-off/sick requests with reason
- **Notifications** — Real-time updates (schedule, swaps, requests)
- **Profile** — Personal info, read-only (password changed by admin only)

### Business Rules Implemented
- Shift type auto-detected from arrival time
- Tolerance window for arrival and departure
- Early arrival only counted if admin grants permission
- Suspicious time flagging → local manager approval
- Od X: departure entered by manager
- Girl worker / Cook schedule isolation
- Double-branch conflict detection
- Friday/Saturday 2.Zmiana ends later (05:00)
- Shift belongs to the day it started (past midnight rule)

### Languages
- 🇬🇧 English
- 🇵🇱 Polish (Polski)
- 🇺🇿 Uzbek (O'zbek)
