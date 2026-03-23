import axios from "axios";

const API_URL = "http://localhost:5000";

export const createOrder = async (order) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${API_URL}/orders`, order, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const getOrders = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_URL}/orders`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};