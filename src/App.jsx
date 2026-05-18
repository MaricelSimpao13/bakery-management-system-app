import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import Layout Wrappers
import Sidebar from './components/Sidebar';

// Import Pages
import AdminLogin from './pages/AdminLogin';
import Logout from './pages/Logout';
import Dashboard from './pages/Dashboard';
import ManageItems from './pages/ManageItems';
import Orders from './pages/Orders';

// Import Bootstrap and Icons
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

/**
 * A layout wrapper that safely checks if an admin session is running.
 * If not authenticated, it drops them back to the login gateway cleanly.
 */
const ProtectedAdminLayout = () => {
  const isAuthenticated = localStorage.getItem('adminToken');

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="admin-wrapper d-flex" style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Sidebar is safely inside the protected container view only */}
      <Sidebar />

      {/* Main Panel Content Area */}
      <main className="flex-grow-1 p-4 p-md-5" style={{ overflowY: 'auto', height: '100vh' }}>
        <div className="container-fluid">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/items" element={<ManageItems />} />
            <Route path="/orders" element={<Orders />} />
            {/* Catch-all route for broken sub-dashboard parameters */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Authentication Gateways */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/logout" element={<Logout />} />

        {/* Protected Dashboard Control System Stack */}
        <Route path="/*" element={<ProtectedAdminLayout />} />
      </Routes>

      {/* Scoped Global Styles for Administration UI refinement */}
      <style>{`
        .nav-link.active {
          background-color: #ea580c !important; /* Premium Bakery Orange Match */
          color: white !important;
        }
        .nav-link:hover:not(.active) {
          background-color: rgba(255, 255, 255, 0.1);
        }
        .card {
          border-radius: 12px;
          border: none;
          box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-thumb {
          background: #c2410c;
          border-radius: 10px;
        }
      `}</style>
    </Router>
  );
}

export default App;