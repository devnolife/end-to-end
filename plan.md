# Full-Stack Authentication Project with Unique JWT Keys Per User

## Project Overview
Create a complete authentication system where each user has their own unique JWT secret key, ensuring maximum security isolation between users.

## Tech Stack
- **Frontend**: React.js with Vite
- **Backend**: Node.js with Express.js
- **Database**: MySQL with Prisma ORM
- **Authentication**: JWT with unique keys per user
- **Additional**: bcrypt for password hashing, CORS enabled

## Database Schema Requirements

### User Model (Prisma Schema)
```prisma
model User {
  id          Int      @id @default(autoincrement())
  email       String   @unique
  username    String   @unique
  password    String   // bcrypt hashed
  firstName   String
  lastName    String
  jwtSecret   String   // Unique JWT secret for each user
  avatar      String?  // Optional profile picture URL
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  isActive    Boolean  @default(true)
}
```

## Backend Implementation Tasks

### 1. Project Setup & Dependencies
- [ ] Initialize Node.js project with npm/yarn
- [ ] Install required packages:
  - `express`, `cors`, `helmet`, `dotenv`
  - `prisma`, `@prisma/client`
  - `bcryptjs`, `jsonwebtoken`
  - `joi` or `express-validator` for validation
  - `nodemon` for development

### 2. Database Configuration
- [ ] Set up Prisma with MySQL connection
- [ ] Create and run database migrations
- [ ] Set up database connection and error handling
- [ ] Create database seed file for testing

### 3. JWT Key Management System
- [ ] Create utility function to generate unique JWT secrets per user
- [ ] Implement JWT token creation with user-specific secret
- [ ] Implement JWT token verification with user-specific secret
- [ ] Create middleware to extract user ID and validate token

### 4. Authentication Controllers
- [ ] **Register Controller**:
  - Validate input data (email format, password strength, etc.)
  - Check if email/username already exists
  - Generate unique JWT secret for new user
  - Hash password with bcrypt
  - Save user to database
  - Return success response (without sensitive data)

- [ ] **Login Controller**:
  - Validate login credentials
  - Find user by email/username
  - Compare hashed password
  - Generate JWT token using user's unique secret
  - Return token and basic user info
  - Handle login failures securely

- [ ] **Profile Controller**:
  - Protected route requiring valid JWT
  - Extract user ID from verified token
  - Fetch and return user profile data
  - Exclude sensitive fields (password, jwtSecret)

### 5. Middleware Implementation
- [ ] **Authentication Middleware**:
  - Extract JWT from Authorization header
  - Decode token to get user ID
  - Fetch user's unique JWT secret from database
  - Verify token with user-specific secret
  - Attach user data to request object
  - Handle various JWT errors (expired, invalid, malformed)

- [ ] **Validation Middleware**:
  - Request body validation for registration
  - Request body validation for login
  - Error formatting and response

### 6. API Routes Structure
```
POST /api/auth/register
POST /api/auth/login  
GET  /api/auth/profile (protected)
POST /api/auth/logout (optional)
GET  /api/auth/refresh (optional)
```

### 7. Security Features
- [ ] Rate limiting for auth endpoints
- [ ] Password strength requirements
- [ ] Secure password hashing (bcrypt rounds: 12+)
- [ ] JWT expiration time (15min - 1hour)
- [ ] Secure HTTP headers with helmet
- [ ] Input sanitization
- [ ] SQL injection prevention (Prisma handles this)

## Frontend Implementation Tasks

### 8. React Project Setup
- [ ] Initialize React project with Vite
- [ ] Install dependencies:
  - `axios` for API calls
  - `react-router-dom` for routing
  - `react-hook-form` for form handling
  - CSS framework (Tailwind CSS recommended)

### 9. Authentication Context
- [ ] Create AuthContext for global auth state
- [ ] Implement login, logout, and register functions
- [ ] Handle token storage (localStorage/sessionStorage)
- [ ] Auto-login check on app initialization
- [ ] Token expiration handling

### 10. Components Development
- [ ] **Login Component**:
  - Form with email/username and password
  - Form validation and error display
  - Loading states during API calls
  - Redirect after successful login

- [ ] **Register Component**:
  - Registration form with all required fields
  - Client-side validation
  - Password confirmation field
  - Success/error message handling

- [ ] **Profile Component**:
  - Display user information
  - Protected route (redirect if not authenticated)
  - Logout functionality
  - Profile picture display (if implemented)

- [ ] **PrivateRoute Component**:
  - Route wrapper for protected pages
  - Redirect to login if not authenticated

### 11. API Integration
- [ ] Create axios instance with base URL
- [ ] Implement API interceptors for:
  - Adding Authorization header automatically
  - Handling 401 responses (token expired)
  - Global error handling
- [ ] Create API service functions for auth endpoints

### 12. Routing Setup
- [ ] Configure React Router
- [ ] Public routes: `/login`, `/register`
- [ ] Private routes: `/profile`, `/dashboard`
- [ ] Default redirects and 404 handling

## Advanced Features (Optional)

### 13. Enhanced Security
- [ ] **Refresh Token System**:
  - Implement refresh tokens with longer expiration
  - Auto-refresh access tokens
  - Secure refresh token storage

- [ ] **Session Management**:
  - Track active sessions per user
  - Implement logout from all devices
  - Session timeout handling

### 14. User Experience Improvements
- [ ] **Remember Me** functionality
- [ ] **Forgot Password** system
- [ ] **Email Verification** for new accounts
- [ ] **Profile Picture Upload**
- [ ] **Account Settings** page

### 15. Testing & Documentation
- [ ] Write unit tests for critical functions
- [ ] API endpoint testing with Postman/Thunder Client
- [ ] Create API documentation
- [ ] Add error logging system
- [ ] Performance optimization

## Environment Variables Setup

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

## Key Security Implementation Notes

1. **Unique JWT Secrets**: Each user gets a random, cryptographically secure secret generated during registration
2. **Token Validation**: Always fetch the user's specific secret from database during token verification
3. **Secret Rotation**: Consider implementing secret rotation for enhanced security
4. **Database Security**: Never expose JWT secrets in API responses
5. **Token Hijacking Prevention**: Even if User A's token is compromised, it cannot be used to access User B's account

## Success Criteria
- [ ] Users can register with unique accounts
- [ ] Each user has their own JWT secret key
- [ ] Login generates user-specific JWT tokens
- [ ] Tokens from different users are completely isolated
- [ ] Profile page displays user information correctly
- [ ] Proper error handling throughout the application
- [ ] Responsive and user-friendly interface
- [ ] Secure password handling and storage

## Bonus Features
- [ ] Admin panel to manage users
- [ ] User roles and permissions system
- [ ] API rate limiting and monitoring
- [ ] Database connection pooling
- [ ] Containerization with Docker
- [ ] Deploy to production (Vercel/Netlify + Railway/Heroku)
