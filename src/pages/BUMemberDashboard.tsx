import React, { useMemo, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { KPICards } from '../components/KPICards';
import type { KPIItem } from '../components/KPICards';
import { SpendTrend } from '../components/SpendTrend';
import { Clock, X, UploadCloud, FileText, ArrowRight, AlertCircle, DollarSign } from 'lucide-react';
import { mockSubscriptions } from '../data/mockSubscriptions';
import './BUMemberDashboard.css';

// ─── Types & Mock Data ───────────────────────────────────────────────────────
export interface BURequest {
  id: string; toolName: string; submittedDate: string;
  status: 'Pending BU Lead' | 'Pending SM' | 'Pending Finance' | 'Approved' | 'Rejected' | 'Active';
  cost: number; rejectionReason?: string; category: string; justification: string;
  billingCycle: 'Monthly' | 'Yearly'; licences: number; department: string; urgency: 'Low' | 'Medium' | 'High';
}

export const mockBURequests: BURequest[] = [
  { id: 'REQ-001', toolName: 'Notion Team', submittedDate: '2024-03-01', status: 'Approved', cost: 1440, category: 'Productivity', justification: 'Team knowledge base', billingCycle: 'Monthly', licences: 10, department: 'Product Management', urgency: 'Medium' },
  { id: 'REQ-002', toolName: 'Figma Professional', submittedDate: '2024-04-10', status: 'Pending BU Lead', cost: 1200, category: 'Design', justification: 'UI/UX design work', billingCycle: 'Yearly', licences: 5, department: 'Product Management', urgency: 'High' },
  { id: 'REQ-003', toolName: 'Miro Business', submittedDate: '2024-02-20', status: 'Rejected', cost: 840, category: 'Collaboration', justification: 'Whiteboarding sessions', billingCycle: 'Yearly', licences: 8, department: 'Product Management', urgency: 'Low', rejectionReason: 'Budget cap reached for this quarter. Please resubmit in Q3.' },
  { id: 'REQ-004', toolName: 'Loom Enterprise', submittedDate: '2024-05-05', status: 'Pending SM', cost: 600, category: 'Communication', justification: 'Async video updates', billingCycle: 'Monthly', licences: 3, department: 'Product Management', urgency: 'Medium' },
];

// ─── Departments for Request Form ────────────────────────────────────────────
const DEPARTMENTS = [
  'AI Project Management – Deyab (Interim)', 'Data Engineering – Gurkan',
  'Data Insights Management – Shubham', 'Data Functional and Data Quality – Varun',
  'AI Tech & Delivery – Sangam', 'Low Code & Copilot Solutions – Sujith',
  'SharePoint Solutions – Rishi', 'Product Management – Kritika Rani',
  'Quality Assurance – Gaurav', 'Experience Design – Dhruket',
  'Strategy & Transformation – Shantanu Gawande', 'Presales – Mukund/Daniel', 'DDAIS Level – Lakshit',
];
const PURPOSES = ['Coding & Development', 'UI/UX & Design Work', 'Research & Documentation', 'Testing & QA', 'Data Analysis & Reporting', 'HR & Recruitment Operations', 'Finance & Administrative Operations', 'Project Management & Collaboration', 'Other'];
const DURATIONS = Array.from({ length: 12 }, (_, i) => `${i + 1} Month${i === 0 ? '' : 's'}`);
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

// ─── New Request Modal (embedded form) ──────────────────────────────────────
export const NewRequestModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    ownerEmail: user?.email || '',
    ownerName: user?.name || 'Priya Sharma',
    department: '', toolName: '',
    type: 'Non-AI Tool Subscription', usageType: 'Project (Project Code)',
    projectCode: '', purpose: '', duration: '', costUsd: '', costAed: '', expectedRoi: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bu-fullform-modal" onClick={e => e.stopPropagation()}>
        <div className="bu-modal-header">
          <div>
            <h3>Subscription Request Form</h3>
            <span className="bu-modal-id">Fill in all required fields to submit a new request</span>
          </div>
          <button className="close-btn" style={{ background: 'none', border: 'none' }} onClick={onClose}><X size={20} /></button>
        </div>
        <div className="bu-fullform-body">
          {submitted ? (
            <div className="bu-form-success">
              <div className="success-icon">✓</div>
              <h3>Request Submitted Successfully!</h3>
              <p>Your subscription request for <strong>{formData.toolName}</strong> has been sent for approval.</p>
              <button className="btn-primary" onClick={onClose}>Done</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="subscription-request-form">
              <div className="form-section-card">
                <h3>SECTION 1: Requester Details</h3>
                <div className="form-group-rf">
                  <label>1. Subscription Owner Name <span className="required">*</span></label>
                  <p className="field-desc">Name of the person the subscription will be created for</p>
                  <input type="text" name="ownerName" required placeholder="Full name" value={formData.ownerName} onChange={handleChange} />
                </div>
                <div className="form-group-rf">
                  <label>2. Subscription Owner Email ID <span className="required">*</span></label>
                  <p className="field-desc">Email ID on which the subscription will be created</p>
                  <input type="email" name="ownerEmail" required placeholder="user@company.com" value={formData.ownerEmail} onChange={handleChange} />
                </div>
                <div className="form-group-rf">
                  <label>3. Team / Department <span className="required">*</span></label>
                  <select name="department" required value={formData.department} onChange={handleChange}>
                    <option value="" disabled>Select your department</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-section-card">
                <h3>SECTION 2: Subscription Details</h3>
                <div className="form-group-rf">
                  <label>4. Subscription Tool Name <span className="required">*</span></label>
                  <input type="text" name="toolName" required placeholder="e.g. GitHub Copilot, Figma" value={formData.toolName} onChange={handleChange} />
                </div>
                <div className="form-group-rf">
                  <label>5. Type of Subscription <span className="required">*</span></label>
                  <div className="radio-group">
                    <label className="radio-label"><input type="radio" name="type" value="AI Tool Subscription" checked={formData.type === 'AI Tool Subscription'} onChange={handleChange} /> AI Tool Subscription</label>
                    <label className="radio-label"><input type="radio" name="type" value="Non-AI Tool Subscription" checked={formData.type === 'Non-AI Tool Subscription'} onChange={handleChange} /> Non-AI Tool Subscription</label>
                  </div>
                </div>
                <div className="form-group-rf">
                  <label>6. Subscription Usage Type <span className="required">*</span></label>
                  <div className="radio-group">
                    <label className="radio-label"><input type="radio" name="usageType" value="Project (Project Code)" checked={formData.usageType === 'Project (Project Code)'} onChange={handleChange} /> Project (Project Code)</label>
                    <label className="radio-label"><input type="radio" name="usageType" value="For Internal Practice Work – Shared with team" checked={formData.usageType === 'For Internal Practice Work – Shared with team'} onChange={handleChange} /> For Internal Practice Work – Shared with team</label>
                    <label className="radio-label"><input type="radio" name="usageType" value="Individual Use" checked={formData.usageType === 'Individual Use'} onChange={handleChange} /> Individual Use</label>
                  </div>
                </div>
                {formData.usageType === 'Project (Project Code)' && (
                  <div className="form-group-rf form-group-indented">
                    <label>7. Project Code <span className="required">*</span></label>
                    <input type="text" name="projectCode" required placeholder="e.g. PRJ-2024-X" value={formData.projectCode} onChange={handleChange} />
                  </div>
                )}
                <div className="form-group-rf">
                  <label>8. Purpose of Subscription <span className="required">*</span></label>
                  <select name="purpose" required value={formData.purpose} onChange={handleChange}>
                    <option value="" disabled>Select purpose</option>
                    {PURPOSES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="form-group-rf">
                  <label>9. Subscription Duration <span className="required">*</span></label>
                  <select name="duration" required value={formData.duration} onChange={handleChange}>
                    <option value="" disabled>Select duration</option>
                    {DURATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-row-rf">
                  <div className="form-group-rf">
                    <label>10. Cost per License (USD) <span className="required">*</span></label>
                    <input type="number" name="costUsd" required min="0" step="0.01" placeholder="0.00" value={formData.costUsd} onChange={handleChange} />
                  </div>
                  <div className="form-group-rf">
                    <label>11. Cost per License (AED) <span className="required">*</span></label>
                    <input type="number" name="costAed" required min="0" step="0.01" placeholder="0.00" value={formData.costAed} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group-rf">
                  <label>12. Expected ROI <span className="required">*</span></label>
                  <p className="field-desc">Describe measurable metrics: time saved, efficiency improvement, cost reduction, etc.</p>
                  <textarea name="expectedRoi" required rows={4} placeholder="Enter expected ROI details..." value={formData.expectedRoi} onChange={handleChange} />
                </div>
              </div>
              <div className="bu-form-footer" style={{ padding: '1rem 0 0' }}>
                <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn-primary">Submit Request</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Upload Invoice Modal (embedded form) ────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const UploadInvoiceModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [formData, setFormData] = useState({ toolName: '', billingMonth: '', amount: '' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) setSelectedFile(e.target.files[0]);
  };
  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) setSelectedFile(e.dataTransfer.files[0]);
  };
  const clearFile = () => { setSelectedFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) { alert('Please upload an invoice file.'); return; }
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bu-fullform-modal" onClick={e => e.stopPropagation()}>
        <div className="bu-modal-header">
          <div>
            <h3>Upload Monthly Invoice</h3>
            <span className="bu-modal-id">Once your subscription is active, upload the corresponding invoice monthly</span>
          </div>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="bu-fullform-body">
          {submitted ? (
            <div className="bu-form-success">
              <div className="success-icon">✓</div>
              <h3>Invoice Uploaded Successfully!</h3>
              <p>Your invoice for <strong>{formData.toolName}</strong> has been uploaded and is pending validation.</p>
              <button className="btn-primary" onClick={onClose}>Done</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="subscription-request-form">
              <div className="form-section-card">
                <h3>Invoice Details</h3>
                <div className="form-group-rf">
                  <label>Subscription Tool Name <span className="required">*</span></label>
                  <input type="text" name="toolName" required placeholder="e.g. GitHub Copilot, Figma" value={formData.toolName} onChange={handleChange} />
                </div>
                <div className="form-row-rf">
                  <div className="form-group-rf">
                    <label>Billing Month <span className="required">*</span></label>
                    <select name="billingMonth" required value={formData.billingMonth} onChange={handleChange}>
                      <option value="" disabled>Select billing month</option>
                      {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="form-group-rf">
                    <label>Invoice Amount (USD) <span className="required">*</span></label>
                    <input type="number" name="amount" required min="0" step="0.01" placeholder="0.00" value={formData.amount} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group-rf" style={{ marginTop: '0.5rem' }}>
                  <label>Upload Invoice File <span className="required">*</span></label>
                  <p className="field-desc">Accepted formats: PDF, PNG, JPG (max 10MB)</p>
                  {!selectedFile ? (
                    <div className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
                      onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
                      onClick={() => fileInputRef.current?.click()}>
                      <UploadCloud size={32} className="upload-icon" />
                      <p><strong>Click to upload</strong> or drag and drop</p>
                      <span>PDF, PNG, JPG (max 10MB)</span>
                      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf,.png,.jpg,.jpeg" hidden />
                    </div>
                  ) : (
                    <div className="selected-file-card">
                      <div className="file-info">
                        <FileText size={24} className="file-type-icon" />
                        <div>
                          <p className="file-name">{selectedFile.name}</p>
                          <span className="file-size">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
                        </div>
                      </div>
                      <button type="button" className="remove-file-btn" onClick={clearFile} title="Remove file"><X size={18} /></button>
                    </div>
                  )}
                </div>
              </div>
              <div className="bu-form-footer" style={{ padding: '1rem 0 0' }}>
                <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn-primary">Submit Invoice</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Request Status Tracker Modal ────────────────────────────────────────────
const STEPS = ['BU Lead', 'Subscription Manager', 'Finance Lead', 'Activation'];
const stepStatus = (req: BURequest, stepIdx: number): 'done' | 'current' | 'pending' | 'rejected' => {
  if (req.status === 'Rejected') {
    if (stepIdx < 1) return 'done';
    if (stepIdx === 1) return 'rejected';
    return 'pending';
  }
  const map: Record<string, number> = { 'Pending BU Lead': 0, 'Pending SM': 1, 'Pending Finance': 2, 'Approved': 3, 'Active': 4 };
  const cur = map[req.status] ?? 0;
  if (stepIdx < cur) return 'done';
  if (stepIdx === cur) return 'current';
  return 'pending';
};

interface RequestDetailModalProps { req: BURequest; onClose: () => void; }
const RequestDetailModal: React.FC<RequestDetailModalProps> = ({ req, onClose }) => {
  const [tab, setTab] = useState<'details' | 'status'>('details');
  const fields: [string, string | number][] = [
    ['Tool Name', req.toolName], ['Category', req.category],
    ['Billing Cycle', req.billingCycle], ['Estimated Cost', `$${req.cost.toLocaleString()}`],
    ['Licences', req.licences], ['Department', req.department],
    ['Urgency', req.urgency], ['Submitted', req.submittedDate],
  ];
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bu-request-modal" onClick={e => e.stopPropagation()}>
        <div className="bu-modal-header">
          <div><h3>{req.toolName}</h3><span className="bu-modal-id">{req.id}</span></div>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="bu-modal-tabs">
          <button className={`bu-tab-btn ${tab === 'details' ? 'active' : ''}`} onClick={() => setTab('details')}>Request Details</button>
          <button className={`bu-tab-btn ${tab === 'status' ? 'active' : ''}`} onClick={() => setTab('status')}>Approval Status</button>
        </div>
        <div className="bu-modal-body">
          {tab === 'details' ? (
            <div className="bu-detail-grid">
              {fields.map(([label, value]) => (
                <div key={label} className="bu-detail-item">
                  <span className="bu-detail-label">{label}</span>
                  <span className="bu-detail-value">{value}</span>
                </div>
              ))}
              <div className="bu-detail-item full-width">
                <span className="bu-detail-label">Justification</span>
                <span className="bu-detail-value">{req.justification}</span>
              </div>
            </div>
          ) : (
            <div className="bu-steps-tracker">
              {STEPS.map((step, i) => {
                const s = stepStatus(req, i);
                return (
                  <div key={step} className={`bu-step bu-step-${s}`}>
                    <div className="bu-step-icon">{s === 'done' ? '✓' : s === 'rejected' ? '✗' : i + 1}</div>
                    <div className="bu-step-info">
                      <span className="bu-step-name">{step}</span>
                      <span className="bu-step-sub">{s === 'done' ? 'Approved' : s === 'rejected' ? 'Rejected' : s === 'current' ? 'In Review' : 'Pending'}</span>
                      {s === 'rejected' && req.rejectionReason && (
                        <span className="bu-rejection-reason">"{req.rejectionReason}"</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Status colours ──────────────────────────────────────────────────────────
// ─── Spend Trend data ────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const SPEND_DATA = [
  { month: 'Nov', amount: 1800 },
  { month: 'Dec', amount: 2200 },
  { month: 'Jan', amount: 1950 },
  { month: 'Feb', amount: 2600 },
  { month: 'Mar', amount: 2280 },
  { month: 'Apr', amount: 3000 },
  { month: 'May', amount: 2640 },
];

// ─── BU Member Dashboard ─────────────────────────────────────────────────────
export const BUMemberDashboard: React.FC = () => {
  const { user } = useAuth();
  const [selectedReq, setSelectedReq] = useState<BURequest | null>(null);

  const mySubscriptions = useMemo(() => mockSubscriptions.filter(s => s.owner === 'Priya Sharma'), []);
  const expiringSubs = useMemo(() =>
    mySubscriptions.filter(s => s.status === 'Expiring Soon').length > 0
      ? mySubscriptions.filter(s => s.status === 'Expiring Soon')
      : [{ id: 'SUB-012', toolName: 'Zoom Workplace', expiryDate: '2024-07-01', status: 'Expiring Soon' as const }]
  , [mySubscriptions]);

  const kpis: KPIItem[] = [
    { title: 'Action Required', value: '12', trend: '5 approvals', trendType: 'warning', trendIcon: null, icon: AlertCircle, colorClass: 'kpi-icon-orange' },
    { title: 'Pending Requests', value: '8', trend: '+3 since yesterday', trendType: 'warning', trendIcon: null, icon: Clock, colorClass: 'kpi-icon-red' },
    { title: 'Monthly Spend', value: '$18,400', trend: '↑ 20% from last month', trendType: 'neutral', trendIcon: null, icon: DollarSign, colorClass: 'kpi-icon-green' }
  ];

  const recentRequests = mockBURequests.slice(0, 3);

  return (
    <div className="dashboard-content compact-layout">
      {/* Header row — same style as admin DashboardPage */}
      <div className="section-header-row" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#111827' }}>Dashboard Overview</h2>
      </div>

      {/* KPI Cards */}
      <KPICards data={kpis} />

      {/* Row 1: Recent Requests + Spend Trend (same grid as admin) */}
      <div className="dashboard-grid-2col">
        {/* Recent Requests */}
        <div className="section-container">
          <div className="section-header-row">
            <h3>Recent Requests</h3>
            <a href="/bu/requests" className="view-all-link" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8125rem', color: '#E94C17', fontWeight: 600, textDecoration: 'none' }}>
              View All Requests <ArrowRight size={14} />
            </a>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ textTransform: 'uppercase' }}>Req ID</th>
                  <th style={{ textTransform: 'uppercase' }}>Tool Name</th>
                  <th style={{ textTransform: 'uppercase' }}>Duration</th>
                  <th style={{ textTransform: 'uppercase' }} className="text-right">Total Cost (USD)</th>
                </tr>
              </thead>
              <tbody>
                {recentRequests.map(req => (
                  <tr key={req.id} onClick={() => setSelectedReq(req)} style={{ cursor: 'pointer' }}>
                    <td className="cell-id">{req.id}</td>
                    <td className="cell-tool">{req.toolName}</td>
                    <td className="cell-duration">12 Months</td>
                    <td className="cell-cost text-right">${req.cost.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Spend Trend — using the shared SpendTrend component */}
        <div className="section-container">
          <div className="section-header-row">
            <h3>Spend Trend</h3>
            <span className="section-period">Last 6 months</span>
          </div>
          <SpendTrend />
        </div>
      </div>

      {/* Row 2: Expiring Soon — full width */}
      <div className="section-container">
        <div className="section-header-row">
          <h3>Expiring Soon</h3>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tool Name</th><th>Owner</th><th>Expiry Date</th><th>Cost / yr</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {expiringSubs.map((sub: any) => (
                <tr key={sub.id}>
                  <td className="cell-tool">{sub.toolName}</td>
                  <td>{user?.name}</td>
                  <td style={{ color: '#E94C17', fontWeight: 600, fontSize: '0.8125rem' }}>{sub.expiryDate}</td>
                  <td className="cell-cost">${(sub.cost ?? 360).toLocaleString()}</td>
                  <td><span className="status-pill expiring">Expiring Soon</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedReq && <RequestDetailModal req={selectedReq} onClose={() => setSelectedReq(null)} />}
    </div>
  );
};
