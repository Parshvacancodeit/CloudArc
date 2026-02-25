import { useState } from 'react';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiMail, FiPhone, FiClock, FiX, FiUser } from 'react-icons/fi';
import '../../styles/TeamManagement.css';

const TeamManagement = () => {
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Head Chef',
      email: 'rajesh@cloudarc.com',
      phone: '+91 98765 43210',
      station: 'Station 1',
      shift: 'Morning',
      status: 'active',
      joinedDate: '2024-01-15',
      permissions: ['orders', 'menu', 'inventory']
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Sous Chef',
      email: 'priya@cloudarc.com',
      phone: '+91 98765 43211',
      station: 'Station 2',
      shift: 'Evening',
      status: 'active',
      joinedDate: '2024-02-20',
      permissions: ['orders', 'inventory']
    },
    {
      id: 3,
      name: 'Amit Patel',
      role: 'Line Cook',
      email: 'amit@cloudarc.com',
      phone: '+91 98765 43212',
      station: 'Station 3',
      shift: 'Morning',
      status: 'active',
      joinedDate: '2024-03-10',
      permissions: ['orders']
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      role: 'Manager',
      email: 'sneha@cloudarc.com',
      phone: '+91 98765 43213',
      station: 'All',
      shift: 'Full Day',
      status: 'active',
      joinedDate: '2024-01-01',
      permissions: ['orders', 'menu', 'team', 'analytics', 'settings']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: '',
    station: '',
    shift: 'Morning',
    permissions: []
  });

  const roles = ['All', 'Head Chef', 'Sous Chef', 'Line Cook', 'Manager', 'Delivery'];
  const shifts = ['Morning', 'Evening', 'Night', 'Full Day'];
  const stations = ['Station 1', 'Station 2', 'Station 3', 'All'];
  const permissionOptions = [
    { id: 'orders', label: 'Order Management' },
    { id: 'menu', label: 'Menu Management' },
    { id: 'team', label: 'Team Management' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'settings', label: 'Settings' }
  ];

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'All' || member.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      role: member.role,
      email: member.email,
      phone: member.phone,
      station: member.station,
      shift: member.shift,
      permissions: member.permissions
    });
    setShowAddModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this team member?')) {
      setTeamMembers(members => members.filter(m => m.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingMember) {
      setTeamMembers(members =>
        members.map(member =>
          member.id === editingMember.id
            ? { ...member, ...formData }
            : member
        )
      );
    } else {
      const newMember = {
        id: Math.max(...teamMembers.map(m => m.id)) + 1,
        ...formData,
        status: 'active',
        joinedDate: new Date().toISOString().split('T')[0]
      };
      setTeamMembers([...teamMembers, newMember]);
    }

    resetForm();
  };

  const resetForm = () => {
    setShowAddModal(false);
    setEditingMember(null);
    setFormData({
      name: '',
      role: '',
      email: '',
      phone: '',
      station: '',
      shift: 'Morning',
      permissions: []
    });
  };

  const togglePermission = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const getShiftColor = (shift) => {
    const colors = {
      'Morning': '#10B981',
      'Evening': '#FF5722',
      'Night': '#8B5CF6',
      'Full Day': '#00ADB5'
    };
    return colors[shift] || '#64748B';
  };

  return (
    <div className="team-container">
      <div className="team-header">
        <div>
          <h1>Team Management</h1>
          <p>Manage your kitchen staff and permissions</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <FiPlus />
          <span>Add Member</span>
        </button>
      </div>

      <div className="team-controls">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search team members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="role-filters">
          {roles.map(role => (
            <button
              key={role}
              className={`filter-btn ${filterRole === role ? 'active' : ''}`}
              onClick={() => setFilterRole(role)}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="team-stats">
        <div className="stat-card">
          <span className="stat-label">Total Members</span>
          <span className="stat-value">{teamMembers.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active</span>
          <span className="stat-value">{teamMembers.filter(m => m.status === 'active').length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Morning Shift</span>
          <span className="stat-value">{teamMembers.filter(m => m.shift === 'Morning').length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Evening Shift</span>
          <span className="stat-value">{teamMembers.filter(m => m.shift === 'Evening').length}</span>
        </div>
      </div>

      <div className="team-grid">
        {filteredMembers.map(member => (
          <div key={member.id} className="member-card">
            <div className="member-header">
              <div className="member-avatar">
                <FiUser />
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <span className="member-role">{member.role}</span>
              </div>
              <div 
                className="shift-badge"
                style={{ 
                  background: `${getShiftColor(member.shift)}20`,
                  color: getShiftColor(member.shift)
                }}
              >
                {member.shift}
              </div>
            </div>

            <div className="member-details">
              <div className="detail-row">
                <FiMail />
                <span>{member.email}</span>
              </div>
              <div className="detail-row">
                <FiPhone />
                <span>{member.phone}</span>
              </div>
              <div className="detail-row">
                <FiClock />
                <span>{member.station}</span>
              </div>
            </div>

            <div className="permissions-section">
              <span className="permissions-label">Permissions:</span>
              <div className="permissions-tags">
                {member.permissions.map(perm => (
                  <span key={perm} className="permission-tag">
                    {perm}
                  </span>
                ))}
              </div>
            </div>

            <div className="member-actions">
              <button className="action-btn edit" onClick={() => handleEdit(member)}>
                <FiEdit2 />
                Edit
              </button>
              <button className="action-btn delete" onClick={() => handleDelete(member.id)}>
                <FiTrash2 />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="empty-state">
          <FiUser />
          <h3>No team members found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingMember ? 'Edit Team Member' : 'Add Team Member'}</h2>
              <button className="close-btn" onClick={resetForm}>
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label>Role *</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    required
                  >
                    <option value="">Select Role</option>
                    {roles.filter(r => r !== 'All').map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="form-group">
                  <label>Station *</label>
                  <select
                    value={formData.station}
                    onChange={(e) => setFormData({ ...formData, station: e.target.value })}
                    required
                  >
                    <option value="">Select Station</option>
                    {stations.map(station => (
                      <option key={station} value={station}>{station}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Shift *</label>
                  <select
                    value={formData.shift}
                    onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
                    required
                  >
                    {shifts.map(shift => (
                      <option key={shift} value={shift}>{shift}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Permissions</label>
                <div className="permissions-grid">
                  {permissionOptions.map(perm => (
                    <label key={perm.id} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.permissions.includes(perm.id)}
                        onChange={() => togglePermission(perm.id)}
                      />
                      <span>{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingMember ? 'Update Member' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
