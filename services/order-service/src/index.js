/**
 * Order Service
 * Handles order management and payment processing
 * 
 * TODO (Oussama):
 * 1. Setup Express server with MongoDB connection
 * 2. Create Order model/schema (userId, items, totalPrice, status, shippingAddress)
 * 3. Implement order CRUD operations
 * 4. Call User Service to validate user
 * 5. Call Product Service to validate products and update stock
 * 6. Implement order status tracking (pending, processing, shipped, delivered, cancelled)
 * 7. Create payment processing logic
 * 8. Add order history and tracking
 * 9. Setup error handling
 * 10. Add input validation
 */
require('dotenv').config({ path: '../../.env' });
const express = require('express');
const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');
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

// TODO: Create Order schema and model
// Fields: id, userId, items (productId, quantity, price), totalPrice, status, shippingAddress, createdAt, updatedAt

// ========================================
// ROUTES
// ========================================

app.use('/api/orders',orderRoutes)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'order-service' });
});

app.get('/user', (req, res) => {
  res.status(200).json({ user: req.user });
});

// TODO: Implement routes:
// - POST /orders - Create new order
// - GET /orders - Get all orders (user's orders if not admin)
// - GET /orders/:id - Get order by ID
// - PUT /orders/:id - Update order status
// - DELETE /orders/:id - Cancel order
// - GET /orders/user/:userId - Get orders by user

// ========================================
// INTER-SERVICE COMMUNICATION
// ========================================

// TODO: Implement functions to:
// - Call User Service to validate user exists
// - Call Product Service to check product availability and update stock
// - Handle service failures and retries

// ========================================
// ERROR HANDLING
// ========================================

app.use(errorHandler)

// ========================================
// SERVER SETUP
// ========================================

const PORT = process.env.ORDER_SERVICE_PORT || 3003;

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});

module.exports = app;
