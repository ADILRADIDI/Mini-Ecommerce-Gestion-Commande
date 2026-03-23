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

require('dotenv').config({path: '../../.env'});
const express = require('express');
const cors = require('cors');
const {createProxyMiddleware} = require('http-proxy-middleware')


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
// app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================================
// ROUTES PROXY
// ========================================
  // USER
app.use('/api/users', createProxyMiddleware({
  target: process.env.USER_SERVICE_URL,
  changeOrigin: true,
}))

  // PRODUCT
app.use('/api/products', createProxyMiddleware({
  // target: process.env.PRODUCT_SERVICE_URL,
  target: 'http://localhost:3002',
  changeOrigin: true,
  pathRewrite: {
  '^/api/products': '/api/products'
}
}))

  // ORDER
app.use('/api/orders', createProxyMiddleware({
  target: process.env.ORDER_SERVICE_URL,
  changeOrigin: true,
 
}))


// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'api-gateway' });
});

// ========================================
// ERROR HANDLING
// ========================================

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Gateway Error' });
});

// ========================================
// SERVER SETUP
// ========================================

const PORT = process.env.API_GATEWAY_PORT || 3000;

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});

module.exports = app;
