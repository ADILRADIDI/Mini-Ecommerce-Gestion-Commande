const express = require('express');
const route = express.Router();

const {
  createOrder,
  getOrders,
  getOrder,
  updateOrder,
  deleteOrder
} = require('../controllers/orderController');

const auth = require('../middlewares/authMiddleware');

// protected
route.post('/', auth, createOrder);
route.get('/', auth, getOrders);
route.get('/:id', auth, getOrder);
route.put('/:id', auth, updateOrder);
route.delete('/:id', auth, deleteOrder);

module.exports = route;