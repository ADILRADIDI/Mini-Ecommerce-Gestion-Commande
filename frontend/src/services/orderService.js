/**
 * Order Service API
 * Handles all order-related API calls
 * 
 * TODO (Ayoub):
 * 1. Implement create order function
 * 2. Implement get all user orders function
 * 3. Implement get order by ID function
 * 4. Implement update order status function
 * 5. Implement cancel order function
 */

import apiClient from './api';

export const orderService = {
  // Create new order
  createOrder: (orderData) => {
    // TODO: POST /orders
    // return apiClient.post('/orders', orderData);
  },

  // Get all user orders
  getOrders: () => {
    // TODO: GET /orders
    // return apiClient.get('/orders');
  },

  // Get order by ID
  getOrderById: (orderId) => {
    // TODO: GET /orders/:id
    // return apiClient.get(`/orders/${orderId}`);
  },

  // Update order status
  updateOrderStatus: (orderId, status) => {
    // TODO: PUT /orders/:id
    // return apiClient.put(`/orders/${orderId}`, { status });
  },

  // Cancel order
  cancelOrder: (orderId) => {
    // TODO: DELETE /orders/:id
    // return apiClient.delete(`/orders/${orderId}`);
  },
};

export default orderService;
