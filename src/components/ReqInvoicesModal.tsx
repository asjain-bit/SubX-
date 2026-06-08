import React, { useState } from 'react';
import { X, FileText, GitPullRequest, Eye } from 'lucide-react';
import { mockInvoices } from '../data/mockInvoices';
import type { Invoice, InvoiceStatus } from '../data/mockInvoices';
import './InvoiceDetailsModal.css';

interface ReqInvoicesModalProps {
  reqId: string;
  toolName: string;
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

const formatDate = (dateStr: string): string => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const ReqInvoicesModal: React.FC<ReqInvoicesModalProps> = ({
  reqId,
  toolName,
  onClose
}) => {
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null);

  // Get all invoices mapped to this Req. ID
  const invoices: Invoice[] = mockInvoices.filter(inv => inv.reqId === reqId);

  // Summary stats
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const validatedCount = invoices.filter(inv => inv.status === 'Validated').length;
  const pendingCount = invoices.filter(inv => inv.status === 'Pending' || inv.status === 'Invoice Pending').length;
  const uploadedCount = invoices.filter(inv => inv.status === 'Uploaded').length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="invoice-details-modal req-invoices-wide" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="idm-header">
          <div className="idm-header-left">
            <div className="idm-title-row">
              <GitPullRequest size={20} style={{ color: '#E94C17' }} />
              <div>
                <h2>{toolName}</h2>
                <span className="idm-sub-id">{reqId}</span>
              </div>
            </div>
          </div>
          <button className="idm-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="idm-body">
          {/* Summary Stats */}
          <div className="idm-summary-grid">
            <div className="idm-summary-item">
              <span className="idm-label">Request ID</span>
              <span className="idm-value" style={{ fontWeight: 600 }}>{reqId}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Tool Name</span>
              <span className="idm-value">{toolName}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Total Invoiced</span>
              <span className="idm-value idm-cost">${totalAmount.toLocaleString()}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Validated</span>
              <span className="idm-value">{validatedCount}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Uploaded</span>
              <span className="idm-value">{uploadedCount}</span>
            </div>
            <div className="idm-summary-item">
              <span className="idm-label">Pending</span>
              <span className="idm-value">{pendingCount}</span>
            </div>
          </div>

          {/* Invoice Table */}
          <div className="idm-table-section">
            <h3 className="idm-section-title">
              <FileText size={16} style={{ color: '#E94C17' }} />
              All Invoices ({invoices.length})
            </h3>

            {invoices.length > 0 ? (
              <div className="idm-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Invoice ID</th>
                      <th>Billing Month</th>
                      <th>Duration</th>
                      <th>Amount (USD)</th>
                      <th>Status</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Upload Date</th>
                      <th className="text-right">Preview</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((inv: Invoice) => (
                      <tr key={inv.id} onClick={() => setPreviewInvoice(inv)} style={{ cursor: 'pointer' }} title="Click to preview invoice">
                        <td className="cell-id">{inv.id}</td>
                        <td>{inv.billingMonth}</td>
                        <td>{inv.duration}</td>
                        <td className="cell-cost">${inv.amount.toLocaleString()}</td>
                        <td>
                          <span className={invoiceStatusPillClass(inv.status)}>
                            {inv.status}
                          </span>
                        </td>
                        <td>{formatDate(inv.startDate)}</td>
                        <td>{formatDate(inv.endDate)}</td>
                        <td>{inv.uploadedDate ? formatDate(inv.uploadedDate) : '—'}</td>
                        <td className="text-right">
                          <button
                            className="icon-btn-ghost"
                            onClick={(e) => { e.stopPropagation(); setPreviewInvoice(inv); }}
                            title="Preview Invoice"
                            style={{ color: '#6B7280' }}
                          >
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="idm-empty-state">
                <FileText size={40} style={{ color: '#D1D5DB' }} />
                <p>No invoices have been uploaded for this request yet.</p>
              </div>
            )}
          </div>

          {/* Invoice Preview Panel */}
          {previewInvoice && (
            <div className="req-invoice-preview-panel">
              <div className="req-preview-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={18} style={{ color: '#E94C17' }} />
                  <h4 style={{ margin: 0 }}>Invoice Preview — {previewInvoice.id}</h4>
                </div>
                <button className="idm-close-btn" onClick={() => setPreviewInvoice(null)}>
                  <X size={16} />
                </button>
              </div>
              <div className="req-preview-body">
                <div className="invoice-preview-placeholder">
                  <FileText size={48} style={{ color: '#D1D5DB' }} />
                  <p style={{ fontWeight: 600, color: '#374151' }}>{previewInvoice.id}</p>
                  <span style={{ color: '#9CA3AF', fontSize: '0.8125rem' }}>{previewInvoice.toolName}</span>
                  <div className="req-preview-meta">
                    <div><label>Amount</label><strong>${previewInvoice.amount.toLocaleString()}</strong></div>
                    <div><label>Billing Month</label><strong>{previewInvoice.billingMonth}</strong></div>
                    <div><label>Duration</label><strong>{previewInvoice.duration}</strong></div>
                    <div><label>Status</label><span className={invoiceStatusPillClass(previewInvoice.status)}>{previewInvoice.status}</span></div>
                    <div><label>Start Date</label><strong>{formatDate(previewInvoice.startDate)}</strong></div>
                    <div><label>End Date</label><strong>{formatDate(previewInvoice.endDate)}</strong></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
