import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/pcos/AuthContext';
import './AuthPage.css';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Form states
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect to home or path that referred the user
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Basic Validation
    if (!email || !password) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    if (!isLogin) {
      if (!username) {
        setError('Please enter a username.');
        setLoading(false);
        return;
      }
      if (username.length < 3) {
        setError('Username must be at least 3 characters.');
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        setLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        setLoading(false);
        return;
      }
    }

    try {
      if (isLogin) {
        const res = login(email, password);
        if (res.success) {
          navigate(from, { replace: true });
        } else {
          setError(res.message);
        }
      } else {
        const res = register(username, email, password);
        if (res.success) {
          navigate(from, { replace: true });
        } else {
          setError(res.message);
        }
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-glows">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>

      <div className="auth-container">
        {/* Logo / Brand Header */}
        <div className="auth-header">
          <Link to="/" className="auth-logo">
            <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="url(#authLogoGrad)" strokeWidth="2"/>
              <circle cx="14" cy="14" r="4" fill="url(#authLogoGrad)"/>
              <circle cx="14" cy="5" r="2" fill="url(#authLogoGrad)" opacity="0.7"/>
              <circle cx="14" cy="23" r="2" fill="url(#authLogoGrad)" opacity="0.7"/>
              <circle cx="5" cy="14" r="2" fill="url(#authLogoGrad)" opacity="0.7"/>
              <circle cx="23" cy="14" r="2" fill="url(#authLogoGrad)" opacity="0.7"/>
              <defs>
                <linearGradient id="authLogoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f43f5e"/>
                  <stop offset="50%" stopColor="#a855f7"/>
                  <stop offset="100%" stopColor="#14b8a6"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="logo-text">Cyster<span className="logo-accent">Cycle</span></span>
          </Link>
          <p className="auth-subtitle">
            {isLogin 
              ? 'Welcome back, Cyster! Log in to access the community and tracking.' 
              : 'Join the Cysterhood support network for PCOS & Early Menopause awareness.'}
          </p>
        </div>

        {/* Auth Card */}
        <div className="auth-card">
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${isLogin ? 'active' : ''}`}
              onClick={() => {
                setIsLogin(true);
                setError('');
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth-tab ${!isLogin ? 'active' : ''}`}
              onClick={() => {
                setIsLogin(false);
                setError('');
              }}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="auth-error-bubble">
                <span className="error-icon">⚠️</span>
                <span className="error-msg">{error}</span>
              </div>
            )}

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  placeholder="e.g. JaneDoe"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="auth-input"
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="auth-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
                required
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="auth-input"
                  required
                />
              </div>
            )}

            <button type="submit" className="btn-primary auth-submit-btn" disabled={loading}>
              {loading ? (
                <span className="loading-spinner"></span>
              ) : isLogin ? (
                'Sign In 🌸'
              ) : (
                'Create Account ✨'
              )}
            </button>
          </form>

          {/* Quick Demo Info */}
          <div className="demo-info">
            <p className="demo-title">💡 Quick Testing Accounts:</p>
            <p>Email: <code>jane@example.com</code> / Password: <code>password123</code></p>
            <p>Email: <code>warrior@example.com</code> / Password: <code>password123</code></p>
          </div>
        </div>
      </div>
    </div>
  );
}
