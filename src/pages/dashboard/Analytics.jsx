import { useState } from 'react';
import { FiTrendingUp, FiTrendingDown, FiCalendar, FiDownload, FiRefreshCw } from 'react-icons/fi';
import '../../styles/Analytics.css';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Mock analytics data
  const metrics = {
    revenue: {
      current: 145780,
      previous: 132450,
      change: 10.1,
      trending: 'up'
    },
    orders: {
      current: 1247,
      previous: 1156,
      change: 7.9,
      trending: 'up'
    },
    avgOrderValue: {
      current: 428,
      previous: 395,
      change: 8.4,
      trending: 'up'
    },
    prepTime: {
      current: 16.5,
      previous: 18.2,
      change: -9.3,
      trending: 'down'
    }
  };

  const platformData = [
    { name: 'Zomato', orders: 542, revenue: 65040, percentage: 43.5, color: '#E23744' },
    { name: 'Swiggy', orders: 468, revenue: 54120, percentage: 37.5, color: '#FC8019' },
    { name: 'Uber Eats', orders: 187, revenue: 19460, percentage: 12.8, color: '#06C167' },
    { name: 'Direct', orders: 50, revenue: 7160, percentage: 6.2, color: '#00ADB5' }
  ];

  const topItems = [
    { name: 'Margherita Pizza', orders: 342, revenue: 102258, trend: 'up' },
    { name: 'Chicken Burger', orders: 287, revenue: 54243, trend: 'up' },
    { name: 'Veg Biryani', orders: 256, revenue: 63744, trend: 'down' },
    { name: 'Caesar Salad', orders: 198, revenue: 35442, trend: 'up' },
    { name: 'Pasta Alfredo', orders: 164, revenue: 44280, trend: 'stable' }
  ];

  const hourlyData = [
    { hour: '9 AM', orders: 12 },
    { hour: '10 AM', orders: 28 },
    { hour: '11 AM', orders: 45 },
    { hour: '12 PM', orders: 78 },
    { hour: '1 PM', orders: 92 },
    { hour: '2 PM', orders: 86 },
    { hour: '3 PM', orders: 54 },
    { hour: '4 PM', orders: 38 },
    { hour: '5 PM', orders: 42 },
    { hour: '6 PM', orders: 67 },
    { hour: '7 PM', orders: 89 },
    { hour: '8 PM', orders: 95 },
    { hour: '9 PM', orders: 76 },
    { hour: '10 PM', orders: 45 }
  ];

  const weeklyData = [
    { day: 'Mon', orders: 156, revenue: 18720 },
    { day: 'Tue', orders: 189, revenue: 22680 },
    { day: 'Wed', orders: 203, revenue: 24360 },
    { day: 'Thu', orders: 178, revenue: 21360 },
    { day: 'Fri', orders: 234, revenue: 28080 },
    { day: 'Sat', orders: 287, revenue: 34440 },
    { day: 'Sun', orders: 267, revenue: 32040 }
  ];

  const getTrendIcon = (trending) => {
    return trending === 'up' ? (
      <FiTrendingUp className="trend-icon up" />
    ) : (
      <FiTrendingDown className="trend-icon down" />
    );
  };

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString()}`;
  };

  const maxOrders = Math.max(...hourlyData.map(d => d.orders));

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <div>
          <h1>Analytics & Insights</h1>
          <p>Track your kitchen's performance metrics</p>
        </div>
        <div className="header-actions">
          <div className="time-range-selector">
            {['Today', 'Week', 'Month', 'Year'].map(range => (
              <button
                key={range}
                className={`range-btn ${timeRange === range.toLowerCase() ? 'active' : ''}`}
                onClick={() => setTimeRange(range.toLowerCase())}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="btn-secondary">
            <FiDownload />
            <span>Export</span>
          </button>
          <button className="btn-primary">
            <FiRefreshCw />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card large">
          <div className="metric-header">
            <span className="metric-label">Total Revenue</span>
            {getTrendIcon(metrics.revenue.trending)}
          </div>
          <div className="metric-value">{formatCurrency(metrics.revenue.current)}</div>
          <div className={`metric-change ${metrics.revenue.change > 0 ? 'positive' : 'negative'}`}>
            {metrics.revenue.change > 0 ? '+' : ''}{metrics.revenue.change}% from last {timeRange}
          </div>
          <div className="metric-chart">
            {weeklyData.map((item, idx) => (
              <div 
                key={idx}
                className="chart-bar"
                style={{ 
                  height: `${(item.revenue / 35000) * 100}%`,
                  background: '#00ADB5'
                }}
                title={`${item.day}: ${formatCurrency(item.revenue)}`}
              />
            ))}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Total Orders</span>
            {getTrendIcon(metrics.orders.trending)}
          </div>
          <div className="metric-value">{metrics.orders.current}</div>
          <div className={`metric-change ${metrics.orders.change > 0 ? 'positive' : 'negative'}`}>
            {metrics.orders.change > 0 ? '+' : ''}{metrics.orders.change}% from last {timeRange}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Avg Order Value</span>
            {getTrendIcon(metrics.avgOrderValue.trending)}
          </div>
          <div className="metric-value">{formatCurrency(metrics.avgOrderValue.current)}</div>
          <div className={`metric-change ${metrics.avgOrderValue.change > 0 ? 'positive' : 'negative'}`}>
            {metrics.avgOrderValue.change > 0 ? '+' : ''}{metrics.avgOrderValue.change}% from last {timeRange}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Avg Prep Time</span>
            {getTrendIcon('down')}
          </div>
          <div className="metric-value">{metrics.prepTime.current} min</div>
          <div className="metric-change positive">
            {metrics.prepTime.change}% faster than last {timeRange}
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Hourly Orders */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Orders by Hour</h3>
            <span className="chart-subtitle">Peak hours analysis</span>
          </div>
          <div className="hourly-chart">
            {hourlyData.map((item, idx) => (
              <div key={idx} className="hour-column">
                <div 
                  className="hour-bar"
                  style={{ 
                    height: `${(item.orders / maxOrders) * 100}%`,
                    background: item.orders > 80 ? '#FF5722' : '#00ADB5'
                  }}
                  title={`${item.hour}: ${item.orders} orders`}
                />
                <span className="hour-label">{item.hour.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Platform Distribution</h3>
            <span className="chart-subtitle">Revenue by source</span>
          </div>
          <div className="platform-chart">
            {platformData.map((platform, idx) => (
              <div key={idx} className="platform-row">
                <div className="platform-info">
                  <div 
                    className="platform-color"
                    style={{ background: platform.color }}
                  />
                  <span className="platform-name">{platform.name}</span>
                </div>
                <div className="platform-bar-container">
                  <div 
                    className="platform-bar"
                    style={{ 
                      width: `${platform.percentage}%`,
                      background: platform.color
                    }}
                  />
                </div>
                <div className="platform-stats">
                  <span className="platform-percentage">{platform.percentage}%</span>
                  <span className="platform-revenue">{formatCurrency(platform.revenue)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Items & Additional Stats */}
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-header">
            <h3>Top Selling Items</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="items-list">
            {topItems.map((item, idx) => (
              <div key={idx} className="item-row">
                <div className="item-rank">{idx + 1}</div>
                <div className="item-details">
                  <span className="item-name">{item.name}</span>
                  <span className="item-orders">{item.orders} orders</span>
                </div>
                <div className="item-revenue">{formatCurrency(item.revenue)}</div>
                <div className={`item-trend ${item.trend}`}>
                  {item.trend === 'up' && <FiTrendingUp />}
                  {item.trend === 'down' && <FiTrendingDown />}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-header">
            <h3>Performance Metrics</h3>
          </div>
          <div className="performance-stats">
            <div className="performance-item">
              <span className="performance-label">Order Acceptance Rate</span>
              <div className="performance-bar-container">
                <div className="performance-bar" style={{ width: '94%', background: '#10B981' }} />
              </div>
              <span className="performance-value">94%</span>
            </div>
            <div className="performance-item">
              <span className="performance-label">On-Time Delivery</span>
              <div className="performance-bar-container">
                <div className="performance-bar" style={{ width: '87%', background: '#00ADB5' }} />
              </div>
              <span className="performance-value">87%</span>
            </div>
            <div className="performance-item">
              <span className="performance-label">Customer Rating</span>
              <div className="performance-bar-container">
                <div className="performance-bar" style={{ width: '92%', background: '#FF5722' }} />
              </div>
              <span className="performance-value">4.6/5</span>
            </div>
            <div className="performance-item">
              <span className="performance-label">Order Accuracy</span>
              <div className="performance-bar-container">
                <div className="performance-bar" style={{ width: '96%', background: '#10B981' }} />
              </div>
              <span className="performance-value">96%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
