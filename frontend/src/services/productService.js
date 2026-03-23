import axios from "axios";

const API_URL = "http://localhost:5000";

export const getProducts = async () => {
  const res = await axios.get(`${API_URL}/products`);
  return res.data;
};

export const createProduct = async (product) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${API_URL}/products`, product, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};