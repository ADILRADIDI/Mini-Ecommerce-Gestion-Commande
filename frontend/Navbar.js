import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo">E-Shop</div>
      </div>

      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/orders">Orders</Link>
      </div>

      <div className="nav-right">
        <Link to="/login" className="btn ghost">Login</Link>
        <Link to="/register" className="btn primary">Get Started</Link>
      </div>
    </nav>
  );
}