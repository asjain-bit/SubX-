import React, { useState, useMemo, useRef } from 'react';
import { Search, Filter, MoreVertical, FileText, X, Send, Eye, Download, Check, RefreshCcw, UploadCloud } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './InvoicesPage.css';
import './BUMemberDashboard.css';

type InvoiceStatus = 'Uploaded' | 'Validated' | 'Pending' | 'Invoice Pending';

interface Invoice {
  id: string;
  reqId: string;
  toolName: string;
  duration: string;
  amount: number;
  status: InvoiceStatus;
  startDate: string;
  endDate: string;
}

const mockInvoices: Invoice[] = [
  { id: 'INV-001', reqId: 'SUB-REQ-0001', toolName: 'Figma Organization', duration: '12 Months', amount: 360, status: 'Uploaded', startDate: '2024-04-21', endDate: '2025-04-20' },
  { id: 'INV-002', reqId: 'SUB-REQ-0002', toolName: 'GitHub Copilot', duration: '1 Month', amount: 975, status: 'Validated', startDate: '2024-04-01', endDate: '2024-04-30' },
  { id: 'INV-003', reqId: 'SUB-REQ-0003', toolName: 'Slack Enterprise', duration: '12 Months', amount: 1200, status: 'Pending', startDate: '2024-05-01', endDate: '2025-04-30' },
  { id: 'INV-004', reqId: 'SUB-REQ-0004', toolName: 'AWS SageMaker', duration: 'Usage Based', amount: 2250, status: 'Invoice Pending', startDate: '2024-04-01', endDate: '2024-04-30' },
  { id: 'INV-005', reqId: 'SUB-REQ-0005', toolName: 'Miro Business', duration: '12 Months', amount: 240, status: 'Uploaded', startDate: '2024-03-15', endDate: '2025-03-14' },
];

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
  const [uploadData, setUploadData] = useState({ toolName: '', billingMonth: '', amount: '' });
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadSubmitted, setUploadSubmitted] = useState(false);
  const uploadFileRef = useRef<HTMLInputElement>(null);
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
        {user?.role === 'BU Member' && (
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1.25rem', borderRadius: '10px', fontSize: '0.875rem', fontWeight: 600 }}
            onClick={() => setShowUploadModal(true)}>
            + Upload Invoice
          </button>
        )}
      </div>

      {/* Toolbar: hide filters for BU Member */}
      {user?.role !== 'BU Member' && (
        <div className="table-toolbar-unified" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div className="filter-chip-group" style={{ marginBottom: 0, display: 'flex', gap: '0.5rem' }}>
              {[
                { label: 'All', value: 'All' },
                { label: 'Uploaded', value: 'Uploaded' },
                { label: 'Validated', value: 'Validated' },
                { label: 'Pending', value: 'Pending' }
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
                  {user?.role === 'BU Member' ? (
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button className="icon-btn-ghost" onClick={() => setPreviewInvoice(inv)} title="View Invoice" style={{ color: '#6B7280' }}>
                        <Eye size={18} />
                      </button>
                      <button className="icon-btn-ghost" onClick={() => alert('Downloading invoice...')} title="Download Invoice" style={{ color: '#6B7280' }}>
                        <Download size={18} />
                      </button>
                    </div>
                  ) : user?.role === 'BU Lead' || user?.role === 'Finance Lead' ? (
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button className="icon-btn-ghost" onClick={() => setPreviewInvoice(inv)} title="View Invoice" style={{ color: '#6B7280' }}><Eye size={18} /></button>
                      <button className="icon-btn-ghost" onClick={() => alert('Downloading invoice...')} title="Download Invoice" style={{ color: '#6B7280' }}><Download size={18} /></button>
                    </div>
                  ) : (
                    <div className="actions-menu-trigger">
                      <button className="icon-btn-ghost" onClick={() => setOpenMenuId(openMenuId === inv.id ? null : inv.id)}><MoreVertical size={16} /></button>
                      {openMenuId === inv.id && (
                        <div className="actions-dropdown">
                          <button onClick={() => { setPreviewInvoice(inv); setOpenMenuId(null); }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><Eye size={14} /> View Invoice</button>
                          <button onClick={() => setOpenMenuId(null)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><Download size={14} /> Download Invoice</button>
                          {user?.role === 'Subscription Manager' && (
                            <>
                              <button onClick={() => setOpenMenuId(null)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><Check size={14} /> Approve Invoice</button>
                              <button className="text-orange" onClick={() => { setReshareInvoice(inv); setOpenMenuId(null); }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}><RefreshCcw size={14} /> Request Re-share</button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )}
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

      {/* Upload Invoice Modal (BU Member) */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => { setShowUploadModal(false); setUploadSubmitted(false); setUploadData({ toolName: '', billingMonth: '', amount: '' }); setUploadFile(null); }}>
          <div className="bu-fullform-modal" onClick={e => e.stopPropagation()}>
            <div className="bu-modal-header">
              <div>
                <h3>Upload Monthly Invoice</h3>
                <span className="bu-modal-id">Once your subscription is active, upload the corresponding invoice every month</span>
              </div>
              <button className="close-btn" onClick={() => { setShowUploadModal(false); setUploadSubmitted(false); }}><X size={20} /></button>
            </div>
            <div className="bu-fullform-body">
              {uploadSubmitted ? (
                <div className="bu-form-success">
                  <div className="success-icon">✓</div>
                  <h3>Invoice Uploaded Successfully!</h3>
                  <p>Your invoice for <strong>{uploadData.toolName}</strong> has been uploaded and is pending validation.</p>
                  <button className="btn-primary" onClick={() => { setShowUploadModal(false); setUploadSubmitted(false); setUploadData({ toolName: '', billingMonth: '', amount: '' }); setUploadFile(null); }}>Done</button>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); if (!uploadFile) { alert('Please upload an invoice file.'); return; } setUploadSubmitted(true); }} className="subscription-request-form">
                  <div className="form-section-card">
                    <h3>Invoice Details</h3>
                    <div className="form-group-rf">
                      <label>Subscription Tool Name <span className="required">*</span></label>
                      <input type="text" required placeholder="e.g. GitHub Copilot, Figma" value={uploadData.toolName} onChange={e => setUploadData(p => ({ ...p, toolName: e.target.value }))} />
                    </div>
                    <div className="form-row-rf">
                      <div className="form-group-rf">
                        <label>Billing Month <span className="required">*</span></label>
                        <select required value={uploadData.billingMonth} onChange={e => setUploadData(p => ({ ...p, billingMonth: e.target.value }))}>
                          <option value="" disabled>Select billing month</option>
                          {['January','February','March','April','May','June','July','August','September','October','November','December'].map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                      </div>
                      <div className="form-group-rf">
                        <label>Invoice Amount (USD) <span className="required">*</span></label>
                        <input type="number" required min="0" step="0.01" placeholder="0.00" value={uploadData.amount} onChange={e => setUploadData(p => ({ ...p, amount: e.target.value }))} />
                      </div>
                    </div>
                    <div className="form-group-rf" style={{ marginTop: '0.5rem' }}>
                      <label>Upload Invoice File <span className="required">*</span></label>
                      <p className="field-desc">Accepted formats: PDF, PNG, JPG (max 10MB)</p>
                      {!uploadFile ? (
                        <div className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
                          onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                          onDragLeave={e => { e.preventDefault(); setIsDragging(false); }}
                          onDrop={e => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files?.[0]) setUploadFile(e.dataTransfer.files[0]); }}
                          onClick={() => uploadFileRef.current?.click()}>
                          <UploadCloud size={32} className="upload-icon" />
                          <p><strong>Click to upload</strong> or drag and drop</p>
                          <span>PDF, PNG, JPG (max 10MB)</span>
                          <input type="file" ref={uploadFileRef} onChange={e => { if (e.target.files?.[0]) setUploadFile(e.target.files[0]); }} accept=".pdf,.png,.jpg,.jpeg" hidden />
                        </div>
                      ) : (
                        <div className="selected-file-card">
                          <div className="file-info">
                            <FileText size={24} className="file-type-icon" />
                            <div>
                              <p className="file-name">{uploadFile.name}</p>
                              <span className="file-size">{(uploadFile.size / 1024 / 1024).toFixed(2)} MB</span>
                            </div>
                          </div>
                          <button type="button" className="remove-file-btn" onClick={() => setUploadFile(null)} title="Remove file"><X size={18} /></button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="bu-form-footer" style={{ padding: '1rem 0 0' }}>
                    <button type="button" className="btn-secondary" onClick={() => setShowUploadModal(false)}>Cancel</button>
                    <button type="submit" className="btn-primary">Submit Invoice</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
