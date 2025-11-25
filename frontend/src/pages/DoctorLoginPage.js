import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import './DoctorLoginPage.css';

const DoctorLoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Please fill out this field.';
    }
    if (!password) {
      newErrors.password = 'Please fill out this field.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/auth/doctor-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
          // Store doctor data in localStorage
          localStorage.setItem('doctor', JSON.stringify(data.doctor));
          
          // Show success message
          const successMsg = document.createElement('div');
          successMsg.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: linear-gradient(135deg, #38B2AC 0%, #2C7A7B 100%); color: white; padding: 2rem 3rem; border-radius: 12px; box-shadow: 0 10px 40px rgba(56, 178, 172, 0.4); z-index: 10000; font-size: 1.2rem; font-weight: 600; text-align: center;';
          successMsg.innerHTML = `✅ Welcome back, Dr. ${data.doctor.fullName}!<br><span style="font-size: 0.9rem; font-weight: 400; margin-top: 0.5rem; display: block;">Redirecting to dashboard...</span>`;
          document.body.appendChild(successMsg);
          
          setTimeout(() => {
            document.body.removeChild(successMsg);
            navigate('/');
          }, 2000);
        } else {
          setServerError(data.message || 'Login failed. Please try again.');
        }
      } catch (err) {
        setServerError('Cannot connect to server. Please make sure the backend is running.');
        console.error('Login error:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="doctor-login-page">
      {/* Background Elements */}
      <div className="doctor-login-bg-elements">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-circle circle-4"></div>
      </div>

      {/* Navigation */}
      <nav className="doctor-login-navbar">
        <div className="doctor-login-nav-container">
          <Link to="/" className="doctor-login-logo">
            <Logo size="medium" />
          </Link>
        </div>
      </nav>

      {/* Login Form Container */}
      <div className="doctor-login-container">
        <div className="doctor-login-card">
          <div className="doctor-login-header">
            <h1 className="doctor-login-brand">MEDIVISION</h1>
            <h2 className="doctor-login-title">Doctor Login</h2>
            <p className="doctor-login-subtitle">Access your professional dashboard</p>
            {serverError && <div className="error-message" style={{marginTop: '1rem', textAlign: 'center'}}>{serverError}</div>}
          </div>

          <form className="doctor-login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
              </div>
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {showPassword ? (
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    ) : (
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    )}
                    {showPassword && <line x1="1" y1="1" x2="23" y2="23" />}
                    {!showPassword && <circle cx="12" cy="12" r="3" />}
                  </svg>
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <button type="submit" className="doctor-login-button" disabled={loading}>
              <span>{loading ? 'Logging in...' : 'Secure Login'}</span>
              <div className="button-ripple"></div>
            </button>

            <div className="doctor-login-links">
              <a href="#" className="forgot-link">
                Forgot password?
              </a>
            </div>

            <div className="doctor-login-register">
              <span>Not registered yet? </span>
              <Link to="/doctor-register" className="register-link">Register here</Link>
            </div>
          </form>
        </div>

        {/* Decorative Elements */}
        <div className="doctor-login-decorations">
          <div className="decoration decoration-1">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#4ecdc4" opacity="0.3" d="M42.7,-57.1C53.5,-45.8,58.8,-30.5,61.2,-15.2C63.6,0.1,63.1,15.4,57.1,27.8C51.1,40.2,39.6,49.7,26.5,55.7C13.4,61.7,-1.3,64.2,-14.5,60.9C-27.7,57.6,-39.4,48.5,-47.3,36.8C-55.2,25.1,-59.3,10.8,-58.7,-3.3C-58.1,-17.4,-52.8,-31.3,-43.3,-42C-33.8,-52.7,-20.1,-60.2,-4.9,-63.1C10.3,-66,30.9,-64.3,42.7,-57.1Z" transform="translate(100 100)" />
            </svg>
          </div>
          <div className="decoration decoration-2">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#44b3aa" opacity="0.2" d="M37.8,-50.9C48.9,-40.1,57.3,-27.4,60.7,-13.2C64.1,1,62.5,16.7,55.4,29.9C48.3,43.1,35.7,53.8,21.1,58.9C6.5,64,-10.1,63.5,-24.7,57.8C-39.3,52.1,-52,41.2,-58.6,27.1C-65.2,13,-65.7,-4.3,-60.7,-18.8C-55.7,-33.3,-45.2,-45,-32.4,-54.8C-19.6,-64.6,-4.5,-72.5,8.9,-73.9C22.3,-75.3,26.7,-61.7,37.8,-50.9Z" transform="translate(100 100)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorLoginPage;
