import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';
import './InvoiceUploadPage.css';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const InvoiceUploadPage: React.FC = () => {
  const [formData, setFormData] = useState({
    toolName: '',
    billingMonth: '',
    amount: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleClearForm = () => {
    if (window.confirm("Are you sure you want to clear the form?")) {
      setFormData({
        toolName: '',
        billingMonth: '',
        amount: '',
      });
      clearFile();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Please upload an invoice file.");
      return;
    }
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (submitted) {
    return (
      <div className="request-form-page">
        <div className="request-form-container success-container">
          <div className="success-icon">✓</div>
          <h2>Invoice Uploaded Successfully</h2>
          <p>Your invoice for <strong>{formData.toolName}</strong> has been uploaded and is pending validation. Thank you.</p>
          <button className="btn-primary" onClick={() => window.location.reload()}>Upload Another Invoice</button>
        </div>
      </div>
    );
  }

  return (
    <div className="request-form-page">
      <div className="request-form-container">
        <div className="form-header">
          <h1>Upload Monthly Invoice</h1>
          <p>Once your subscription request has been finalized, you are required to upload the corresponding invoice every month.</p>
        </div>

        <form onSubmit={handleSubmit} className="subscription-request-form">
          <div className="form-section-card">
            <h3>Invoice Details</h3>

            <div className="form-group-rf">
              <label>Subscription Tool Name <span className="required">*</span></label>
              <input 
                type="text" 
                name="toolName" 
                required 
                placeholder="e.g. GitHub Copilot, Figma"
                value={formData.toolName} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-row-rf">
              <div className="form-group-rf">
                <label>Billing Month <span className="required">*</span></label>
                <select name="billingMonth" required value={formData.billingMonth} onChange={handleChange}>
                  <option value="" disabled>Select billing month</option>
                  {MONTHS.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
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

            <div className="form-group-rf" style={{ marginTop: '0.5rem' }}>
              <label>Upload Invoice File <span className="required">*</span></label>
              <p className="field-desc">Accepted formats: PDF, PNG, JPG</p>
              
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

          <div className="form-actions-rf">
            <button type="button" className="btn-clear-rf" onClick={handleClearForm}>Clear Form</button>
            <button type="submit" className="btn-primary btn-submit-rf">Submit Invoice</button>
          </div>
        </form>
      </div>
    </div>
  );
};
