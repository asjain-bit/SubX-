import React from 'react';
import { X, ShieldAlert, CreditCard } from 'lucide-react';
import type { Renewal } from '../data/mockSubscriptions';
import { useAuth } from '../context/AuthContext';
import './RenewalDetailModal.css';

interface RenewalDetailModalProps {
  renewal: Renewal;
  onClose: () => void;
  onTerminate: (id: string) => void;
}

export const RenewalDetailModal: React.FC<RenewalDetailModalProps> = ({
  renewal,
  onClose,
  onTerminate
}) => {
  const { user } = useAuth();

  const isExpired = renewal.status === 'Expired';

  return (
    <div className="renewal-modal-overlay" onClick={onClose}>
      <div className="renewal-modal-container" onClick={e => e.stopPropagation()}>
        <div className="renewal-modal-header">
          <div>
            <h2>Renewal Detail</h2>
            <span className="renewal-modal-id">{renewal.id}</span>
          </div>
          <button className="renewal-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="renewal-modal-body">
          <div className="renewal-detail-card">
            <h3>Subscription Overview</h3>
            <div className="renewal-vertical-list">
              <div className="renewal-item">
                <span className="renewal-label">Tool Name</span>
                <span className="renewal-value">{renewal.toolName}</span>
              </div>
              <div className="renewal-item">
                <span className="renewal-label">Owner Name</span>
                <span className="renewal-value">{renewal.owner}</span>
              </div>
              <div className="renewal-item">
                <span className="renewal-label">Team / Department</span>
                <span className="renewal-value">{renewal.team}</span>
              </div>
              <div className="renewal-item">
                <span className="renewal-label">End Date</span>
                <span className="renewal-value">{renewal.endDate}</span>
              </div>
              <div className="renewal-item">
                <span className="renewal-label">Cost</span>
                <span className="renewal-value cost-val">${renewal.cost.toLocaleString()}</span>
              </div>
              <div className="renewal-item">
                <span className="renewal-label">Billing Frequency</span>
                <span className="renewal-value">{renewal.billingFrequency}</span>
              </div>
              <div className="renewal-item">
                <span className="renewal-label">Status</span>
                <span className={`status-pill ${renewal.status.toLowerCase().replace(' ', '-')}`}>
                  {renewal.daysLeft === -999 ? 'Terminated' : renewal.status}
                </span>
              </div>
            </div>
          </div>

          {/* Expired Action Card for Subscription Manager */}
          {isExpired && user?.role === 'Subscription Manager' && renewal.daysLeft !== -999 && (
            <div className="renewal-action-card animate-fade-in">
              <div className="renewal-action-header">
                <ShieldAlert size={20} style={{ color: '#E94C17' }} />
                <h4>Awaiting Credentials & Card Removal</h4>
              </div>
              <p>
                This subscription has expired. Please log into the user's account, remove the Pemo credit card, delete credential access, and terminate the subscription.
              </p>
              <button className="bu-btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} onClick={() => onTerminate(renewal.id)}>
                <CreditCard size={16} /> Mark as Terminated (Card Removed)
              </button>
            </div>
          )}
        </div>


      </div>
    </div>
  );
};
