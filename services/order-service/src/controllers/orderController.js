const Order = require('../models/Order')
const axios = require('axios')
require('dotenv').config({path: '../../.env'})


//  CREATE ORDER

exports.createOrder = async (req, res) => {
    try {
        const {items, shippingAddress} = req.body
        const userId = req.user.id
        let total =0

        for (let item of items) {
                const productRes = await axios.get(`${process.env.PRODUCT_SERVICE_URL}/api/products/${item.productId}`)
                const product = productRes.data

                if(!product) {
                    return res.status(404).json({message: "Product not found"})
                }
                if (product.stock < item.quantity) {
                    return res.status(400).json({message: 'stock insuffisant'})
                }

                total += product.price * item.quantity

                //  update stock
                await axios.patch(`${process.env.PRODUCT_SERVICE_URL}/api/products/${item.productId}/stock`,
                    {stock: product.stock - item.quantity},
                    {
                        headers: {Authorization: req.headers.authorization}
                    }
                )
        }
        const order = await Order.create({
            userId,
            items,
            totalPrice: total,
            shippingAddress
        })
        console.log(`${process.env.PRODUCT_SERVICE_URL}/api/products`)
        return res.status(201).json(order)
    } catch (err) {
        console.log('Error: ',err.message)
        console.log('Details: ', err.response?.data)
        res.status(500).json({error: err.message})
    }
}

// GET ALL ORDERS

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();

    res.json(orders);
  } catch (err) {
    res.status(500).json({error: err.message})
  }
};

// GET ORDER
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    res.json(order);
  } catch (err) {
    res.status(500).json({error: err.message})
  }
};

// UPDATE STATUS
exports.updateOrder = async (req, res, next) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    res.status(500).json({error: err.message})
  }
};

// DELETE 
exports.deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order cancelled' });
  } catch (err) {
    res.status(500).json({error: err.message})
  }
};