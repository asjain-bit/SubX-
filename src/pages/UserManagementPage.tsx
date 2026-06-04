import React, { useState, useMemo } from 'react';
import { Search, Plus, X, Mail, Shield, User } from 'lucide-react';
import './UserManagementPage.css';

interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: 'BU Lead' | 'Subscription Manager' | 'Finance Manager';
  addedBy: string;
  addedOn: string;
}

const mockUsers: ManagedUser[] = [
  { id: '1', name: 'Sarah Al-Maktoum', email: 'sarah@company.com', role: 'BU Lead', addedBy: 'System Admin', addedOn: '2024-01-15' },
  { id: '2', name: 'Khalid Rashid', email: 'khalid@company.com', role: 'Subscription Manager', addedBy: 'System Admin', addedOn: '2024-02-10' },
  { id: '3', name: 'Amira Fakhoury', email: 'amira@company.com', role: 'Finance Manager', addedBy: 'System Admin', addedOn: '2024-02-12' },
  { id: '4', name: 'Ravi Krishnan', email: 'ravi@company.com', role: 'BU Lead', addedBy: 'Sarah Al-Maktoum', addedOn: '2024-03-01' },
];

export const UserManagementPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    return mockUsers.filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            u.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = roleFilter === 'All' || u.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [searchQuery, roleFilter]);

  return (
    <div className="dashboard-content compact-layout">
      <div className="section-header-row">
        <h3>User Management</h3>
        <div className="header-actions-right">
          <div className="search-input-wrapper" style={{ width: '280px' }}>
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select 
            className="filter-select-compact"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="BU Lead">BU Lead</option>
            <option value="Subscription Manager">Subscription Manager</option>
            <option value="Finance Manager">Finance Manager</option>
          </select>
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} /> Add User
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email ID</th>
              <th>Role</th>
              <th>Added By</th>
              <th>Added On</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td className="cell-user-name">
                  <div className="user-info-cell">
                    <div className="user-avatar-mini">{user.name.charAt(0)}</div>
                    {user.name}
                  </div>
                </td>
                <td className="cell-email">{user.email}</td>
                <td>
                  <span className={`status-pill ${user.role.toLowerCase().replace(' ', '-')}`}>
                    {user.role}
                  </span>
                </td>
                <td className="cell-added-by">{user.addedBy}</td>
                <td className="cell-added-on">{user.addedOn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '550px' }}>
            <div className="modal-header">
              <h3>Add New User</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form className="modal-form" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div className="form-group">
                <label>User Name</label>
                <div className="input-with-icon">
                  <User size={16} />
                  <input type="text" placeholder="Full Name" required />
                </div>
              </div>
              <div className="form-group">
                <label>Email ID</label>
                <div className="input-with-icon">
                  <Mail size={16} />
                  <input type="email" placeholder="email@company.com" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Role</label>
                  <div className="input-with-icon">
                    <Shield size={16} />
                    <select required>
                      <option value="">Select Role</option>
                      <option value="BU Lead">BU Lead</option>
                      <option value="Subscription Manager">Subscription Manager</option>
                      <option value="Finance Manager">Finance Manager</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input type="text" placeholder="e.g. Finance" required />
                </div>
              </div>
              <div className="form-group">
                <label>Reason for Adding</label>
                <textarea placeholder="Please provide a justification..." required rows={3}></textarea>
              </div>
              <div className="modal-footer" style={{ marginTop: '0.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create User</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
