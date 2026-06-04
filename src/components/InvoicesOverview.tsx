import React, { useState } from 'react';
import { FileText, X, ExternalLink } from 'lucide-react';
import './InvoicesOverview.css';

interface Invoice {
  id: string;
  toolName: string;
  amount: number;
  date: string;
  uploadedBy: string;
  status: 'Uploaded' | 'Pending';
}

const mockInvoices: Invoice[] = [
  { id: 'INV-001', toolName: 'Figma', amount: 360, date: '2024-04-15', uploadedBy: 'Sarah Al-Maktoum', status: 'Uploaded' },
  { id: 'INV-002', toolName: 'Slack', amount: 2250, date: '2024-04-10', uploadedBy: 'Mark T.', status: 'Uploaded' },
  { id: 'INV-003', toolName: 'Zoom', amount: 150, date: '2024-04-01', uploadedBy: '—', status: 'Pending' },
];

export const InvoicesOverview: React.FC = () => {
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null);

  return (
    <>
      <div className="card invoices-container">
        <div className="invoice-list">
          {mockInvoices.map((inv) => (
            <div key={inv.id} className="invoice-item">
              <div className="invoice-preview-box">
                <FileText size={20} className="pdf-icon" />
              </div>
              <div className="invoice-details">
                <h4 className="invoice-tool">{inv.toolName}</h4>
                <p className="invoice-meta">
                  {inv.status === 'Uploaded'
                    ? `Uploaded by ${inv.uploadedBy}`
                    : 'Invoice not yet uploaded'}
                </p>
              </div>
              <div className="invoice-right">
                <span className="invoice-amount">${inv.amount}</span>
                {inv.status === 'Uploaded' ? (
                  <button
                    className="view-invoice-btn"
                    onClick={() => setPreviewInvoice(inv)}
                  >
                    <ExternalLink size={12} /> View
                  </button>
                ) : (
                  <span className="invoice-status pending">Pending</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invoice Preview Modal */}
      {previewInvoice && (
        <div
          className="modal-overlay"
          onClick={() => setPreviewInvoice(null)}
          style={{ zIndex: 1100 }}
        >
          <div className="invoice-overview-preview-modal" onClick={e => e.stopPropagation()}>
            <div className="invoice-overview-preview-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FileText size={20} style={{ color: '#E94C17' }} />
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#111827' }}>{previewInvoice.id}</h3>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: '#6B7280' }}>{previewInvoice.toolName}</p>
                </div>
              </div>
              <button onClick={() => setPreviewInvoice(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: '4px', display: 'flex' }}>
                <X size={20} />
              </button>
            </div>
            <div className="invoice-overview-preview-body">
              <div className="invoice-preview-placeholder-mini">
                <FileText size={48} style={{ color: '#D1D5DB' }} />
                <p style={{ margin: '0.5rem 0 0.25rem', fontWeight: 600, color: '#374151' }}>Invoice Preview</p>
                <span style={{ fontSize: '0.8125rem', color: '#9CA3AF' }}>{previewInvoice.id}</span>
              </div>
              <div className="invoice-detail-rows">
                <div className="invoice-detail-row"><span>Tool</span><strong>{previewInvoice.toolName}</strong></div>
                <div className="invoice-detail-row"><span>Amount</span><strong>${previewInvoice.amount.toLocaleString()}</strong></div>
                <div className="invoice-detail-row"><span>Date</span><strong>{previewInvoice.date}</strong></div>
                <div className="invoice-detail-row"><span>Uploaded By</span><strong>{previewInvoice.uploadedBy}</strong></div>
              </div>
            </div>
            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #F3F4F6', display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn-secondary btn-compact" onClick={() => setPreviewInvoice(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
