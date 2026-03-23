import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";
import { createOrder } from "../services/orderService";

export default function OrderForm() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products");
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selected.length === 0) return alert("Please select at least one product");
    
    setLoading(true);
    try {
      await createOrder({ products: selected });
      alert("✅ Order created successfully!");
      setSelected([]);
    } catch {
      alert("❌ Error creating order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pro-dashboard-wrapper d-flex align-items-center justify-content-center min-vh-100 px-3 py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-6">
            
            <div className="card pro-glass-card border-0 shadow-lg animate-fade-in">
              <div className="card-body p-4 p-md-5">
                
             
                <div className="text-center mb-4">
                  <div className="icon-circle mb-3 mx-auto">
                    <i className="bi bi-cart-check-fill text-white fs-3"></i>
                  </div>
                  <h3 className="fw-bold text-white">Create New Order</h3>
                  <p className="text-secondary small">Select products to include in this order</p>
                </div>

                <form onSubmit={handleSubmit}>
                  
                  <div className="product-selection-list mb-4 custom-scrollbar">
                    {products.length > 0 ? (
                      products.map((p) => (
                        <div key={p._id} className={`product-item p-3 mb-2 rounded-3 d-flex align-items-center transition-all ${selected.includes(p._id) ? 'selected-bg' : ''}`}>
                          <div className="form-check d-flex align-items-center w-100 m-0">
                            <input
                              className="form-check-input pro-checkbox me-3"
                              type="checkbox"
                              id={`check-${p._id}`}
                              value={p._id}
                              checked={selected.includes(p._id)}
                              onChange={(e) => {
                                if (e.target.checked) setSelected([...selected, p._id]);
                                else setSelected(selected.filter((id) => id !== p._id));
                              }}
                            />
                            <label className="form-check-label text-white d-flex justify-content-between w-100 pointer" htmlFor={`check-${p._id}`}>
                              <span>{p.name}</span>
                              <span className="text-accent fw-bold">{p.price} MAD</span>
                            </label>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-4 text-secondary opacity-50">
                        <i className="bi bi-box-seam display-6 d-block mb-2"></i>
                        No products available
                      </div>
                    )}
                  </div>

                
                  <div className="d-flex justify-content-between align-items-center mb-4 p-3 rounded-3 bg-dark-surface border border-secondary border-opacity-25">
                    <span className="text-secondary small uppercase fw-bold">Items Selected:</span>
                    <span className="badge rounded-pill bg-accent px-3">{selected.length}</span>
                  </div>

                 
                  <button 
                    disabled={loading || selected.length === 0}
                    className="btn pro-btn-primary w-100 py-3 fw-bold shadow-sm"
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      <><i className="bi bi-bag-plus me-2"></i>Confirm Order</>
                    )}
                  </button>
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

          .bg-dark-surface { background: rgba(15, 23, 42, 0.5); }

          .icon-circle {
            width: 60px; height: 60px;
            background: linear-gradient(135deg, #6366f1, #a855f7);
            border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            box-shadow: 0 8px 15px rgba(99, 102, 241, 0.3);
          }

          .product-selection-list {
            max-height: 350px;
            overflow-y: auto;
            padding-right: 5px;
          }

          .product-item {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.05);
            transition: 0.3s;
          }

          .product-item:hover {
            background: rgba(255, 255, 255, 0.08);
          }

          .selected-bg {
            background: rgba(139, 92, 246, 0.15) !important;
            border-color: rgba(139, 92, 246, 0.3) !important;
          }

          .pro-checkbox {
            background-color: rgba(15, 23, 42, 0.8) !important;
            border: 1px solid rgba(255, 255, 255, 0.2) !important;
            width: 1.25rem;
            height: 1.25rem;
          }

          .pro-checkbox:checked {
            background-color: #8b5cf6 !important;
            border-color: #8b5cf6 !important;
          }

          .pro-btn-primary {
            background: linear-gradient(90deg, #6366f1, #a855f7);
            border: none; color: white; border-radius: 12px;
            transition: all 0.3s ease;
          }

          .pro-btn-primary:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(139, 92, 246, 0.4);
            color: white;
          }

          .bg-accent { background-color: #8b5cf6; }
          .text-accent { color: #a855f7; }
          .text-secondary { color: #94a3b8 !important; }
          .pointer { cursor: pointer; }
          
          .custom-scrollbar::-webkit-scrollbar { width: 5px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.6s ease-out; }
        `}
      </style>
    </div>
  );
}