import { useState } from 'react';
import { FiUser, FiLock, FiBell, FiCreditCard, FiMapPin, FiGlobe, FiSave, FiAlertCircle } from 'react-icons/fi';
import '../../styles/Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    // Profile
    kitchenName: 'Urban Bites Kitchen',
    ownerName: 'Rajesh Kumar',
    email: 'rajesh@urbanbites.com',
    phone: '+91 98765 43210',
    
    // Location
    address: '123 MG Road',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
    
    // Notifications
    orderNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    lowStockAlerts: true,
    peakHourReminders: true,
    
    // Business
    gstNumber: '29ABCDE1234F1Z5',
    fssaiLicense: '12345678901234',
    avgPrepTime: 18,
    minOrderValue: 0,
    deliveryRadius: 5,
    
    // Integrations
    zomatoConnected: true,
    swiggyConnected: true,
    uberEatsConnected: false,
    
    // Operating Hours
    operatingHours: {
      monday: { open: '09:00', close: '22:00', closed: false },
      tuesday: { open: '09:00', close: '22:00', closed: false },
      wednesday: { open: '09:00', close: '22:00', closed: false },
      thursday: { open: '09:00', close: '22:00', closed: false },
      friday: { open: '09:00', close: '23:00', closed: false },
      saturday: { open: '09:00', close: '23:00', closed: false },
      sunday: { open: '10:00', close: '22:00', closed: false }
    }
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'business', label: 'Business', icon: FiMapPin },
    { id: 'notifications', label: 'Notifications', icon: FiBell },
    { id: 'integrations', label: 'Integrations', icon: FiGlobe },
    { id: 'hours', label: 'Operating Hours', icon: FiAlertCircle },
    { id: 'security', label: 'Security', icon: FiLock }
  ];

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleHoursChange = (day, field, value) => {
    setSettings(prev => ({
      ...prev,
      operatingHours: {
        ...prev.operatingHours,
        [day]: {
          ...prev.operatingHours[day],
          [field]: value
        }
      }
    }));
  };

  const handleSave = () => {
    // Here you would make an API call to save settings
    console.log('Saving settings:', settings);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="settings-container">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your kitchen preferences and configurations</p>
        </div>
        <button className="btn-primary" onClick={handleSave}>
          <FiSave />
          <span>Save Changes</span>
        </button>
      </div>

      {showSuccess && (
        <div className="success-banner">
          <FiAlertCircle />
          <span>Settings saved successfully!</span>
        </div>
      )}

      <div className="settings-layout">
        <div className="settings-sidebar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="settings-content">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="settings-section">
              <h2>Kitchen Profile</h2>
              <p className="section-description">Update your kitchen information</p>

              <div className="form-grid">
                <div className="form-group">
                  <label>Kitchen Name</label>
                  <input
                    type="text"
                    value={settings.kitchenName}
                    onChange={(e) => handleInputChange('kitchenName', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Owner Name</label>
                  <input
                    type="text"
                    value={settings.ownerName}
                    onChange={(e) => handleInputChange('ownerName', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={settings.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                  />
                </div>

                <div className="form-group full-width">
                  <label>Address</label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    value={settings.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    value={settings.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>PIN Code</label>
                  <input
                    type="text"
                    value={settings.pincode}
                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Business Tab */}
          {activeTab === 'business' && (
            <div className="settings-section">
              <h2>Business Settings</h2>
              <p className="section-description">Configure your business details</p>

              <div className="form-grid">
                <div className="form-group">
                  <label>GST Number</label>
                  <input
                    type="text"
                    value={settings.gstNumber}
                    onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                    placeholder="29ABCDE1234F1Z5"
                  />
                </div>

                <div className="form-group">
                  <label>FSSAI License</label>
                  <input
                    type="text"
                    value={settings.fssaiLicense}
                    onChange={(e) => handleInputChange('fssaiLicense', e.target.value)}
                    placeholder="12345678901234"
                  />
                </div>

                <div className="form-group">
                  <label>Avg Prep Time (minutes)</label>
                  <input
                    type="number"
                    value={settings.avgPrepTime}
                    onChange={(e) => handleInputChange('avgPrepTime', e.target.value)}
                  />
                  <span className="helper-text">Default preparation time for orders</span>
                </div>

                <div className="form-group">
                  <label>Min Order Value (₹)</label>
                  <input
                    type="number"
                    value={settings.minOrderValue}
                    onChange={(e) => handleInputChange('minOrderValue', e.target.value)}
                  />
                  <span className="helper-text">0 for no minimum</span>
                </div>

                <div className="form-group">
                  <label>Delivery Radius (km)</label>
                  <input
                    type="number"
                    value={settings.deliveryRadius}
                    onChange={(e) => handleInputChange('deliveryRadius', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Preferences</h2>
              <p className="section-description">Choose how you want to be notified</p>

              <div className="toggle-list">
                <div className="toggle-item">
                  <div>
                    <h4>Order Notifications</h4>
                    <p>Get notified when new orders arrive</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.orderNotifications}
                      onChange={(e) => handleInputChange('orderNotifications', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div>
                    <h4>Email Notifications</h4>
                    <p>Receive updates via email</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div>
                    <h4>SMS Notifications</h4>
                    <p>Get SMS alerts for critical updates</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.smsNotifications}
                      onChange={(e) => handleInputChange('smsNotifications', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div>
                    <h4>Low Stock Alerts</h4>
                    <p>Alert when inventory is running low</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.lowStockAlerts}
                      onChange={(e) => handleInputChange('lowStockAlerts', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div>
                    <h4>Peak Hour Reminders</h4>
                    <p>Get notified before peak hours</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={settings.peakHourReminders}
                      onChange={(e) => handleInputChange('peakHourReminders', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Integrations Tab */}
          {activeTab === 'integrations' && (
            <div className="settings-section">
              <h2>Platform Integrations</h2>
              <p className="section-description">Manage your delivery platform connections</p>

              <div className="integration-list">
                <div className="integration-card">
                  <div className="integration-info">
                    <div className="integration-icon" style={{ background: '#E23744' }}>Z</div>
                    <div>
                      <h4>Zomato</h4>
                      <p>Sync menu and orders from Zomato</p>
                    </div>
                  </div>
                  <div className="integration-status">
                    {settings.zomatoConnected ? (
                      <>
                        <span className="status-badge connected">Connected</span>
                        <button className="btn-secondary small">Configure</button>
                      </>
                    ) : (
                      <button className="btn-primary small">Connect</button>
                    )}
                  </div>
                </div>

                <div className="integration-card">
                  <div className="integration-info">
                    <div className="integration-icon" style={{ background: '#FC8019' }}>S</div>
                    <div>
                      <h4>Swiggy</h4>
                      <p>Sync menu and orders from Swiggy</p>
                    </div>
                  </div>
                  <div className="integration-status">
                    {settings.swiggyConnected ? (
                      <>
                        <span className="status-badge connected">Connected</span>
                        <button className="btn-secondary small">Configure</button>
                      </>
                    ) : (
                      <button className="btn-primary small">Connect</button>
                    )}
                  </div>
                </div>

                <div className="integration-card">
                  <div className="integration-info">
                    <div className="integration-icon" style={{ background: '#06C167' }}>U</div>
                    <div>
                      <h4>Uber Eats</h4>
                      <p>Sync menu and orders from Uber Eats</p>
                    </div>
                  </div>
                  <div className="integration-status">
                    {settings.uberEatsConnected ? (
                      <>
                        <span className="status-badge connected">Connected</span>
                        <button className="btn-secondary small">Configure</button>
                      </>
                    ) : (
                      <button className="btn-primary small">Connect</button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Operating Hours Tab */}
          {activeTab === 'hours' && (
            <div className="settings-section">
              <h2>Operating Hours</h2>
              <p className="section-description">Set your kitchen working hours</p>

              <div className="hours-list">
                {days.map(day => (
                  <div key={day} className="hours-item">
                    <div className="day-label">
                      <span>{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={!settings.operatingHours[day].closed}
                          onChange={(e) => handleHoursChange(day, 'closed', !e.target.checked)}
                        />
                        <span>Open</span>
                      </label>
                    </div>
                    {!settings.operatingHours[day].closed && (
                      <div className="time-inputs">
                        <input
                          type="time"
                          value={settings.operatingHours[day].open}
                          onChange={(e) => handleHoursChange(day, 'open', e.target.value)}
                        />
                        <span>to</span>
                        <input
                          type="time"
                          value={settings.operatingHours[day].close}
                          onChange={(e) => handleHoursChange(day, 'close', e.target.value)}
                        />
                      </div>
                    )}
                    {settings.operatingHours[day].closed && (
                      <span className="closed-badge">Closed</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="settings-section">
              <h2>Security Settings</h2>
              <p className="section-description">Manage your account security</p>

              <div className="security-options">
                <div className="security-card">
                  <FiLock className="security-icon" />
                  <h4>Change Password</h4>
                  <p>Update your account password</p>
                  <button className="btn-secondary">Change Password</button>
                </div>

                <div className="security-card">
                  <FiAlertCircle className="security-icon" />
                  <h4>Two-Factor Authentication</h4>
                  <p>Add an extra layer of security</p>
                  <button className="btn-primary">Enable 2FA</button>
                </div>

                <div className="security-card">
                  <FiUser className="security-icon" />
                  <h4>Active Sessions</h4>
                  <p>Manage your active login sessions</p>
                  <button className="btn-secondary">View Sessions</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
