import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  GitPullRequest, 
  CreditCard, 
  FileText, 
  /* SUBX COMMENTED MODULES: User Management
  Users,
  */
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const adminNavItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Requests', path: '/requests', icon: GitPullRequest },
  { name: 'Subscriptions', path: '/subscriptions', icon: CreditCard },
  { name: 'Invoices', path: '/invoices', icon: FileText },
  /* SUBX COMMENTED MODULES: User Management
  { name: 'User Management', path: '/users', icon: Users },
  */
];

const buMemberNavItems = [
  { name: 'Dashboard', path: '/bu/dashboard', icon: LayoutDashboard },
  { name: 'My Requests', path: '/bu/requests', icon: GitPullRequest },
  { name: 'Subscriptions', path: '/subscriptions', icon: CreditCard },
  { name: 'Invoices', path: '/invoices', icon: FileText },
];

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navItems = user?.role === 'BU Member' ? buMemberNavItems : adminNavItems;

  return (
    <div className="sidebar">
      <div className="brand">
        <h2>Sub<span className="logo-accent">X</span></h2>
      </div>
      
      <nav className="nav-menu">
        <ul>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) => `nav-item flex items-center gap-4 ${isActive ? 'active' : ''}`}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="user-profile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="flex items-center gap-4">
          <div className="avatar">
            <img src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=E94C17&color=fff`} alt="User" />
          </div>
          <div className="user-info">
            <p className="user-name">{user?.name || 'User'}</p>
            <p className="user-role">{user?.role || 'Guest'}</p>
          </div>
        </div>
        <button 
          onClick={logout} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: '0.25rem' }}
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </div>
  );
};
