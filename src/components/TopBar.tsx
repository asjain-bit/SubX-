import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import './TopBar.css';

interface TopBarProps {
  title: string;
}

export const TopBar: React.FC<TopBarProps> = ({ title }) => {
  const navigate = useNavigate();

  return (
    <header className="topbar flex items-center justify-between">
      <div className="page-title">
        <h1>{title}</h1>
      </div>
      
      <div className="topbar-actions flex items-center gap-6">
        <button 
          className="notification-btn relative" 
          onClick={() => navigate('/notifications')}
        >
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>
      </div>
    </header>
  );
};
