const express = require("express");
const route = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock,
  getCategories,
} = require("../controllers/productController");
const auth = require("../middlewares/authMiddleware");

route.get("/", getProducts);
route.get("/categories", getCategories);
route.get("/:id", getProduct);

// admin
route.post("/", auth, createProduct);
route.put("/:id", auth, updateProduct);
route.delete("/:id", auth, deleteProduct);
route.patch("/:id/stock", auth, updateStock);

module.exports = route;
