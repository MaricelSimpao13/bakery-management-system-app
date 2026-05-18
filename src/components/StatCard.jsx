/**
 * A reusable card component for displaying dashboard metrics.
 * * @param {string} title - The label for the statistic (e.g., "Total Orders")
 * @param {number|string} value - The numerical data to display
 * @param {string} icon - Bootstrap icon class (e.g., "bi-cart")
 * @param {string} color - Hex color code or CSS color for the icon background
 */
const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="col-md-6 col-xl-3">
      <div className="card shadow-sm border-0 h-100 overflow-hidden">
        <div className="card-body p-4">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <p className="text-muted small fw-bold text-uppercase mb-1">
                {title}
              </p>
              <h3 className="fw-bold mb-0" style={{ color: '#2c3e50' }}>
                {value}
              </h3>
            </div>
            
            {/* Icon Container with dynamic background */}
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center shadow-sm" 
              style={{ 
                width: '56px', 
                height: '56px', 
                backgroundColor: `${color}15`, // Adds 15% transparency to the hex color
                color: color 
              }}
            >
              <i className={`bi ${icon} fs-3`}></i>
            </div>
          </div>
          
          <div className="mt-3 pt-3 border-top">
            <div className="d-flex align-items-center small text-success">
              <i className="bi bi-arrow-up-short"></i>
              <span>Updated Real-time</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1) !important;
        }
      `}</style>
    </div>
  );
};

export default StatCard;