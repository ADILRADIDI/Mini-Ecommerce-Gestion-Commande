/**
 * Product Service API
 * Handles all product-related API calls
 * 
 * TODO (Ayoub):
 * 1. Implement get all products function
 * 2. Implement get product by ID function
 * 3. Implement search products function
 * 4. Implement filter products function
 * 5. Implement get categories function
 */

import apiClient from './api';

export const productService = {
  // Get all products
  getProducts: (page = 1, limit = 10) => {
    // TODO: GET /products?page=X&limit=Y
    // return apiClient.get('/products', { params: { page, limit } });
  },

  // Get product by ID
  getProductById: (productId) => {
    // TODO: GET /products/:id
    // return apiClient.get(`/products/${productId}`);
  },

  // Search products
  searchProducts: (query) => {
    // TODO: GET /products/search?q=query
    // return apiClient.get('/products/search', { params: { q: query } });
  },

  // Filter products
  filterProducts: (filters) => {
    // TODO: GET /products?category=X&minPrice=Y&maxPrice=Z
    // return apiClient.get('/products', { params: filters });
  },

  // Get categories
  getCategories: () => {
    // TODO: GET /categories
    // return apiClient.get('/categories');
  },
};

export default productService;
