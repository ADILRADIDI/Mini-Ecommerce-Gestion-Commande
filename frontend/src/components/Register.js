import { useState } from "react";
import { register } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ email, password });
      navigate("/login");
    } catch (err) {
      alert("Registration failed. Please try a different email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reg-wrapper d-flex align-items-center justify-content-center min-vh-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-9">
            
            <div className="card reg-card border-0 shadow-lg">
              <div className="row g-0 flex-row-reverse">
                
                {/* Visual Side */}
                <div className="col-lg-6 d-none d-lg-block reg-visual">
                  <div className="h-100 d-flex flex-column justify-content-end p-5 text-white">
                    <h2 className="fw-bold">Join the Network</h2>
                    <p className="opacity-75">Start managing your inventory like a pro with real-time analytics.</p>
                  </div>
                </div>

                {/* Form Side */}
                <div className="col-lg-6 p-4 p-md-5 bg-white">
                  <div className="mb-4">
                    <h3 className="fw-bold text-dark">Create Account</h3>
                    <p className="text-muted small">It only takes a minute to get started.</p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label small fw-bold">Email Address</label>
                      <div className="input-group border rounded-3 overflow-hidden">
                        <span className="input-group-text bg-white border-0">
                          <i className="bi bi-envelope text-primary"></i>
                        </span>
                        <input
                          type="email"
                          className="form-control border-0 bg-white ps-0"
                          placeholder="name@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label small fw-bold">Create Password</label>
                      <div className="input-group border rounded-3 overflow-hidden">
                        <span className="input-group-text bg-white border-0">
                          <i className="bi bi-shield-check text-primary"></i>
                        </span>
                        <input
                          type="password"
                          className="form-control border-0 bg-white ps-0"
                          placeholder="Min. 8 characters"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <button 
                      disabled={loading}
                      className="btn btn-primary w-100 py-3 fw-bold reg-btn mb-4 shadow-sm"
                    >
                      {loading ? (
                        <span className="spinner-border spinner-border-sm me-2"></span>
                      ) : (
                        "Create Account"
                      )}
                    </button>

                    <div className="text-center">
                      <p className="text-muted small">
                        Already have an account?{" "}
                        <span 
                          className="text-primary fw-bold" 
                          style={{cursor: "pointer"}}
                          onClick={() => navigate("/login")}
                        >
                          Sign In
                        </span>
                      </p>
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
          .reg-wrapper {
            background: #f8f9fa;
            background-image: radial-gradient(#dee2e6 1px, transparent 0);
            background-size: 30px 30px;
          }

          .reg-card {
            border-radius: 30px;
            overflow: hidden;
            animation: slideLeft 0.7s ease-out;
          }

          .reg-visual {
            background: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.6)), 
                        url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800');
            background-size: cover;
            background-position: center;
          }

          .input-group:focus-within {
            border-color: #0d6efd !important;
            box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.1);
          }

          .reg-btn {
            border-radius: 12px;
            transition: all 0.3s ease;
          }

          .reg-btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(13, 110, 253, 0.2);
          }

          @keyframes slideLeft {
            from { opacity: 0; transform: translateX(50px); }
            to { opacity: 1; transform: translateX(0); }
          }

          .form-control:focus {
            box-shadow: none !important;
          }
        `}
      </style>
    </div>
  );
}