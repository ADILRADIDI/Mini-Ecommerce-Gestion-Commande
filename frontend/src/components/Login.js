import { useState } from "react";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    try {
      await login({ email, password });
      navigate("/products");
    } catch (err) {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="pro-bg d-flex align-items-center justify-content-center min-vh-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            
           
            <div className={`card pro-card border-0 shadow-2xl ${error ? "shake" : ""}`}>
              <div className="row g-0">
                
              
                <div className="col-lg-6 d-none d-lg-block pro-image-side">
                  <div className="h-100 d-flex flex-column justify-content-center p-5 text-white">
                    <h2 className="fw-bold display-6">Inventory Master</h2>
                    <p className="lead opacity-75">Manage your stock, orders, and clients in one powerful dashboard.</p>
                  </div>
                </div>

                
                <div className="col-lg-6 p-4 p-md-5 bg-white">
                  <div className="text-center mb-4">
                    <h3 className="fw-bold text-dark">Welcome Back</h3>
                    <p className="text-muted small">Access your account to continue</p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold text-secondary">Email Address</label>
                      <input
                        type="email"
                        className="form-control form-control-lg bg-light border-0"
                        placeholder="admin@store.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label small fw-semibold text-secondary">Password</label>
                      <input
                        type="password"
                        className="form-control form-control-lg bg-light border-0"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>

                    {error && (
                      <div className="alert alert-danger py-2 small text-center border-0 shadow-sm">
                        <i className="bi bi-x-circle me-2"></i> Access Denied
                      </div>
                    )}

                    <button className="btn btn-dark w-100 py-3 fw-bold shadow-sm pro-btn mb-3">
                      Sign In
                    </button>

                    <div className="text-center mt-4">
                      <span className="text-muted small">New here? </span>
                      <span 
                        className="text-primary fw-bold text-decoration-none" 
                        style={{cursor: "pointer", fontSize: "0.9rem"}}
                        onClick={() => navigate("/register")}
                      >
                        Create an account
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      <style>
        {`
          .pro-bg {
            background-color: #e5e5f7;
            background-image: radial-gradient(#444cf7 0.5px, transparent 0.5px), radial-gradient(#444cf7 0.5px, #e5e5f7 0.5px);
            background-size: 20px 20px;
            background-position: 0 0, 10px 10px;
          }

          .pro-card {
            border-radius: 24px;
            overflow: hidden;
            backdrop-filter: blur(10px);
            background: rgba(255, 255, 255, 0.9);
            animation: fadeIn 0.8s ease-out;
          }

          .pro-image-side {
            background: linear-gradient(135deg, rgba(68, 76, 247, 0.9), rgba(0, 0, 0, 0.8)), 
                        url('https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=800');
            background-size: cover;
            background-position: center;
          }

          .form-control-lg {
            border-radius: 12px;
            font-size: 1rem;
          }

          .pro-btn {
            border-radius: 12px;
            background: #444cf7;
            border: none;
            transition: all 0.3s;
          }

          .pro-btn:hover {
            background: #3339c7;
            transform: translateY(-2px);
            box-shadow: 0 8px 15px rgba(68, 76, 247, 0.3);
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }

          .shake {
            animation: shake 0.4s;
          }

          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
          }
        `}
      </style>
    </div>
  );
}