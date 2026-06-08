import React, { useState, useRef, useMemo } from 'react';
import { X, UploadCloud, FileText, ChevronDown } from 'lucide-react';
import { mockSubscriptions } from '../data/mockSubscriptions';
import './UploadInvoiceModal.css';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

interface UploadInvoiceModalProps {
  onClose: () => void;
}

export const UploadInvoiceModal: React.FC<UploadInvoiceModalProps> = ({ onClose }) => {
  // Active subscriptions for the dropdown
  const activeSubscriptions = useMemo(() =>
    mockSubscriptions.filter(s => s.status === 'Active' || s.status === 'Expiring Soon'),
    []
  );

  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState('');
  const [formData, setFormData] = useState({
    toolName: '',
    reqId: '',
    billingMonth: '',
    amount: '',
    billingFrequency: '',
    owner: '',
    team: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle subscription selection from dropdown
  const handleSubscriptionSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const subId = e.target.value;
    setSelectedSubscriptionId(subId);

    if (subId) {
      const sub = activeSubscriptions.find(s => s.id === subId);
      if (sub) {
        setFormData({
          toolName: sub.toolName,
          reqId: sub.reqId || '—',
          billingMonth: '',
          amount: sub.billingFrequency === 'Monthly'
            ? String(Math.round(sub.cost / 12))
            : String(sub.cost),
          billingFrequency: sub.billingFrequency,
          owner: sub.owner,
          team: sub.team,
        });
      }
    } else {
      setFormData({
        toolName: '',
        reqId: '',
        billingMonth: '',
        amount: '',
        billingFrequency: '',
        owner: '',
        team: '',
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert('Please upload an invoice file.');
      return;
    }
    if (!selectedSubscriptionId) {
      alert('Please select a subscription tool.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bu-fullform-modal upload-invoice-modal" onClick={e => e.stopPropagation()}>
        <div className="bu-modal-header">
          <div>
            <h3>Upload Monthly Invoice</h3>
            <span className="bu-modal-id">Select a subscription and upload the corresponding invoice for the billing month</span>
          </div>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="bu-fullform-body">
          {submitted ? (
            <div className="bu-form-success">
              <div className="success-icon">✓</div>
              <h3>Invoice Uploaded Successfully!</h3>
              <p>Your invoice for <strong>{formData.toolName}</strong> ({formData.billingMonth}) has been uploaded and is pending validation.</p>
              <button className="btn-primary" onClick={onClose}>Done</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="subscription-request-form">
              {/* Section 1: Select Subscription */}
              <div className="form-section-card">
                <h3>Select Subscription</h3>

                <div className="form-group-rf">
                  <label>Subscription Tool Name <span className="required">*</span></label>
                  <p className="field-desc">Choose the active subscription for which you are uploading an invoice</p>
                  <div className="select-wrapper">
                    <select
                      required
                      value={selectedSubscriptionId}
                      onChange={handleSubscriptionSelect}
                    >
                      <option value="" disabled>Select a subscription tool...</option>
                      {activeSubscriptions.map(sub => (
                        <option key={sub.id} value={sub.id}>
                          {sub.toolName} — {sub.owner} ({sub.id})
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="select-chevron" />
                  </div>
                </div>

                {/* Auto-filled mapped request ID */}
                {selectedSubscriptionId && (
                  <div className="autofill-notice">
                    <FileText size={14} />
                    <span>Mapped Request ID: <strong>{formData.reqId}</strong></span>
                  </div>
                )}
              </div>

              {/* Section 2: Auto-filled Details (editable) */}
              {selectedSubscriptionId && (
                <div className="form-section-card">
                  <h3>Invoice Details</h3>
                  <p className="field-desc" style={{ marginTop: '-0.25rem', marginBottom: '1rem' }}>
                    Details auto-filled from subscription. All fields are editable.
                  </p>

                  <div className="form-row-rf">
                    <div className="form-group-rf">
                      <label>Tool Name</label>
                      <input
                        type="text"
                        name="toolName"
                        value={formData.toolName}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group-rf">
                      <label>Billing Frequency</label>
                      <input
                        type="text"
                        name="billingFrequency"
                        value={formData.billingFrequency}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row-rf">
                    <div className="form-group-rf">
                      <label>Owner</label>
                      <input
                        type="text"
                        name="owner"
                        value={formData.owner}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group-rf">
                      <label>Team</label>
                      <input
                        type="text"
                        name="team"
                        value={formData.team}
                        onChange={handleChange}
                      />
                    </div>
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
                      <input
                        type="number"
                        name="amount"
                        required
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.amount}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* File Upload */}
                  <div className="form-group-rf" style={{ marginTop: '0.5rem' }}>
                    <label>Upload Invoice File <span className="required">*</span></label>
                    <p className="field-desc">Accepted formats: PDF, PNG, JPG (max 10MB)</p>

                    {!selectedFile ? (
                      <div
                        className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
                        onDragOver={onDragOver}
                        onDragLeave={onDragLeave}
                        onDrop={onDrop}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <UploadCloud size={32} className="upload-icon" />
                        <p><strong>Click to upload</strong> or drag and drop</p>
                        <span>PDF, PNG, JPG (max 10MB)</span>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept=".pdf,.png,.jpg,.jpeg"
                          hidden
                        />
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
                        <button type="button" className="remove-file-btn" onClick={clearFile} title="Remove file">
                          <X size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="bu-form-footer" style={{ padding: '1rem 0 0' }}>
                <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={!selectedSubscriptionId}>Submit Invoice</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
