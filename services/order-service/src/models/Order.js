const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },

  items: [
    {
      productId: String,
      quantity: Number,
      price: Number
    }
  ],

  totalPrice: Number,

  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },

  shippingAddress: String

}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema, 'orders');