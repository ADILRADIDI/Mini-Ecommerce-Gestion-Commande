import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getOrders();
      setOrders(data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map((o) => (
        <div key={o._id}>
          <p>Order ID: {o._id}</p>
          <ul>
            {o.products.map(p => <li key={p._id}>{p.name} - {p.price} MAD</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}