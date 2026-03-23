import { useState } from "react";
import { createProduct } from "../services/productService";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createProduct({ name, description, price });
      alert("✨ Product created successfully!");
      setName("");
      setDescription("");
      setPrice("");
    } catch (err) {
      alert("Error creating product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pro-dashboard-wrapper d-flex align-items-center justify-content-center min-vh-100 px-3">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            
            <div className="card pro-glass-card border-0 shadow-lg animate-fade-in">
              <div className="card-body p-4 p-md-5">
                
                
                <div className="text-center mb-4">
                  <div className="icon-circle mb-3 mx-auto">
                    <i className="bi bi-plus-circle-fill text-white fs-3"></i>
                  </div>
                  <h3 className="fw-bold text-white">New Product</h3>
                  <p className="text-secondary small">Add details to your inventory</p>
                </div>

                <form onSubmit={handleSubmit}>
                
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-secondary text-uppercase">Product Name</label>
                    <input
                      className="form-control pro-input shadow-none"
                      placeholder="Enter product name..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-secondary text-uppercase">Description</label>
                    <textarea
                      className="form-control pro-input shadow-none"
                      rows="3"
                      placeholder="Short description..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>

                  
                  <div className="mb-4">
                    <label className="form-label small fw-bold text-secondary text-uppercase">Price ($)</label>
                    <input
                      type="number"
                      className="form-control pro-input shadow-none"
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>

                 
                  <button 
                    disabled={loading}
                    className="btn pro-btn-primary w-100 py-3 fw-bold shadow-sm mb-2"
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      "Create Product"
                    )}
                  </button>
                  
                  <div className="text-center">
                    <small className="text-secondary pointer hover-white" onClick={() => window.history.back()}>
                      Go back to list
                    </small>
                  </div>
                </form>

              </div>
            </div>

          </div>
        </div>
      </div>

      <style>
        {`
          .pro-dashboard-wrapper {
            background: #0f172a;
            background-image: radial-gradient(at 0% 0%, #1e293b 0px, transparent 50%),
                              radial-gradient(at 100% 100%, #312e81 0px, transparent 50%);
          }

          .pro-glass-card {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(15px);
            border-radius: 24px;
            border: 1px solid rgba(255, 255, 255, 0.1) !important;
          }

          .icon-circle {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #6366f1, #a855f7);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 15px rgba(99, 102, 241, 0.3);
          }

          .pro-input {
            background: rgba(15, 23, 42, 0.5) !important;
            border: 1px solid rgba(255, 255, 255, 0.1) !important;
            color: white !important;
            border-radius: 12px !important;
            padding: 12px 16px;
            transition: all 0.3s ease;
          }

          .pro-input:focus {
            border-color: #8b5cf6 !important;
            background: #0f172a !important;
            box-shadow: 0 0 15px rgba(139, 92, 246, 0.2) !important;
          }

          .pro-btn-primary {
            background: linear-gradient(90deg, #6366f1, #a855f7);
            border: none;
            color: white;
            border-radius: 12px;
            transition: all 0.3s ease;
          }

          .pro-btn-primary:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(139, 92, 246, 0.4);
            color: white;
          }

          .animate-fade-in {
            animation: fadeIn 0.6s ease-out;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .hover-white:hover { color: white !important; transition: 0.3s; cursor: pointer; }
          .text-secondary { color: #94a3b8 !important; }
        `}
      </style>
    </div>
  );
}