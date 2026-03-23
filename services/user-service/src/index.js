/**
 * User Service
 * Handles user management, authentication, and JWT tokens
 * 
 * TODO (Oussama):
 * 1. Setup Express server with MongoDB connection
 * 2. Create User model/schema (name, email, password, role)
 * 3. Implement user CRUD operations (Create, Read, Update, Delete)
 * 4. Setup password hashing with bcryptjs
 * 5. Implement JWT authentication
 * 6. Create authentication middleware
 * 7. Setup error handling
 * 8. Add validation for user inputs
 */
require('dotenv').config({path: '../../.env'});
const express = require('express');

const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')
const errorHandler = require('./middlewares/errorMiddleware')
const app = express();

// ========================================
// MIDDLEWARE
// ========================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================================
// DATABASE CONNECTION
// ========================================

connectDB()


// ========================================
// MODELS
// ========================================

// TODO: Create User schema and model
// Fields: id, name, email, password (hashed), role, createdAt, updatedAt

// ========================================
// ROUTES
// ========================================
    // USER ROUTES
app.use('/api/users', userRoutes)

    // Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'user-service' });
});

// TODO: Implement routes:
// - POST /register - Register new user
// - POST /login - User login with JWT
// - GET /users - Get all users (admin only)
// - GET /users/:id - Get user by ID
// - PUT /users/:id - Update user
// - DELETE /users/:id - Delete user
// - POST /logout - User logout

// ========================================
// ERROR HANDLING
// ========================================

app.use(errorHandler)

// ========================================
// SERVER SETUP
// ========================================

const PORT = process.env.USER_SERVICE_PORT || 3001;

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});

module.exports = app;
