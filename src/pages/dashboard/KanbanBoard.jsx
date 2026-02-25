import { useState } from 'react';
import { FiSearch, FiFilter, FiPlus, FiClock, FiPackage, FiMapPin, FiPhone, FiX } from 'react-icons/fi';
import '../../styles/KanbanBoard.css';

const KanbanBoard = () => {
  // Mock order data - will be replaced with API
  const [orders, setOrders] = useState({
    received: [
      {
        id: '2847',
        platform: 'Zomato',
        time: '2 min ago',
        items: [
          { name: 'Margherita Pizza', qty: 2 },
          { name: 'Caesar Salad', qty: 1 }
        ],
        customer: 'Rahul Sharma',
        phone: '+91 98765 43210',
        address: 'Sector 18, Noida',
        total: 850,
        priority: 'normal'
      },
      {
        id: '2848',
        platform: 'Swiggy',
        time: '4 min ago',
        items: [
          { name: 'Chicken Burger', qty: 1 },
          { name: 'French Fries', qty: 2 }
        ],
        customer: 'Priya Patel',
        phone: '+91 98765 43211',
        address: 'Koramangala, Bangalore',
        total: 450,
        priority: 'high'
      }
    ],
    preparing: [
      {
        id: '2843',
        platform: 'Uber Eats',
        time: '8 min ago',
        items: [
          { name: 'Veg Biryani', qty: 2 },
          { name: 'Raita', qty: 1 }
        ],
        customer: 'Amit Kumar',
        phone: '+91 98765 43212',
        address: 'Whitefield, Bangalore',
        total: 520,
        priority: 'normal',
        assignedTo: 'Station 2'
      },
      {
        id: '2844',
        platform: 'Zomato',
        time: '10 min ago',
        items: [
          { name: 'Grilled Chicken', qty: 1 },
          { name: 'Mashed Potatoes', qty: 2 }
        ],
        customer: 'Sneha Reddy',
        phone: '+91 98765 43213',
        address: 'Banjara Hills, Hyderabad',
        total: 680,
        priority: 'normal',
        assignedTo: 'Station 1'
      }
    ],
    ready: [
      {
        id: '2838',
        platform: 'Zomato',
        time: '15 min ago',
        items: [
          { name: 'Pepperoni Pizza', qty: 2 },
          { name: 'Coke', qty: 1 }
        ],
        customer: 'Arjun Verma',
        phone: '+91 98765 43214',
        address: 'Vasant Kunj, Delhi',
        total: 920,
        priority: 'high',
        completedAt: new Date()
      }
    ],
    dispatched: [
      {
        id: '2832',
        platform: 'Uber Eats',
        time: '22 min ago',
        items: [
          { name: 'Sushi Rolls', qty: 3 },
          { name: 'Miso Soup', qty: 2 }
        ],
        customer: 'Kavya Iyer',
        phone: '+91 98765 43215',
        address: 'Powai, Mumbai',
        total: 1250,
        priority: 'normal',
        driver: 'Rajesh (KA01AB1234)',
        eta: '12 min'
      }
    ]
  });

  const [draggedOrder, setDraggedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showNewOrder, setShowNewOrder] = useState(false);

  const columns = [
    { id: 'received', title: 'Received', color: '#3B82F6', count: orders.received.length },
    { id: 'preparing', title: 'Preparing', color: '#FF5722', count: orders.preparing.length },
    { id: 'ready', title: 'Ready', color: '#10B981', count: orders.ready.length },
    { id: 'dispatched', title: 'Dispatched', color: '#8B5CF6', count: orders.dispatched.length }
  ];

  const handleDragStart = (e, order, sourceColumn) => {
    setDraggedOrder({ order, sourceColumn });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetColumn) => {
    e.preventDefault();
    
    if (!draggedOrder) return;
    
    const { order, sourceColumn } = draggedOrder;
    
    if (sourceColumn === targetColumn) return;

    setOrders(prevOrders => {
      const newOrders = { ...prevOrders };
      
      // Remove from source
      newOrders[sourceColumn] = newOrders[sourceColumn].filter(o => o.id !== order.id);
      
      // Add to target
      newOrders[targetColumn] = [...newOrders[targetColumn], order];
      
      return newOrders;
    });
    
    setDraggedOrder(null);
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#FF5722';
      case 'normal': return '#00ADB5';
      case 'low': return '#64748B';
      default: return '#64748B';
    }
  };

  const filteredOrders = (columnOrders) => {
    if (!searchTerm) return columnOrders;
    return columnOrders.filter(order => 
      order.id.includes(searchTerm) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.platform.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="kanban-container">
      <div className="kanban-header">
        <div>
          <h1>Order Management</h1>
          <p>Drag and drop orders between stages</p>
        </div>
        <div className="header-actions">
          <div className="search-box">
            <FiSearch />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-secondary">
            <FiFilter />
            <span>Filter</span>
          </button>
          <button className="btn-primary" onClick={() => setShowNewOrder(true)}>
            <FiPlus />
            <span>New Order</span>
          </button>
        </div>
      </div>

      <div className="kanban-board">
        {columns.map((column) => (
          <div 
            key={column.id}
            className="kanban-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="column-header">
              <div className="column-title">
                <div 
                  className="status-indicator"
                  style={{ background: column.color }}
                />
                <h3>{column.title}</h3>
                <span className="order-count">{column.count}</span>
              </div>
            </div>

            <div className="column-content">
              {filteredOrders(orders[column.id]).map((order) => (
                <div
                  key={order.id}
                  className="order-card"
                  draggable
                  onDragStart={(e) => handleDragStart(e, order, column.id)}
                  onClick={() => setSelectedOrder(order)}
                  style={{ borderLeftColor: column.color }}
                >
                  <div className="order-card-header">
                    <span className="order-number">#{order.id}</span>
                    <span 
                      className="priority-badge"
                      style={{ background: `${getPriorityColor(order.priority)}20`, color: getPriorityColor(order.priority) }}
                    >
                      {order.priority}
                    </span>
                  </div>

                  <div className="order-platform-badge">{order.platform}</div>

                  <div className="order-items">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="item-row">
                        <span>{item.qty}x</span>
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="order-footer">
                    <div className="order-total">₹{order.total}</div>
                    <div className="order-time">
                      <FiClock />
                      {order.time}
                    </div>
                  </div>

                  {order.assignedTo && (
                    <div className="assigned-badge">
                      {order.assignedTo}
                    </div>
                  )}

                  {order.eta && (
                    <div className="eta-badge">
                      ETA: {order.eta}
                    </div>
                  )}
                </div>
              ))}

              {filteredOrders(orders[column.id]).length === 0 && (
                <div className="empty-column">
                  <FiPackage />
                  <p>No orders in this stage</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order #{selectedOrder.id}</h2>
              <button className="close-btn" onClick={() => setSelectedOrder(null)}>
                <FiX />
              </button>
            </div>

            <div className="modal-body">
              <div className="detail-section">
                <h3>Customer Details</h3>
                <div className="detail-row">
                  <FiPackage />
                  <span>{selectedOrder.customer}</span>
                </div>
                <div className="detail-row">
                  <FiPhone />
                  <span>{selectedOrder.phone}</span>
                </div>
                <div className="detail-row">
                  <FiMapPin />
                  <span>{selectedOrder.address}</span>
                </div>
              </div>

              <div className="detail-section">
                <h3>Order Items</h3>
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="item-detail">
                    <span>{item.qty}x {item.name}</span>
                  </div>
                ))}
              </div>

              <div className="detail-section">
                <div className="total-row">
                  <span>Total Amount</span>
                  <span className="total-amount">₹{selectedOrder.total}</span>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setSelectedOrder(null)}>
                Close
              </button>
              <button className="btn-primary">
                Print Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;
