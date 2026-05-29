# Student Management System

A full-stack **MERN** Student Management System built to showcase modern web development skills — aligned with a Full Stack (MERN) developer portfolio.

**Built by:** Sushil Kumar  
**Stack:** React · TypeScript · Node.js · Express · MongoDB · JWT Auth

## Features

- **Authentication** — JWT-based login with admin/teacher roles
- **Dashboard** — Student stats, active/inactive/graduated counts, department breakdown
- **Student CRUD** — Add, edit, delete, and search students
- **Filtering & Pagination** — Search by name/email/ID, filter by status
- **REST API** — Clean Express routes with validation
- **Responsive UI** — Modern sidebar layout with professional styling

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, TypeScript, Vite, React Router |
| Backend  | Node.js, Express, TypeScript        |
| Database | MongoDB, Mongoose                   |
| Auth     | JWT, bcryptjs                       |

## Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

## Quick Start

### 1. Clone & install

```bash
cd "d:\Projects\Student Management System"

# Backend
cd backend
npm install
copy .env.example .env

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_management
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=7d
```

### 3. Seed database (optional)

```bash
cd backend
npm run seed
```

**Demo logins after seeding:**
- Admin: `admin@sms.com` / `admin123`
- Teacher: `teacher@sms.com` / `teacher123`

### 4. Run the app

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

## API Endpoints

| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | `/api/auth/login`     | Login              |
| POST   | `/api/auth/register`  | Register user      |
| GET    | `/api/auth/me`        | Current user       |
| GET    | `/api/students/stats` | Dashboard stats    |
| GET    | `/api/students`       | List students      |
| POST   | `/api/students`       | Create student     |
| PUT    | `/api/students/:id`   | Update student     |
| DELETE | `/api/students/:id`   | Delete student     |

## Project Structure

```
Student Management System/
├── backend/
│   ├── src/
│   │   ├── config/       # Database connection
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/   # JWT auth
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # API routes
│   │   └── server.ts
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/          # Axios API client
│   │   ├── components/   # Layout, modals
│   │   ├── context/      # Auth context
│   │   ├── pages/        # Dashboard, Students, Login
│   │   └── styles/
│   └── package.json
└── README.md
```

## Next.js + PostgreSQL Version

A separate full-stack version using **Next.js 15**, **PostgreSQL**, and **Prisma** is available at:

`D:\Projects\Student-Management-System-Next\`

## License

MIT
