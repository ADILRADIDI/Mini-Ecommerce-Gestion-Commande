const Product = require('../models/Products')


// GET ALL PRODUCTS

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

// GET PRODUCT

exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

// CREATE PRODUCT

exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

// UPDATE PRODUCT 

exports.updateProduct = async (req, res) => {
    try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body,{new: true});
        res.json(product)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

// DELETE PRODUCT 

exports.deleteProduct = async (req, res) => {
    try {
        const products = await Product.findByIdAndDelete(req.params.id);
        res.json({message: "Product deleted"})
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

// UPDATE STOCK

exports.updateStock = async (req, res) => {
    try {
        const {stock} = req.body;
        const product = await Product.findByIdAndUpdate(req.params.id, {stock}, {new: true})
        res.json(product)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

// GET CATEGORIES

exports.getCategories = async (req, res) => {
    try {
        const categories = await Product.distinct('category');
        res.json(categories)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}