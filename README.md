# Full-Stack Authentication Project with Unique JWT Keys Per User

## 🎯 Project Overview
Complete authentication system where each user has their own unique JWT secret key for maximum security isolation.

## ✅ What's Been Implemented

### Backend (Node.js + Express + Prisma + MySQL)
- ✅ User registration with unique JWT secrets
- ✅ Login with user-specific JWT verification
- ✅ Protected profile endpoint
- ✅ Password hashing with bcrypt
- ✅ Database schema with Prisma ORM
- ✅ Security middleware and validation

### Frontend (React + Vite + Tailwind CSS)
- ✅ User registration form
- ✅ Login form with validation
- ✅ Protected profile page
- ✅ Authentication context
- ✅ Private route protection
- ✅ API integration with interceptors

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MySQL database access

### Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend runs on: http://localhost:5000

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:5173

## 🔐 Unique JWT Implementation

Each user gets their own cryptographically secure JWT secret (96-character hex string) stored in the database. This ensures:

1. **Complete Isolation**: User A's token cannot access User B's data
2. **Enhanced Security**: Even if one secret is compromised, other users remain secure
3. **Token Validation**: Always uses the user's specific secret from database

## 📱 Available Routes

### API Endpoints
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Authenticate user
- `GET /api/auth/profile` - Get user profile (protected)
- `GET /health` - Health check

### Frontend Routes
- `/login` - Login page
- `/register` - Registration page
- `/profile` - User profile (protected)
- `/` - Redirects to profile

## 🧪 Testing the Application

1. **Start both servers** (backend and frontend)
2. **Visit** http://localhost:5173
3. **Register** a new account
4. **Login** with your credentials
5. **View** your profile page

## 🔧 Environment Variables

### Backend (.env)
```env
DATABASE_URL="mysql://root:mariabelajar@if.unismuh.ac.id:3388/aliya"
PORT=5000
NODE_ENV=development
BCRYPT_ROUNDS=12
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🏗️ Project Structure

```
auth-jwt/
├── backend/
│   ├── src/
│   │   ├── controllers/auth.controller.js
│   │   ├── middleware/auth.js
│   │   ├── routes/auth.routes.js
│   │   └── utils/jwt.js
│   ├── prisma/schema.prisma
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── contexts/AuthContext.jsx
│       ├── services/api.js
│       └── App.jsx
└── plan.md
```

## ✨ Key Features

- 🔐 Unique JWT secrets per user
- 🛡️ Secure password hashing
- 🚀 Modern React with hooks
- 📱 Responsive Tailwind UI
- 🔄 Auto token refresh handling
- 🎯 Protected route system
- ✅ Form validation
- 🌐 CORS enabled
- 🧪 Error handling

The application is now ready for testing and development!
