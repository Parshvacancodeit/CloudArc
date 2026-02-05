import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    kitchenName: '',
    businessType: '',
    city: '',
    dailyOrders: ''
  });

  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!validateEmail(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      }
      if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (step === 2) {
      if (formData.kitchenName.trim() === '') {
        newErrors.kitchenName = 'Please enter your kitchen name';
      }
      if (!formData.businessType) {
        newErrors.businessType = 'Please select a business type';
      }
      if (formData.city.trim() === '') {
        newErrors.city = 'Please enter your city';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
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
    } else if (name === 'password' && value.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (name === 'confirmPassword' && value !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log('Form submitted:', formData);

    // Here you would make an API call to /api/v1/onboarding/register
    /* Example:
    fetch('/api/v1/onboarding/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
      window.location.href = '/dashboard';
    })
    .catch(error => {
      console.error('Error:', error);
    });
    */

    // For demo purposes
    alert(`Account created successfully! ✅\n\nForm data:\n${JSON.stringify(formData, null, 2)}`);
  };

  const visualContent = {
    1: {
      image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800",
      badge1: { icon: 'check', title: 'Fast Setup', subtitle: 'Under 2 minutes' },
      badge2: { icon: 'shield', title: 'Secure', subtitle: 'Bank-level encryption' },
      title: 'Welcome to CloudArc',
      description: 'Join 500+ cloud kitchens streamlining their operations with real-time order tracking and seamless platform integration.',
      features: ['Free Trial', 'No Credit Card']
    },
    2: {
      image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=800",
      badge1: { icon: 'home', title: 'Multi-Brand', subtitle: 'One kitchen, many brands' },
      badge2: { icon: 'clock', title: 'Real-Time', subtitle: 'Live order tracking' },
      title: 'Your Kitchen, Your Way',
      description: 'Whether you run a cloud kitchen or a restaurant with delivery, CloudArc adapts to your workflow seamlessly.',
      features: ['Kanban Board', 'Live Updates']
    },
    3: {
      image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800",
      badge1: { icon: 'activity', title: 'Scale Ready', subtitle: 'Grow without limits' },
      badge2: { icon: 'package', title: 'All Platforms', subtitle: 'Zomato, Swiggy & more' },
      title: 'Almost There!',
      description: 'We optimize CloudArc\'s performance based on your kitchen scale. From 10 to 1000+ orders, we\'ve got you covered.',
      features: ['Analytics Dashboard', 'Performance Insights']
    }
  };

  const currentVisual = visualContent[currentStep];

  const renderIcon = (iconName) => {
    const icons = {
      check: <polyline points="20 6 9 17 4 12"></polyline>,
      shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>,
      home: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>,
      clock: (
        <>
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </>
      ),
      activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>,
      package: (
        <>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        </>
      )
    };
    return icons[iconName] || null;
  };

  return (
    <div>
      <Navbar variant="auth" />

      <div className="onboarding-container">
        {/* FORM SECTION */}
        <div className="form-section">
          <div className="form-wrapper">
            {/* Progress Indicator */}
            <div className="progress-container">
              <div className="step-indicator">
                {[1, 2, 3].map(step => (
                  <div 
                    key={step}
                    className={`step-dot ${currentStep === step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}
                  ></div>
                ))}
              </div>
              <div className="step-info">
                <span className="step-number">Step {currentStep} of {totalSteps}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* STEP 1: Account */}
              <div className={`form-step ${currentStep === 1 ? 'active' : ''}`}>
                <h2 className="step-title">Create Your Account</h2>
                <p className="step-description">Let's start with your login credentials</p>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <span className="helper-text">Used for login and account access</span>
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
                  {errors.email && <span className="error-message show">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="password">Password</label>
                  <span className="helper-text">Choose a secure password (min. 8 characters)</span>
                  <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    required
                    minLength="8"
                  />
                  {errors.password && <span className="error-message show">{errors.password}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
                  <input 
                    type="password" 
                    id="confirmPassword" 
                    name="confirmPassword" 
                    className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    required
                  />
                  {errors.confirmPassword && <span className="error-message show">{errors.confirmPassword}</span>}
                </div>

                <div className="button-group">
                  <button type="button" className="btn btn-primary" onClick={nextStep}>Continue</button>
                </div>
              </div>

              {/* STEP 2: Kitchen Info */}
              <div className={`form-step ${currentStep === 2 ? 'active' : ''}`}>
                <h2 className="step-title">Kitchen Information</h2>
                <p className="step-description">Tell us about your kitchen setup</p>

                <div className="form-group">
                  <label className="form-label" htmlFor="kitchenName">Kitchen / Brand Name</label>
                  <span className="helper-text">How your kitchen will be identified in CloudArc</span>
                  <input 
                    type="text" 
                    id="kitchenName" 
                    name="kitchenName" 
                    className={`form-input ${errors.kitchenName ? 'error' : ''}`}
                    placeholder="e.g., Spice Kitchen, Urban Bites"
                    value={formData.kitchenName}
                    onChange={handleInputChange}
                    required
                  />
                  {errors.kitchenName && <span className="error-message show">{errors.kitchenName}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Business Type</label>
                  <span className="helper-text">Helps us understand your setup</span>
                  <div className="radio-group">
                    <label className="radio-option">
                      <input 
                        type="radio" 
                        name="businessType" 
                        value="cloud-kitchen"
                        checked={formData.businessType === 'cloud-kitchen'}
                        onChange={handleInputChange}
                        required
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-label">
                        <div className="radio-title">Cloud Kitchen</div>
                        <div className="radio-helper">Delivery-only operations</div>
                      </span>
                    </label>
                    <label className="radio-option">
                      <input 
                        type="radio" 
                        name="businessType" 
                        value="restaurant-delivery"
                        checked={formData.businessType === 'restaurant-delivery'}
                        onChange={handleInputChange}
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-label">
                        <div className="radio-title">Restaurant + Delivery</div>
                        <div className="radio-helper">Dine-in with delivery services</div>
                      </span>
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="city">City</label>
                  <span className="helper-text">Used only for basic context</span>
                  <input 
                    type="text" 
                    id="city" 
                    name="city" 
                    className={`form-input ${errors.city ? 'error' : ''}`}
                    placeholder="e.g., Mumbai, Delhi, Bangalore"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                  {errors.city && <span className="error-message show">{errors.city}</span>}
                </div>

                <div className="button-group">
                  <button type="button" className="btn btn-secondary" onClick={prevStep}>Back</button>
                  <button type="button" className="btn btn-primary" onClick={nextStep}>Continue</button>
                </div>
              </div>

              {/* STEP 3: Operational Scale */}
              <div className={`form-step ${currentStep === 3 ? 'active' : ''}`}>
                <h2 className="step-title">Operational Scale</h2>
                <p className="step-description">Optional: Help us understand your kitchen size</p>

                <div className="form-group">
                  <label className="form-label">Approximate Daily Orders</label>
                  <span className="helper-text">Just an estimate to understand kitchen scale</span>
                  <div className="radio-group">
                    <label className="radio-option">
                      <input 
                        type="radio" 
                        name="dailyOrders" 
                        value="0-10"
                        checked={formData.dailyOrders === '0-10'}
                        onChange={handleInputChange}
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-label">
                        <div className="radio-title">0–10 orders</div>
                        <div className="radio-helper">Just getting started</div>
                      </span>
                    </label>
                    <label className="radio-option">
                      <input 
                        type="radio" 
                        name="dailyOrders" 
                        value="10-30"
                        checked={formData.dailyOrders === '10-30'}
                        onChange={handleInputChange}
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-label">
                        <div className="radio-title">10–30 orders</div>
                        <div className="radio-helper">Growing operation</div>
                      </span>
                    </label>
                    <label className="radio-option">
                      <input 
                        type="radio" 
                        name="dailyOrders" 
                        value="30+"
                        checked={formData.dailyOrders === '30+'}
                        onChange={handleInputChange}
                      />
                      <span className="radio-custom"></span>
                      <span className="radio-label">
                        <div className="radio-title">30+ orders</div>
                        <div className="radio-helper">Established kitchen</div>
                      </span>
                    </label>
                  </div>
                </div>

                <div className="button-group">
                  <button type="button" className="btn btn-secondary" onClick={prevStep}>Back</button>
                  <button type="submit" className="btn btn-submit">Complete Setup</button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* VISUAL SECTION */}
        <div className="visual-section">
          <div className="bg-element bg-element-1"></div>
          <div className="bg-element bg-element-2"></div>

          <div className="visual-content">
            {[1, 2, 3].map(step => (
              <div key={step} className={`visual-step ${currentStep === step ? 'active' : ''}`}>
                <div className="hero-image-container">
                  <div className="hero-image">
                    <img src={currentVisual.image} alt="Food" />
                    
                    <div className="floating-badge badge-1">
                      <div className="badge-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          {renderIcon(currentVisual.badge1.icon)}
                        </svg>
                      </div>
                      <div className="badge-text">
                        <div className="badge-title">{currentVisual.badge1.title}</div>
                        <div className="badge-subtitle">{currentVisual.badge1.subtitle}</div>
                      </div>
                    </div>
                    
                    <div className="floating-badge badge-2">
                      <div className="badge-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          {renderIcon(currentVisual.badge2.icon)}
                        </svg>
                      </div>
                      <div className="badge-text">
                        <div className="badge-title">{currentVisual.badge2.title}</div>
                        <div className="badge-subtitle">{currentVisual.badge2.subtitle}</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <h3 className="visual-title">{currentVisual.title}</h3>
                <p className="visual-description">{currentVisual.description}</p>
                
                <div className="visual-features">
                  {currentVisual.features.map((feature, index) => (
                    <div key={index} className="feature-pill">
                      <div className="feature-pill-icon">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
