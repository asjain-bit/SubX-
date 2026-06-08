import React, { useState, useMemo } from 'react';
import { Search, Filter, MoreVertical, FileText, X, Send, Eye, Download, Check, RefreshCcw, UploadCloud } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UploadInvoiceModal } from '../components/UploadInvoiceModal';
import { mockInvoices } from '../data/mockInvoices';
import type { Invoice, InvoiceStatus } from '../data/mockInvoices';
import './InvoicesPage.css';
import './BUMemberDashboard.css';



const statusPillClass = (status: InvoiceStatus) => {
  switch (status) {
    case 'Validated': return 'status-pill validated';
    case 'Uploaded': return 'status-pill uploaded';
    case 'Pending': return 'status-pill pending';
    case 'Invoice Pending': return 'status-pill invoice-pending';
    default: return 'status-pill';
  }
};

export const InvoicesPage: React.FC = () => {
  const { user } = useAuth();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState(() => {
    const persisted = localStorage.getItem('subx_user');
    if (persisted) {
      try {
        const u = JSON.parse(persisted);
        if (u.role === 'Subscription Manager') return 'Uploaded';
      } catch (e) {
        console.error(e);
      }
    }
    return 'All';
  });
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null);
  const [reshareInvoice, setReshareInvoice] = useState<Invoice | null>(null);
  const [reshareComment, setReshareComment] = useState('');
  const [reshareError, setReshareError] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filteredInvoices = useMemo(() => {
    return mockInvoices.filter(inv => {
      const matchesSearch =
        inv.toolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.reqId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const handleReshareSubmit = () => {
    if (!reshareComment.trim()) {
      setReshareError(true);
      return;
    }
    setReshareInvoice(null);
    setReshareComment('');
    setReshareError(false);
    alert('Re-share request submitted successfully.');
  };

  return (
    <div className="dashboard-content compact-layout invoices-page">
      {/* Invoice Page Title Row */}
      <div className="section-header-row" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>Invoices</h3>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1.25rem', borderRadius: '10px', fontSize: '0.875rem', fontWeight: 600 }}
          onClick={() => setShowUploadModal(true)}>
          <UploadCloud size={16} /> Upload Invoice
        </button>
      </div>

      {/* Toolbar: hide filters for BU Member */}
      {user?.role !== 'BU Member' && (
        <div className="table-toolbar-unified" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="filter-chip-group" style={{ marginBottom: 0, display: 'flex', gap: '0.5rem' }}>
              {[
                { label: 'All', value: 'All' },
                { label: 'Uploaded', value: 'Uploaded' },
                { label: 'Validated', value: 'Validated' }
              ].map(chip => (
                <button key={chip.value} className={`filter-chip ${statusFilter === chip.value ? 'active' : ''}`} onClick={() => setStatusFilter(chip.value)}>{chip.label}</button>
              ))}
            </div>
          </div>
          <div className="toolbar-right" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: 0 }}>
            <div className="search-input-wrapper" style={{ width: '280px', margin: 0 }}>
              <Search size={16} className="search-icon" />
              <input type="text" placeholder="Search by tool, invoice ID or request ID..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <button className="btn-secondary btn-compact" style={{ height: '38px', borderRadius: '12px', whiteSpace: 'nowrap' }}>
              <Filter size={14} /> Filters
            </button>
          </div>
        </div>
      )}

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Req. ID</th>
              <th>Invoice</th>
              <th>Tool Name</th>
              <th>Duration</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.map((inv: Invoice) => (
              <tr key={inv.id}>
                <td className="cell-id">{inv.reqId}</td>
                <td>
                  <button
                    className="pdf-cell-btn"
                    onClick={() => setPreviewInvoice(inv)}
                    title="Preview Invoice"
                  >
                    <FileText size={18} className="pdf-icon-table" />
                    <span className="pdf-name">{inv.id}</span>
                  </button>
                </td>
                <td className="cell-tool">{inv.toolName}</td>
                <td>{inv.duration}</td>
                <td className="cell-cost">${inv.amount.toLocaleString()}</td>
                <td>
                  <span className={statusPillClass(inv.status)}>
                    {inv.status}
                  </span>
                </td>
                <td>{inv.startDate}</td>
                <td>{inv.endDate}</td>
                <td className="text-right">
                  <div className="actions-menu-trigger">
                    <button className="icon-btn-ghost" onClick={() => setOpenMenuId(openMenuId === inv.id ? null : inv.id)}><MoreVertical size={16} /></button>
                    {openMenuId === inv.id && (
                      <div className="actions-dropdown">
                        <button onClick={() => { setPreviewInvoice(inv); setOpenMenuId(null); }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><Eye size={14} /> View Invoice</button>
                        <button onClick={() => setOpenMenuId(null)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><Download size={14} /> Download Invoice</button>
                        {user?.role === 'Subscription Manager' && (
                          <>
                            {inv.status !== 'Validated' && (
                              <button onClick={() => setOpenMenuId(null)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><Check size={14} /> Validate Invoice</button>
                            )}
                            {inv.status === 'Validated' ? (
                              <button className="text-orange" onClick={() => { setReshareInvoice(inv); setOpenMenuId(null); }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><RefreshCcw size={14} /> Revoke Validated Invoice</button>
                            ) : (
                              <button className="text-orange" onClick={() => { setReshareInvoice(inv); setOpenMenuId(null); }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><RefreshCcw size={14} /> Request Re-share</button>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invoice Preview Modal */}
      {previewInvoice && (
        <div className="modal-overlay" onClick={() => setPreviewInvoice(null)}>
          <div className="invoice-preview-modal" onClick={e => e.stopPropagation()}>
            <div className="invoice-preview-header">
              <div className="invoice-preview-title">
                <FileText size={20} className="pdf-icon-table" />
                <div>
                  <h3>{previewInvoice.id}</h3>
                  <p>{previewInvoice.toolName}</p>
                </div>
              </div>
              <button className="close-btn" onClick={() => setPreviewInvoice(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="invoice-preview-body">
              <div className="invoice-preview-placeholder">
                <FileText size={64} style={{ color: '#D1D5DB' }} />
                <p>Invoice Preview</p>
                <span>{previewInvoice.id} · {previewInvoice.toolName}</span>
                <div className="invoice-meta-grid">
                  <div><label>Amount</label><strong>${previewInvoice.amount.toLocaleString()}</strong></div>
                  <div><label>Duration</label><strong>{previewInvoice.duration}</strong></div>
                  <div><label>Start Date</label><strong>{previewInvoice.startDate}</strong></div>
                  <div><label>End Date</label><strong>{previewInvoice.endDate}</strong></div>
                  <div><label>Status</label><span className={statusPillClass(previewInvoice.status)}>{previewInvoice.status}</span></div>
                  <div><label>Req. ID</label><strong>{previewInvoice.reqId}</strong></div>
                </div>
              </div>
            </div>
            <div className="invoice-preview-footer">
              <button className="btn-secondary" onClick={() => setPreviewInvoice(null)}>Close</button>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn-secondary btn-compact" onClick={() => alert('Downloading invoice...')}>
                  Download
                </button>
                {user?.role !== 'BU Lead' && (
                  <button
                    className="btn-primary btn-compact"
                    onClick={() => { setPreviewInvoice(null); setReshareInvoice(previewInvoice); }}
                  >
                    Request Re-share
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Re-share Request Modal */}
      {reshareInvoice && (
        <div className="modal-overlay" onClick={() => { setReshareInvoice(null); setReshareComment(''); setReshareError(false); }}>
          <div className="reshare-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Request Invoice Re-share</h3>
              <button className="close-btn" onClick={() => { setReshareInvoice(null); setReshareComment(''); setReshareError(false); }}>
                <X size={20} />
              </button>
            </div>
            <div className="reshare-modal-body">
              <p className="reshare-invoice-ref">
                <FileText size={14} /> {reshareInvoice.id} · {reshareInvoice.toolName}
              </p>
              <div className="form-group">
                <label>
                  Reason for Re-share Request <span className="required-star">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Please describe why the invoice needs to be re-shared (e.g., incorrect amount, wrong billing period, missing details)..."
                  value={reshareComment}
                  onChange={(e) => { setReshareComment(e.target.value); setReshareError(false); }}
                  className={reshareError ? 'error' : ''}
                />
                {reshareError && (
                  <span className="error-msg">This field is required before submitting the request.</span>
                )}
              </div>
            </div>
            <div className="modal-footer" style={{ padding: '0 1.5rem 1.5rem' }}>
              <button
                className="btn-secondary"
                onClick={() => { setReshareInvoice(null); setReshareComment(''); setReshareError(false); }}
              >
                Cancel
              </button>
              <button className="btn-primary" onClick={handleReshareSubmit}>
                <Send size={14} /> Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Invoice Modal (shared component) */}
      {showUploadModal && <UploadInvoiceModal onClose={() => setShowUploadModal(false)} />}
    </div>
  );
};
