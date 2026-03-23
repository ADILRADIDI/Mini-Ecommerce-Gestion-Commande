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
require('dotenv').config({path:'../../.env'});
const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes')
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

connectDB();

// ========================================
// MODELS
// ========================================

// TODO: Create Product schema and model
// Fields: id, name, description, price, stock, category, image, createdAt, updatedAt

// ========================================
// ROUTES
// ========================================

app.use('/api/products', productRoutes)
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

app.use(errorHandler)

// ========================================
// SERVER SETUP
// ========================================

const PORT = process.env.PRODUCT_SERVICE_PORT || 3002;

app.listen(PORT, () => {
  console.log(`Product Service running on port ${PORT}`);
});

module.exports = app;
