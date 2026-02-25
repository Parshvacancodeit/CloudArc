import { useNavigate } from 'react-router-dom';
import { FiGrid, FiBook, FiUsers, FiBarChart2, FiTrendingUp, FiClock, FiPackage, FiAlertCircle } from 'react-icons/fi';
import '../../styles/DashboardHome.css';

const DashboardHome = () => {
  const navigate = useNavigate();

  // Mock data - will be replaced with API calls
  const stats = {
    activeOrders: 24,
    todayOrders: 156,
    avgPrepTime: 18,
    menuItems: 87,
    teamMembers: 12,
    revenue: 45780
  };

  const recentOrders = [
    { id: '#2847', status: 'preparing', time: '8 min', items: 3, platform: 'Zomato' },
    { id: '#2848', status: 'ready', time: '12 min', items: 2, platform: 'Swiggy' },
    { id: '#2849', status: 'received', time: '2 min', items: 4, platform: 'Direct' },
    { id: '#2850', status: 'dispatched', time: '18 min', items: 1, platform: 'Uber Eats' }
  ];

  const quickActions = [
    {
      title: 'Order Management',
      description: 'View and manage all orders in real-time',
      icon: FiGrid,
      color: '#00ADB5',
      path: '/dashboard/orders',
      stats: `${stats.activeOrders} active`
    },
    {
      title: 'Menu Control',
      description: 'Update menu items and pricing',
      icon: FiBook,
      color: '#FF5722',
      path: '/dashboard/menu',
      stats: `${stats.menuItems} items`
    },
    {
      title: 'Team Management',
      description: 'Manage staff and permissions',
      icon: FiUsers,
      color: '#00ADB5',
      path: '/dashboard/team',
      stats: `${stats.teamMembers} members`
    },
    {
      title: 'Analytics',
      description: 'View detailed performance metrics',
      icon: FiBarChart2,
      color: '#FF5722',
      path: '/dashboard/analytics',
      stats: 'View insights'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      received: '#3B82F6',
      preparing: '#FF5722',
      ready: '#10B981',
      dispatched: '#8B5CF6'
    };
    return colors[status] || '#64748B';
  };

  return (
    <div className="dashboard-home">
      <div className="dashboard-header">
        <div>
          <h1>Welcome Back!</h1>
          <p>Here's what's happening with your kitchen today</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <FiClock />
            <span>View Schedule</span>
          </button>
          <button className="btn-primary" onClick={() => navigate('/dashboard/orders')}>
            <FiPackage />
            <span>New Order</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(0, 173, 181, 0.1)' }}>
            <FiPackage style={{ color: '#00ADB5' }} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Today's Orders</span>
            <span className="stat-value">{stats.todayOrders}</span>
            <span className="stat-change positive">
              <FiTrendingUp /> +12% from yesterday
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 87, 34, 0.1)' }}>
            <FiGrid style={{ color: '#FF5722' }} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Active Orders</span>
            <span className="stat-value">{stats.activeOrders}</span>
            <span className="stat-change neutral">In progress</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(0, 173, 181, 0.1)' }}>
            <FiClock style={{ color: '#00ADB5' }} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Avg. Prep Time</span>
            <span className="stat-value">{stats.avgPrepTime}min</span>
            <span className="stat-change positive">
              <FiTrendingUp /> -2 min faster
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 87, 34, 0.1)' }}>
            <FiBarChart2 style={{ color: '#FF5722' }} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Revenue Today</span>
            <span className="stat-value">₹{stats.revenue.toLocaleString()}</span>
            <span className="stat-change positive">
              <FiTrendingUp /> +8% from avg
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-header">
        <h2>Quick Actions</h2>
        <p>Navigate to key sections</p>
      </div>

      <div className="quick-actions-grid">
        {quickActions.map((action, index) => (
          <div 
            key={index}
            className="action-card"
            onClick={() => navigate(action.path)}
            style={{ '--accent-color': action.color }}
          >
            <div className="action-header">
              <div className="action-icon">
                <action.icon />
              </div>
              <span className="action-stats">{action.stats}</span>
            </div>
            <h3>{action.title}</h3>
            <p>{action.description}</p>
            <div className="action-arrow">→</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="dashboard-grid">
        <div className="activity-section">
          <div className="section-header">
            <h2>Recent Orders</h2>
            <button 
              className="view-all-btn"
              onClick={() => navigate('/dashboard/orders')}
            >
              View All
            </button>
          </div>
          
          <div className="orders-list">
            {recentOrders.map((order) => (
              <div key={order.id} className="order-item">
                <div className="order-id-section">
                  <span className="order-id">{order.id}</span>
                  <span 
                    className="order-status"
                    style={{ 
                      background: `${getStatusColor(order.status)}20`,
                      color: getStatusColor(order.status)
                    }}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="order-details">
                  <span className="order-platform">{order.platform}</span>
                  <span className="order-items">{order.items} items</span>
                </div>
                <div className="order-time">{order.time} ago</div>
              </div>
            ))}
          </div>
        </div>

        <div className="alerts-section">
          <div className="section-header">
            <h2>Alerts</h2>
          </div>
          
          <div className="alerts-list">
            <div className="alert-item warning">
              <FiAlertCircle className="alert-icon" />
              <div className="alert-content">
                <h4>Low Stock Alert</h4>
                <p>3 items running low in inventory</p>
                <span className="alert-time">10 min ago</span>
              </div>
            </div>

            <div className="alert-item info">
              <FiAlertCircle className="alert-icon" />
              <div className="alert-content">
                <h4>Peak Hours Approaching</h4>
                <p>Lunch rush starting in 30 minutes</p>
                <span className="alert-time">Just now</span>
              </div>
            </div>

            <div className="alert-item success">
              <FiAlertCircle className="alert-icon" />
              <div className="alert-content">
                <h4>Daily Target Achieved</h4>
                <p>You've completed 150 orders today!</p>
                <span className="alert-time">1 hour ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
