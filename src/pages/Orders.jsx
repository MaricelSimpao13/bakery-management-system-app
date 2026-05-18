import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Independent Refresh Function
  // Used for the "Sync" button and after updating a status
  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost/bakery-management-system/api/admin/get_all_orders.php');
      setOrders(res.data);
    } catch (err) {
      console.error("Manual refresh error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Main Lifecycle Effect
  useEffect(() => {
    const controller = new AbortController();

    const initFetch = async () => {
      // Note: We don't call refreshData() here to avoid the cascading render warning
      try {
        const res = await axios.get('http://localhost/bakery-management-system/api/get_all_orders.php', {
          signal: controller.signal
        });
        setOrders(res.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error("Initial fetch error:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    initFetch();
    return () => controller.abort(); // Cleanup
  }, []);

  // 3. Update Order Status
  const updateStatus = async (orderId, newStatus) => {
    try {
      await axios.post('http://localhost/bakery-management-system/api/update_order_status.php', {
        id: orderId,
        status: newStatus
      });
      refreshData(); // Refresh list after update
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update status.");
    }
  };

  const getStatusBadge = (status) => {
    const config = {
      'Delivered': 'bg-success text-white',
      'On The Way': 'bg-info text-white',
      'Confirmed': 'bg-primary text-white',
      'Cancelled': 'bg-danger text-white'
    };
    return config[status] || 'bg-warning text-dark';
  };

  return (
    <div className="p-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold"><i className="bi bi-cart4 me-2"></i>Order Management</h2>
        <button onClick={refreshData} className="btn btn-outline-secondary btn-sm shadow-sm">
          <i className="bi bi-arrow-clockwise me-1"></i> Sync Orders
        </button>
      </div>

      <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive" style={{ minHeight: '450px' }}>
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr className="text-uppercase small fw-bold">
                  <th className="ps-4 py-3">Order ID</th>
                  <th>Customer</th>
                  <th>Total Amount</th>
                  <th>Date</th>
                  <th>Current Status</th>
                  <th className="text-end pe-4">Take Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <div className="spinner-border text-warning" role="status"></div>
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted">No orders received yet.</td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id}>
                      <td className="ps-4 fw-bold text-primary">#ORD-{order.id}</td>
                      <td>
                        <div className="d-flex flex-column">
                          <span className="fw-bold">{order.customer_name || 'Guest User'}</span>
                          <span className="text-muted small">{order.email}</span>
                        </div>
                      </td>
                      <td className="fw-bold">₹{parseFloat(order.total_amount).toLocaleString()}</td>
                      <td className="text-muted">{new Date(order.order_date).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge rounded-pill px-3 py-2 ${getStatusBadge(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <div className="dropdown">
                          <button className="btn btn-dark btn-sm px-3 dropdown-toggle" type="button" data-bs-toggle="dropdown">
                            Update
                          </button>
                          <ul className="dropdown-menu shadow border-0">
                            <li><h6 className="dropdown-header">Change Status</h6></li>
                            <li><button className="dropdown-item" onClick={() => updateStatus(order.id, 'Confirmed')}>Confirmed</button></li>
                            <li><button className="dropdown-item" onClick={() => updateStatus(order.id, 'On The Way')}>On The Way</button></li>
                            <li><button className="dropdown-item text-success fw-bold" onClick={() => updateStatus(order.id, 'Delivered')}>Delivered</button></li>
                            <li><hr className="dropdown-divider" /></li>
                            <li><button className="dropdown-item text-danger" onClick={() => updateStatus(order.id, 'Cancelled')}>Cancelled</button></li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;