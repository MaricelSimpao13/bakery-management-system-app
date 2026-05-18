import { useState, useEffect } from 'react';
import axios from 'axios';
import StatCard from '../components/StatCard';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_users: 0,
    total_orders: 0,
    total_products: 0,
    total_revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with your actual backend URL
    axios.get('http://localhost/bakery-management-system/api/get_stats.php')
      .then((res) => {
        setStats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching stats:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">Dashboard Overview</h2>
        <button 
          className="btn btn-white shadow-sm btn-sm" 
          onClick={() => window.location.reload()}
        >
          <i className="bi bi-arrow-clockwise me-1"></i> Refresh Data
        </button>
      </div>

      {loading ? (
        <div className="d-flex justify-content-center my-5">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          <StatCard 
            title="Total Customers" 
            value={stats.total_users} 
            icon="bi-people" 
            color="#4e73df" 
          />
          <StatCard 
            title="Total Orders" 
            value={stats.total_orders} 
            icon="bi-cart-check" 
            color="#1cc88a" 
          />
          <StatCard 
            title="Products" 
            value={stats.total_products} 
            icon="bi-box-seam" 
            color="#f6c23e" 
          />
          <StatCard 
            title="Revenue" 
            value={`₹${parseFloat(stats.total_revenue).toLocaleString()}`} 
            icon="bi-currency-rupee" 
            color="#e74a3b" 
          />
        </div>
      )}

      <div className="row mt-5">
        <div className="col-lg-8 mb-4">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="fw-bold mb-4">Recent Activity</h5>
            <p className="text-muted small">Check your latest orders and inventory updates here.</p>
            <div className="alert alert-light border-0 bg-light p-3">
              <i className="bi bi-info-circle me-2 text-primary"></i>
              System update: 5 new orders received in the last hour.
            </div>
          </div>
        </div>
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm p-4 h-100 text-center bg-warning text-white">
            <h5 className="fw-bold">Bakery Status</h5>
            <div className="display-4 my-3"><i className="bi bi-shop"></i></div>
            <p className="fw-bold">Shop is OPEN</p>
          </div>
        </div>
      </div>

      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .btn-white {
          background: #fff;
          border: 1px solid #ddd;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;