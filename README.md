# Finance Tracker

A full-stack personal finance tracking app built with React, Node.js, Express, and MongoDB.

## Tech Stack

**Frontend**
- React 18 + Vite
- React Router v6
- Tailwind CSS
- Recharts (data visualization)
- Axios

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcryptjs

## Getting Started

### Prerequisites

- Node.js
- MongoDB (local or Atlas)

### 1. Clone the repo

```bash
git clone <repo-url>
cd finance-tracker
```

### 2. Set up the server

```bash
cd server
cp .env.example .env
```

Edit `.env` with your values:

```env
MONGO_URI=mongodb://localhost:27017/finance_tracker
JWT_SECRET=your_secret_key
PORT=5000
```

Install dependencies and start:

```bash
npm install
npm run dev
```

### 3. Set up the client

From the project root:

```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the API on `http://localhost:5000`.

## Features

- User registration and login with JWT auth
- Add, view, and manage income/expense transactions
- Dashboard with summary cards and charts
- Protected routes
- Light/dark theme support
