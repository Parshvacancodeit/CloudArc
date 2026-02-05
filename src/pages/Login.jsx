import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    // Clear error on input
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const newErrors = { ...errors };

    if (name === 'email' && !validateEmail(value)) {
      newErrors.email = 'Please enter a valid email';
    } else if (name === 'password' && value.trim() === '') {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};

    // Validate email
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Validate password
    if (formData.password.trim() === '') {
      newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Show success message
    setShowSuccess(true);

    // Here you would make an API call to /api/v1/auth/login
    console.log('Login attempt:', formData);

    // For demo purposes
    setTimeout(() => {
      alert(`Login successful! ✅\n\nEmail: ${formData.email}\nRemember me: ${formData.remember}`);
      // navigate('/dashboard');
    }, 1000);

    /* Example API call:
    fetch('/api/v1/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
        remember: formData.remember
      })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        localStorage.setItem('authToken', data.token);
        navigate('/dashboard');
      } else {
        alert('Invalid credentials');
      }
    })
    .catch(error => {
      console.error('Error:', error);
    });
    */
  };

  const handleSocialLogin = (provider) => {
    console.log('Social login with:', provider);
    alert(`Social login with ${provider} coming soon!`);
  };

  return (
    <div>
      <Navbar variant="auth" />

      <div className="login-container">
        {/* VISUAL SECTION */}
        <div className="visual-section">
          <div className="bg-element bg-element-1"></div>
          <div className="bg-element bg-element-2"></div>
          <div className="bg-element bg-element-3"></div>

          <div className="visual-content">
            <div className="visual-step">
              <div className="hero-image-container">
                <div className="hero-image">
                  <img 
                    src="https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Pav Bhaji - Indian Street Food" 
                  />
                  
                  <div className="floating-badge badge-1">
                    <div className="badge-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                      </svg>
                    </div>
                    <div className="badge-text">
                      <div className="badge-title">Real-Time</div>
                      <div className="badge-subtitle">Live order tracking</div>
                    </div>
                  </div>
                  
                  <div className="floating-badge badge-2">
                    <div className="badge-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24"/>
                      </svg>
                    </div>
                    <div className="badge-text">
                      <div className="badge-title">All Platforms</div>
                      <div className="badge-subtitle">Zomato, Swiggy & more</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <h3 className="visual-title">Welcome Back!</h3>
              <p className="visual-description">
                Access your CloudArc dashboard and manage your cloud kitchen operations with real-time order tracking and seamless platform integration.
              </p>
              
              <div className="visual-features">
                <div className="feature-pill">
                  <div className="feature-pill-icon">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  Kanban Board
                </div>
                <div className="feature-pill">
                  <div className="feature-pill-icon">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  Analytics
                </div>
                <div className="feature-pill">
                  <div className="feature-pill-icon">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  Multi-Brand
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FORM SECTION */}
        <div className="form-section">
          <div className="form-wrapper">
            <div className="login-header">
              <h1 className="login-title">Sign In</h1>
              <p className="login-subtitle">Enter your credentials to access your account</p>
            </div>

            {showSuccess && (
              <div className="success-message show">
                ✓ Login successful! Redirecting to dashboard...
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  required
                />
                {errors.email && (
                  <span className="error-message show">{errors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">Password</label>
                <div className="password-container">
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    id="password" 
                    name="password" 
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    required
                  />
                  <button 
                    type="button" 
                    className="toggle-password" 
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <svg id="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {showPassword ? (
                        <>
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                          <line x1="1" y1="1" x2="23" y2="23"></line>
                        </>
                      ) : (
                        <>
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </>
                      )}
                    </svg>
                  </button>
                </div>
                {errors.password && (
                  <span className="error-message show">{errors.password}</span>
                )}
              </div>

              <div className="form-options">
                <div className="remember-me">
                  <input 
                    type="checkbox" 
                    id="remember" 
                    name="remember"
                    checked={formData.remember}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="remember">Remember me</label>
                </div>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>

              <button type="submit" className="btn-login">Sign In</button>
            </form>

            <div className="divider">or continue with</div>

            <div className="social-login">
              <button className="social-btn" onClick={() => handleSocialLogin('google')}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </button>
            </div>

            <div className="signup-link">
              Don't have an account? <Link to="/signup">Sign up</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
