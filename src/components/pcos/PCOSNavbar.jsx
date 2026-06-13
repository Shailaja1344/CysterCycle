import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/pcos/AuthContext';
import './PCOSNavbar.css';

const navLinks = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/predict', label: 'Predict', icon: '🔬' },
  { path: '/chat', label: 'CysterBot', icon: '💬' },
  { path: '/community', label: 'Community', icon: '👭' },
  { path: '/learn', label: 'Learn', icon: '📚' },
];

export default function PCOSNavbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav className={`pcos-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="url(#logoGrad)" strokeWidth="2"/>
              <circle cx="14" cy="14" r="4" fill="url(#logoGrad)"/>
              <circle cx="14" cy="5" r="2" fill="url(#logoGrad)" opacity="0.7"/>
              <circle cx="14" cy="23" r="2" fill="url(#logoGrad)" opacity="0.7"/>
              <circle cx="5" cy="14" r="2" fill="url(#logoGrad)" opacity="0.7"/>
              <circle cx="23" cy="14" r="2" fill="url(#logoGrad)" opacity="0.7"/>
              <circle cx="7.5" cy="7.5" r="1.5" fill="url(#logoGrad)" opacity="0.5"/>
              <circle cx="20.5" cy="7.5" r="1.5" fill="url(#logoGrad)" opacity="0.5"/>
              <circle cx="7.5" cy="20.5" r="1.5" fill="url(#logoGrad)" opacity="0.5"/>
              <circle cx="20.5" cy="20.5" r="1.5" fill="url(#logoGrad)" opacity="0.5"/>
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f43f5e"/>
                  <stop offset="50%" stopColor="#a855f7"/>
                  <stop offset="100%" stopColor="#14b8a6"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">Cyster<span className="logo-accent">Cycle</span></span>
        </Link>

        {/* Desktop nav */}
        <div className="navbar-links">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA & Auth */}
        <div className="navbar-cta">
          <Link to="/predict" className="btn-primary" id="nav-cta-predict">
            Check My Risk
          </Link>

          {user ? (
            <div className="navbar-user-profile">
              <div className="nav-user-avatar" style={{ backgroundColor: user.avatarColor }}>
                {user.username.charAt(0).toUpperCase()}
              </div>
              <span className="nav-user-name">{user.username}</span>
              <button onClick={logout} className="btn-logout" title="Sign Out" aria-label="Sign Out">
                🚪
              </button>
            </div>
          ) : (
            <Link to="/auth" className="btn-signin">
              Sign In 🌸
            </Link>
          )}

          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="hamburger-btn"
          >
            <span className={menuOpen ? 'open' : ''}></span>
            <span className={menuOpen ? 'open' : ''}></span>
            <span className={menuOpen ? 'open' : ''}></span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            <span>{link.icon}</span> {link.label}
          </Link>
        ))}
        {user ? (
          <div className="mobile-user-profile">
            <div className="mobile-user-info">
              <div className="nav-user-avatar" style={{ backgroundColor: user.avatarColor }}>
                {user.username.charAt(0).toUpperCase()}
              </div>
              <span>{user.username}</span>
            </div>
            <button onClick={logout} className="btn-logout-mobile">
              Sign Out 🚪
            </button>
          </div>
        ) : (
          <Link to="/auth" className="mobile-nav-link btn-signin-mobile">
            🔑 Sign In / Register
          </Link>
        )}
        <Link to="/predict" className="btn-primary mobile-cta">
          Check My Risk 🔬
        </Link>
      </div>
    </nav>
  );
}

