import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="bg-primary bg-gradient text-white min-vh-100 d-flex align-items-center justify-content-center">
      
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">

            <div className="text-center mb-4">
              <i className="bi bi-shop display-3 mb-3"></i>

              <h1 className="fw-bold">My Store Dashboard</h1>
              <p className="opacity-75">
                Manage your products, track your orders, and grow your business 
              </p>
            </div>

            <div className="card shadow-lg border-0 p-4 text-dark animate-card">
              
              <h5 className="text-center mb-4">
                Welcome back 👋
              </h5>

              <div className="d-grid gap-3 mb-3">
                <Link to="/login" className="btn btn-primary btn-lg">
                  🔐 Sign In
                </Link>

                <Link to="/register" className="btn btn-outline-primary btn-lg">
                  ✍️ Create Account
                </Link>
              </div>

              <hr />

              
              <div className="d-grid gap-3">
                <Link to="/products" className="btn btn-success btn-lg">
                  🛍️ Browse Products
                </Link>

                <Link to="/orders" className="btn btn-warning btn-lg">
                  📦 View Orders
                </Link>
              </div>
            </div>

            
           

          </div>
        </div>
      </div>

      <style>
        {`
          .animate-card {
            animation: fadeUp 0.8s ease;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .btn:hover {
            transform: scale(1.03);
            transition: 0.2s;
          }
        `}
      </style>

    </div>
  );
}