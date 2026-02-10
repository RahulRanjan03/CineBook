import { Film, LogIn, UserPlus, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav
      style={{
        backgroundColor: '#1a1a2e',
        borderBottom: '1px solid #2a2a4a',
        padding: '16px 0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            color: '#ffffff',
            fontSize: '1.8rem',
            fontWeight: 'bold',
          }}
        >
          <Film size={36} color="#e94560" />
          <span>CineBook</span>
        </Link>

        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <Link
            to="/"
            style={{
              color: '#d0d0ff',
              textDecoration: 'none',
              fontSize: '1.1rem',
            }}
          >
            Movies
          </Link>

          {isAuthenticated ? (
            <>
              <span style={{ color: '#a0a0ff' }}>
                {user ? user.split('@')[0] : 'User'}
              </span>
              <button
                onClick={handleLogout}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'none',
                  border: 'none',
                  color: '#ff6b6b',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                }}
              >
                <LogOut size={20} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#a0a0ff',
                  textDecoration: 'none',
                }}
              >
                <LogIn size={20} />
                Login
              </Link>
              <Link
                to="/register"
                style={{
                  backgroundColor: '#e94560',
                  color: 'white',
                  padding: '10px 20px',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 'bold',
                }}
              >
                <UserPlus size={20} />
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}