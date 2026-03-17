/**
 * API Gateway Service
 * Entry point for the API Gateway
 * 
 * TODO (Aymen):
 * 1. Setup Express server
 * 2. Configure CORS
 * 3. Create routes for User, Product, Order services
 * 4. Implement proxy middleware for service routing
 * 5. Add error handling middleware
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ========================================
// MIDDLEWARE
// ========================================

// CORS Configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3100',
  credentials: true
}));

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================================
// ROUTES
// ========================================

// TODO: Add routes for:
// - User Service (/api/users)
// - Product Service (/api/products)
// - Order Service (/api/orders)

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'api-gateway' });
});

// ========================================
// ERROR HANDLING
// ========================================

// TODO: Implement centralized error handling middleware

// ========================================
// SERVER SETUP
// ========================================

const PORT = process.env.API_GATEWAY_PORT || 3000;

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});

module.exports = app;
