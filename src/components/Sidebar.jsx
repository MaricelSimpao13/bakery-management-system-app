import { NavLink, useNavigate } from 'react-router-dom';

/**
 * Sidebar component for the Admin Panel
 * Includes navigation links with Bootstrap icons and administrative session clearance routing.
 */
const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: 'bi-speedometer2' },
    { name: 'Manage Items', path: '/items', icon: 'bi-box-seam' },
    { name: 'Orders', path: '/orders', icon: 'bi-cart-check' },
  ];

  // Triggers the dedicated logout route to cleanly clear memory buffers and animate the exit
  const handleLogout = () => {
    navigate('/admin/logout');
  };

  return (
    <aside className="bg-dark text-white shadow d-flex flex-column justify-content-between" style={{ width: '280px', minHeight: '100vh', flexShrink: 0 }}>
      
      {/* Top Navigation Wrapper Stack */}
      <div>
        <div className="p-4 border-bottom border-secondary mb-3">
          <h4 className="fw-bold text-warning mb-0 text-center">
            <i className="bi bi-shop me-2"></i>BAKERY ADMIN
          </h4>
        </div>

        <nav className="nav nav-pills flex-column px-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              // Fixed: Removed local "bg-warning" override so App.jsx's bakery-orange active rule functions correctly
              className={({ isActive }) => 
                `nav-link d-flex align-items-center mb-2 py-3 px-3 transition-all ${
                  isActive ? 'active' : 'text-light opacity-75'
                }`
              }
            >
              <i className={`bi ${item.icon} fs-5 me-3`}></i>
              <span className="fw-semibold">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer / Active Session Clearance Block */}
      <div className="p-4 border-top border-secondary">
        <button 
          onClick={handleLogout}
          className="btn btn-outline-danger btn-sm w-100 py-2.5 d-flex align-items-center justify-content-center fw-semibold text-uppercase transition-all"
          style={{ letterSpacing: '0.5px' }}
        >
          <i className="bi bi-box-arrow-right me-2 fs-6"></i> Logout
        </button>
      </div>

      <style>{`
        .transition-all {
          transition: all 0.3s ease;
        }
        .nav-link:hover:not(.active) {
          background-color: rgba(255, 255, 255, 0.1) !important;
          opacity: 1;
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;