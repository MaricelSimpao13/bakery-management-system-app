import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Administrative Session Cleansing Terminal Route
 */
const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Destroy local authentication keys
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');

    // Optional: If you use context states, trigger your global clear function here

    // 2. Short synthetic delay for a smooth UI loading state transition
    const redirectTimeout = setTimeout(() => {
      navigate('/admin/login');
    }, 1200);

    return () => clearTimeout(redirectTimeout);
  }, [navigate]);

  return (
    <div className="logout-viewport d-flex flex-column align-items-center justify-content-center text-center">
      <div className="card glass-logout-card p-5 border-0 shadow-lg animate-fade-in">
        <div className="spinner-border text-warning mb-4" role="status" style={{ width: '3.5rem', height: '3.5rem', borderWidth: '4px' }}>
          <span className="visually-hidden">Clearing Terminal Memory...</span>
        </div>
        <h4 className="fw-bold text-white mb-2">Terminating Session</h4>
        <p className="text-white-50 small mb-0">Securely clearing administrative tokens and memory logs...</p>
      </div>

      <style>{`
        .logout-viewport {
          background-image: linear-gradient(rgba(20, 15, 10, 0.85), rgba(12, 9, 6, 0.97)), 
                            url('https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1920&q=80');
          background-size: cover;
          background-position: center;
          min-height: 100vh;
          width: 100vw;
          position: fixed;
          top: 0;
          left: 0;
          zIndex: 9999;
        }

        .glass-logout-card {
          background: rgba(255, 255, 255, 0.05) !important;
          backdrop-filter: blur(24px) saturate(140%);
          -webkit-backdrop-filter: blur(24px) saturate(140%);
          border: 1px solid rgba(255, 255, 255, 0.12) !important;
          border-radius: 24px !important;
          max-width: 420px;
          width: 90%;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7) !important;
        }

        .animate-fade-in {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Logout;