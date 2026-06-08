import React from 'react';
import { X, FileText, CreditCard } from 'lucide-react';
import type { Subscription } from '../data/mockSubscriptions';
import { mockInvoices } from '../data/mockInvoices';
import type { Invoice, InvoiceStatus } from '../data/mockInvoices';
import './InvoiceDetailsModal.css';

interface InvoiceDetailsModalProps {
  subscription: Subscription;
  onClose: () => void;
}

const invoiceStatusPillClass = (status: InvoiceStatus): string => {
  switch (status) {
    case 'Validated': return 'status-pill validated';
    case 'Uploaded': return 'status-pill uploaded';
    case 'Pending': return 'status-pill pending';
    case 'Invoice Pending': return 'status-pill invoice-pending';
    default: return 'status-pill';
  }
};

const subscriptionStatusPillClass = (status: Subscription['status']): string => {
  return `status-pill ${status.toLowerCase().replace(' ', '-')}`;
};

const formatDate = (dateStr: string): string => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const InvoiceDetailsModal: React.FC<InvoiceDetailsModalProps> = ({
  subscription,
  onClose
}) => {
  // Filter invoices: primary match by subscriptionId, fallback by toolName
  let invoices: Invoice[] = mockInvoices.filter(
    inv => inv.subscriptionId === subscription.id
  );

  if (invoices.length === 0) {
    invoices = mockInvoices.filter(
      inv => inv.toolName === subscription.toolName
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="invoice-details-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="idm-header">
          <div className="idm-header-left">
            <div className="idm-title-row">
              <CreditCard size={20} style={{ color: '#E94C17' }} />
              <div>
                <h2>{subscription.toolName}</h2>
                <span className="idm-sub-id">{subscription.id}</span>
              </div>
            </div>
            <span className={subscriptionStatusPillClass(subscription.status)}>
              {subscription.status}
            </span>
          </div>
          <button className="idm-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Subscription Summary */}
        <div className="idm-body">
          <div className="idm-summary-grid">
            <div className="idm-summary-item">
              <span className="idm-label">Owner</span>
              <span className="idm-value">{subscription.owner}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Team</span>
              <span className="idm-value">{subscription.team}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Billing Frequency</span>
              <span className="idm-value">{subscription.billingFrequency}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Cost / Year</span>
              <span className="idm-value idm-cost">${subscription.cost.toLocaleString()}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Start Date</span>
              <span className="idm-value">{formatDate(subscription.startDate)}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">End Date</span>
              <span className="idm-value">{formatDate(subscription.endDate)}</span>
            </div>
          </div>

          {/* Invoice Table */}
          <div className="idm-table-section">
            <h3 className="idm-section-title">
              <FileText size={16} style={{ color: '#E94C17' }} />
              Invoices ({invoices.length})
            </h3>

            {invoices.length > 0 ? (
              <div className="idm-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Invoice ID</th>
                      <th>Billing Month</th>
                      <th>Amount (USD)</th>
                      <th>Status</th>
                      <th>Upload Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((inv: Invoice) => (
                      <tr key={inv.id}>
                        <td className="cell-id">{inv.id}</td>
                        <td>{inv.billingMonth}</td>
                        <td className="cell-cost">${inv.amount.toLocaleString()}</td>
                        <td>
                          <span className={invoiceStatusPillClass(inv.status)}>
                            {inv.status}
                          </span>
                        </td>
                        <td>{inv.uploadedDate ? formatDate(inv.uploadedDate) : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="idm-empty-state">
                <FileText size={40} style={{ color: '#D1D5DB' }} />
                <p>No invoices have been uploaded for this subscription yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
