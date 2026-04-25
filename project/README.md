# Creators Platform – User Registration

A full-stack user registration app built with React, Express, and MongoDB.

## Project Structure

```
project/

├── client/          # React frontend (Vite)
│   └── src/
│       ├── pages/
│       │   ├── Register.jsx   ← Main registration form
│       │   └── Login.jsx      ← Placeholder for next lesson
│       ├── App.jsx
│       └── main.jsx
└── server/          # Express backend
    ├── models/
    │   └── User.js
    ├── controllers/
    │   └── userController.js
    ├── routes/
    │   └── userRoutes.js
    └── index.js
```

## Setup & Run

### Prerequisites
- Node.js v16+
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Install all dependencies
```bash
npm run install:all
```

### 2. Configure environment
Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/creators-platform
JWT_SECRET=your_jwt_secret_key_here
```

### 3. Start both servers
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:5000

## API Endpoint

### POST `/api/users/register`
**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": { "_id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

## Features
- ✅ React registration form with 4 fields
- ✅ Client-side validation (name, email, password, confirm password)
- ✅ Error messages per field
- ✅ Loading state during submission
- ✅ Success message + auto-redirect to login
- ✅ Backend validation (Express)
- ✅ Password hashing with bcryptjs
- ✅ MongoDB data persistence
- ✅ CORS + Vite proxy configured
