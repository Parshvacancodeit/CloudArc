import { useState } from 'react';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiToggleLeft, FiToggleRight, FiImage, FiDollarSign, FiClock, FiX, FiUpload } from 'react-icons/fi';
import '../../styles/MenuManagement.css';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      name: 'Margherita Pizza',
      category: 'Pizza',
      price: 299,
      description: 'Classic tomato and mozzarella',
      prepTime: 15,
      available: true,
      image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg',
      platforms: ['Zomato', 'Swiggy', 'Uber Eats'],
      veg: true,
      bestseller: true
    },
    {
      id: 2,
      name: 'Chicken Burger',
      category: 'Burgers',
      price: 189,
      description: 'Grilled chicken with lettuce and mayo',
      prepTime: 12,
      available: true,
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg',
      platforms: ['Zomato', 'Swiggy'],
      veg: false,
      bestseller: false
    },
    {
      id: 3,
      name: 'Caesar Salad',
      category: 'Salads',
      price: 179,
      description: 'Fresh romaine with caesar dressing',
      prepTime: 8,
      available: true,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      platforms: ['Zomato', 'Uber Eats'],
      veg: true,
      bestseller: false
    },
    {
      id: 4,
      name: 'Veg Biryani',
      category: 'Main Course',
      price: 249,
      description: 'Aromatic basmati rice with vegetables',
      prepTime: 20,
      available: false,
      image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg',
      platforms: ['Zomato', 'Swiggy', 'Uber Eats'],
      veg: true,
      bestseller: true
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    prepTime: '',
    veg: true,
    bestseller: false,
    platforms: []
  });

  const categories = ['All', ...new Set(menuItems.map(item => item.category))];
  const platformOptions = ['Zomato', 'Swiggy', 'Uber Eats', 'Direct'];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAvailability = (id) => {
    setMenuItems(items =>
      items.map(item =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setMenuItems(items => items.filter(item => item.id !== id));
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      prepTime: item.prepTime,
      veg: item.veg,
      bestseller: item.bestseller,
      platforms: item.platforms
    });
    setShowAddModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingItem) {
      // Update existing item
      setMenuItems(items =>
        items.map(item =>
          item.id === editingItem.id
            ? { ...item, ...formData }
            : item
        )
      );
    } else {
      // Add new item
      const newItem = {
        id: Math.max(...menuItems.map(i => i.id)) + 1,
        ...formData,
        available: true,
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'
      };
      setMenuItems([...menuItems, newItem]);
    }

    resetForm();
  };

  const resetForm = () => {
    setShowAddModal(false);
    setEditingItem(null);
    setFormData({
      name: '',
      category: '',
      price: '',
      description: '',
      prepTime: '',
      veg: true,
      bestseller: false,
      platforms: []
    });
  };

  const handlePlatformToggle = (platform) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  return (
    <div className="menu-container">
      <div className="menu-header">
        <div>
          <h1>Menu Management</h1>
          <p>Manage your menu items and availability</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <FiPlus />
          <span>Add Item</span>
        </button>
      </div>

      <div className="menu-controls">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search menu items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="menu-stats">
        <div className="stat-item">
          <span className="stat-label">Total Items</span>
          <span className="stat-value">{menuItems.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Available</span>
          <span className="stat-value">{menuItems.filter(i => i.available).length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Categories</span>
          <span className="stat-value">{categories.length - 1}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Bestsellers</span>
          <span className="stat-value">{menuItems.filter(i => i.bestseller).length}</span>
        </div>
      </div>

      <div className="menu-grid">
        {filteredItems.map(item => (
          <div key={item.id} className={`menu-card ${!item.available ? 'unavailable' : ''}`}>
            <div className="menu-card-image">
              <img src={item.image} alt={item.name} />
              {item.bestseller && (
                <div className="bestseller-badge">Bestseller</div>
              )}
              <div className="veg-badge" style={{ background: item.veg ? '#10B981' : '#EF4444' }}>
                {item.veg ? '●' : '▲'}
              </div>
            </div>

            <div className="menu-card-content">
              <div className="menu-card-header">
                <h3>{item.name}</h3>
                <button
                  className={`availability-toggle ${item.available ? 'active' : ''}`}
                  onClick={() => toggleAvailability(item.id)}
                  title={item.available ? 'Click to disable' : 'Click to enable'}
                >
                  {item.available ? <FiToggleRight /> : <FiToggleLeft />}
                </button>
              </div>

              <p className="menu-card-description">{item.description}</p>

              <div className="menu-card-meta">
                <span className="price">
                  <FiDollarSign />
                  ₹{item.price}
                </span>
                <span className="prep-time">
                  <FiClock />
                  {item.prepTime} min
                </span>
              </div>

              <div className="platform-badges">
                {item.platforms.map(platform => (
                  <span key={platform} className="platform-badge">
                    {platform}
                  </span>
                ))}
              </div>

              <div className="menu-card-actions">
                <button className="action-btn edit" onClick={() => handleEdit(item)}>
                  <FiEdit2 />
                  Edit
                </button>
                <button className="action-btn delete" onClick={() => handleDelete(item.id)}>
                  <FiTrash2 />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="empty-state">
          <FiSearch />
          <h3>No items found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingItem ? 'Edit Menu Item' : 'Add New Item'}</h2>
              <button className="close-btn" onClick={resetForm}>
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Item Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g., Margherita Pizza"
                  />
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    placeholder="e.g., Pizza, Burgers"
                  />
                </div>

                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    placeholder="299"
                  />
                </div>

                <div className="form-group">
                  <label>Prep Time (minutes) *</label>
                  <input
                    type="number"
                    value={formData.prepTime}
                    onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                    required
                    placeholder="15"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows="3"
                  placeholder="Describe your dish..."
                />
              </div>

              <div className="form-group">
                <label>Available on Platforms</label>
                <div className="platform-checkboxes">
                  {platformOptions.map(platform => (
                    <label key={platform} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.platforms.includes(platform)}
                        onChange={() => handlePlatformToggle(platform)}
                      />
                      <span>{platform}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.veg}
                    onChange={(e) => setFormData({ ...formData, veg: e.target.checked })}
                  />
                  <span>Vegetarian</span>
                </label>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.bestseller}
                    onChange={(e) => setFormData({ ...formData, bestseller: e.target.checked })}
                  />
                  <span>Mark as Bestseller</span>
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingItem ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;
