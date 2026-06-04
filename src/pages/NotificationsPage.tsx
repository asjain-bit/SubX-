import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Info, AlertTriangle, CheckCircle, Clock, FileText, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './NotificationsPage.css';

interface Notification {
  id: string;
  type: 'request' | 'sla' | 'approval' | 'renewal' | 'invoice';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
  path?: string;
}

const getMockNotifications = (role?: string): Notification[] => {
  const general: Notification[] = [
    {
      id: '1',
      type: 'request',
      title: 'New Subscription Request',
      message: 'Sarah Al-Maktoum has requested Figma Organization licenses for the Design team.',
      time: '10 minutes ago',
      isRead: false,
      priority: 'high',
      path: '/requests'
    },
    {
      id: '3',
      type: 'approval',
      title: 'Approval Reminder',
      message: 'You have 5 pending approvals waiting for your review in the Action Required center.',
      time: '3 hours ago',
      isRead: true,
      priority: 'medium',
      path: '/requests'
    },
    {
      id: '4',
      type: 'renewal',
      title: 'Subscription Renewal Reminder',
      message: 'AWS SageMaker Studio subscription is expiring in 7 days. Action required for renewal.',
      time: '5 hours ago',
      isRead: true,
      priority: 'medium',
      path: '/subscriptions'
    }
  ];

  if (role === 'Subscription Manager') {
    return [
      {
        id: 'sm-1',
        type: 'approval',
        title: 'BU Request Approved',
        message: 'Request approved from BU awaiting your approval.',
        time: 'Just now',
        isRead: false,
        priority: 'high',
        path: '/requests'
      },
      {
        id: 'sm-2',
        type: 'invoice',
        title: 'Money Loaded',
        message: 'Money loaded in the Pemo card awaiting your response for the subscription.',
        time: '1 hour ago',
        isRead: false,
        priority: 'high',
        path: '/invoices'
      },
      {
        id: 'sm-3',
        type: 'sla',
        title: 'Card Removal Action Needed',
        message: 'User Sarah Al-Maktoum\'s AWS SageMaker Studio subscription has expired, please remove the Pemo card and terminate the subscription.',
        time: '2 hours ago',
        isRead: false,
        priority: 'high',
        path: '/subscriptions'
      },
      ...general
    ];
  }

  if (role === 'Finance Lead') {
    return [
      {
        id: 'fin-1',
        type: 'approval',
        title: 'Subscription Manager Approved',
        message: 'Jira Premium has been approved by Dhruket Patel (SM) and is now awaiting your final Finance approval.',
        time: 'Just now',
        isRead: false,
        priority: 'high',
        path: '/requests'
      },
      {
        id: 'fin-2',
        type: 'request',
        title: 'New Request Approved by BU',
        message: 'Salesforce Enterprise approved by BU Lead and forwarded in the queue.',
        time: '2 hours ago',
        isRead: false,
        priority: 'medium',
        path: '/requests'
      },
      {
        id: 'fin-3',
        type: 'invoice',
        title: 'Invoice Uploaded',
        message: 'A new invoice INV-005 for Miro Business has been uploaded.',
        time: 'Yesterday',
        isRead: true,
        priority: 'low',
        path: '/invoices'
      }
    ];
  }

  if (role === 'BU Member') {
    return [
      {
        id: 'bu-1',
        type: 'approval',
        title: 'Request Approved by BU Lead',
        message: 'Your subscription request for Figma Professional has been approved by the BU Lead and is now pending Subscription Manager review.',
        time: 'Just now',
        isRead: false,
        priority: 'high',
        path: '/bu/dashboard'
      },
      {
        id: 'bu-2',
        type: 'renewal',
        title: 'Subscription Expiring Soon',
        message: 'Your Zoom Workplace subscription is expiring in 30 days. Raise a renewal request to avoid service interruption.',
        time: '2 hours ago',
        isRead: false,
        priority: 'high',
        path: '/subscriptions'
      },
      {
        id: 'bu-3',
        type: 'request',
        title: 'Request Pending Action',
        message: 'Your subscription request REQ-004 for Loom Enterprise is awaiting Subscription Manager approval.',
        time: '1 day ago',
        isRead: true,
        priority: 'medium',
        path: '/bu/dashboard'
      },
      {
        id: 'bu-4',
        type: 'invoice',
        title: 'Invoice Upload Reminder',
        message: 'Please upload your monthly invoice for Notion Team for the month of April 2024.',
        time: '2 days ago',
        isRead: true,
        priority: 'medium',
        path: '/invoices'
      },
      {
        id: 'bu-5',
        type: 'sla',
        title: 'Request Rejected',
        message: 'Your request REQ-003 for Miro Business was rejected. Reason: Budget cap reached for this quarter. Please resubmit in Q3.',
        time: '1 week ago',
        isRead: true,
        priority: 'low',
        path: '/bu/dashboard'
      }
    ];
  }

  // Default / BU Lead
  return [
    ...general,
    {
      id: '5',
      type: 'invoice',
      title: 'Invoice Update',
      message: 'The invoice for Slack Enterprise Grid has been updated for the month of April.',
      time: 'Yesterday',
      isRead: true,
      priority: 'low',
      path: '/invoices'
    }
  ];
};

export const NotificationsPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const displayedNotifications = useMemo(() => {
    const list = getMockNotifications(user?.role);
    if (user?.role === 'BU Lead') {
      return list.filter(n => n.type !== 'invoice');
    }
    return list;
  }, [user]);

  const [notifications, setNotifications] = useState(displayedNotifications);

  const getIcon = (type: string) => {
    switch (type) {
      case 'request': return <Info size={18} className="icon-blue" />;
      case 'sla': return <AlertTriangle size={18} className="icon-red" />;
      case 'approval': return <CheckCircle size={18} className="icon-orange" />;
      case 'renewal': return <Clock size={18} className="icon-purple" />;
      case 'invoice': return <FileText size={18} className="icon-green" />;
      default: return <Bell size={18} />;
    }
  };

  const markAllRead = () => {
    setNotifications(notifications.map((n: Notification) => ({ ...n, isRead: true })));
  };

  return (
    <div className="dashboard-content compact-layout">
      <div className="section-header-row" style={{ marginBottom: '1.5rem' }}>
        <h3>Notifications</h3>
        <button className="btn-secondary btn-compact" onClick={markAllRead}>
          Mark all as read
        </button>
      </div>

      <div className="notifications-container">
        {notifications.map((notif: any) => (
          <div 
            key={notif.id} 
            className={`notification-item ${notif.isRead ? 'read' : 'unread'} ${notif.priority}`}
            onClick={() => {
              if (notif.path) {
                navigate(notif.path);
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="notif-icon-wrapper">
              {getIcon(notif.type)}
            </div>
            <div className="notif-content">
              <div className="notif-header">
                <span className="notif-title">{notif.title}</span>
                <span className="notif-time">{notif.time}</span>
              </div>
              <p className="notif-message">{notif.message}</p>
            </div>
            <div className="notif-action">
              <ChevronRight size={18} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
