import  { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  // Inject online Bootstrap and Icons CDN links dynamically
  useEffect(() => {
    const bootstrapLink = document.createElement('link');
    bootstrapLink.rel = 'stylesheet';
    bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css';
    document.head.appendChild(bootstrapLink);

    const iconsLink = document.createElement('link');
    iconsLink.rel = 'stylesheet';
    iconsLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css';
    document.head.appendChild(iconsLink);

    return () => {
      if (document.head.contains(bootstrapLink)) document.head.removeChild(bootstrapLink);
      if (document.head.contains(iconsLink)) document.head.removeChild(iconsLink);
    };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const HARDCODED_ADMIN_USER = 'admin';
    const HARDCODED_ADMIN_PASSWORD = 'admin123';

    setTimeout(() => {
      if (username === HARDCODED_ADMIN_USER && password === HARDCODED_ADMIN_PASSWORD) {
        localStorage.setItem('adminToken', 'mock-security-token-bakeshop-2026');
        localStorage.setItem('adminUser', JSON.stringify({
          name: 'Head Baker Admin',
          username: username,
          role: 'Super Administrator'
        }));
        setIsLoading(false);
        navigate('/');
      } else {
        setError('Please check your admin login details below.');
        setIsLoading(false);
      }
    }, 800); 
  };

  return (
    <div 
      className="d-flex align-items-center justify-content-center min-vh-100" 
      style={{ 
        backgroundImage: `linear-gradient(rgba(18, 14, 10, 0.88), rgba(12, 9, 7, 0.96)), url('http://googleusercontent.com/image_collection/image_retrieval/18153290938875842483_0')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        padding: '20px' 
      }}
    >
      
      {/* Centralized Glassmorphic Transparent Card with Yellow Branding Layout */}
      <div 
        className="card border-0 shadow-lg text-white w-100" 
        style={{ 
          maxWidth: '450px', 
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.04)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1) !important'
        }}
      >
        <div className="card-body p-4 p-sm-5 d-flex flex-column min-vh-50 justify-content-between">
          
          {/* Header Block */}
          <div>
            <div className="text-center mb-4">
              <div className="mb-2" style={{ color: '#ffc107' }}>
                <i className="bi bi-shield-lock-fill display-5"></i>
              </div>
              <h3 className="fw-bold mb-1" style={{ letterSpacing: '0.5px' }}>BAKERY SECURITY</h3>
              <p className="text-white-50 small mb-0">Management Console Terminal Access</p>
            </div>

            {error && (
              <div className="alert alert-danger bg-danger bg-opacity-10 border border-danger border-opacity-25 text-danger rounded-3 small p-3 mb-4 d-flex align-items-center gap-2" role="alert">
                <i className="bi bi-exclamation-triangle-fill"></i>
                <div>{error}</div>
              </div>
            )}

            {/* Form Context */}
            <form onSubmit={handleLogin}>
              {/* Username Control Input */}
              <div className="mb-3">
                <label className="form-label small text-white-50 fw-semibold mb-2">Username Terminal Key</label>
                <div className="input-group">
                  <span className="input-group-text border-0 text-white-50" style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)' }}>
                    <i className="bi bi-user-fill small"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control text-white border-0 py-2.5 px-3 shadow-none custom-focus-yellow"
                    placeholder="admin"
                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)', borderTopRightRadius: '8px', borderBottomRightRadius: '8px' }}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                </div>
              </div>

              {/* Password Control Input */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <label className="form-label small text-white-50 fw-semibold mb-0">Access Keyphrase</label>
                  <button 
                    type="button" 
                    className="btn btn-link p-0 text-decoration-none text-warning small shadow-none fw-medium"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'} me-1`}></i>
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <div className="input-group">
                  <span className="input-group-text border-0 text-white-50" style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)' }}>
                    <i className="bi bi-key-fill small"></i>
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control text-white border-0 py-2.5 px-3 shadow-none custom-focus-yellow"
                    placeholder="••••••••"
                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)', borderTopRightRadius: '8px', borderBottomRightRadius: '8px' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                </div>
              </div>

              {/* Yellow Solid Action Control Button */}
              <button
                type="submit"
                className="btn btn-warning w-100 py-2.5 fw-bold text-uppercase d-flex align-items-center justify-content-center"
                style={{ borderRadius: '8px', fontSize: '0.9rem', letterSpacing: '0.5px', color: '#121214' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Initializing Core...
                  </>
                ) : (
                  <>
                    <i className="bi bi-box-arrow-in-right me-2"></i> Initialize Session
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Connected Footer Branding Section */}
          <div className="text-center mt-5 pt-3 border-top border-secondary border-opacity-25">
            <p className="text-white-50 mb-1" style={{ fontSize: '0.78rem', letterSpacing: '0.3px' }}>
              Artisan Bakery Shop Ecosystem v2.4.0
            </p>
            <p className="text-muted mb-0" style={{ fontSize: '0.7rem' }}>
              &copy; {new Date().getFullYear()} All Rights Reserved. Protected Infrastructure.
            </p>
          </div>

        </div>
      </div>

      {/* Scoped CSS Injector rule handles outline focus colors correctly */}
      <style>{`
        .custom-focus-yellow:focus {
          background-color: rgba(0, 0, 0, 0.35) !important;
          box-shadow: 0 0 0 2px #ffc107 !important;
          color: #ffffff !important;
        }
        .custom-focus-yellow::placeholder {
          color: rgba(255, 255, 255, 0.25);
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;