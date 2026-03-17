/**
 * Product Service
 * Handles product management and inventory
 * 
 * TODO (Oussama):
 * 1. Setup Express server with MongoDB connection
 * 2. Create Product model/schema (name, description, price, stock, category)
 * 3. Implement product CRUD operations
 * 4. Add product search and filtering
 * 5. Implement stock management
 * 6. Create product categories
 * 7. Setup error handling
 * 8. Add input validation
 */

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// ========================================
// MIDDLEWARE
// ========================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================================
// DATABASE CONNECTION
// ========================================

// TODO: Connect to MongoDB
const mongoUri = process.env.MONGODB_URI || 'mongodb://admin:admin123@localhost:27017/products?authSource=admin';

// ========================================
// MODELS
// ========================================

// TODO: Create Product schema and model
// Fields: id, name, description, price, stock, category, image, createdAt, updatedAt

// ========================================
// ROUTES
// ========================================

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'product-service' });
});

// TODO: Implement routes:
// - GET /products - Get all products (with pagination, search, filter)
// - GET /products/:id - Get product by ID
// - POST /products - Create new product (admin only)
// - PUT /products/:id - Update product (admin only)
// - DELETE /products/:id - Delete product (admin only)
// - GET /categories - Get all categories
// - PATCH /products/:id/stock - Update product stock

// ========================================
// ERROR HANDLING
// ========================================

// TODO: Implement centralized error handling middleware

// ========================================
// SERVER SETUP
// ========================================

const PORT = process.env.PRODUCT_SERVICE_PORT || 3002;

app.listen(PORT, () => {
  console.log(`Product Service running on port ${PORT}`);
});

module.exports = app;
