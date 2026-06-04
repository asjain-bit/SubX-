import React, { useState } from 'react';
import './RequestFormPage.css';

const DEPARTMENTS = [
  'AI Project Management – Deyab (Interim)',
  'Data Engineering – Gurkan',
  'Data Insights Management – Shubham',
  'Data Functional and Data Quality – Varun',
  'AI Tech & Delivery – Sangam',
  'Low Code & Copilot Solutions – Sujith',
  'SharePoint Solutions – Rishi',
  'Product Management – Kritika Rani',
  'Quality Assurance – Gaurav',
  'Experience Design – Dhruket',
  'Strategy & Transformation – Shantanu Gawande',
  'Presales – Mukund/Daniel',
  'DDAIS Level – Lakshit'
];

const PURPOSES = [
  'Coding & Development',
  'UI/UX & Design Work',
  'Research & Documentation',
  'Testing & QA',
  'Data Analysis & Reporting',
  'HR & Recruitment Operations',
  'Finance & Administrative Operations',
  'Project Management & Collaboration',
  'Other'
];

const DURATIONS = Array.from({ length: 12 }, (_, i) => `${i + 1} Month${i === 0 ? '' : 's'}`);

export const RequestFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    department: '',
    toolName: '',
    type: 'Non-AI Tool Subscription',
    usageType: 'Project (Project Code)',
    projectCode: '',
    purpose: '',
    duration: '',
    costUsd: '',
    costAed: '',
    expectedRoi: '',
    ownerName: '',
    ownerEmail: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Auto-fill ownerName from ownerEmail (prefix before @)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'ownerEmail') {
      const derived = value.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      setFormData(prev => ({ ...prev, ownerEmail: value, ownerName: derived }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the form?")) {
      setFormData({
        fullName: '',
        department: '',
        toolName: '',
        type: 'Non-AI Tool Subscription',
        usageType: 'Project (Project Code)',
        projectCode: '',
        purpose: '',
        duration: '',
        costUsd: '',
        costAed: '',
        expectedRoi: '',
        ownerName: '',
        ownerEmail: ''
      });
      window.scrollTo(0, 0);
    }
  };

  if (submitted) {
    return (
      <div className="request-form-page">
        <div className="request-form-container success-container">
          <div className="success-icon">✓</div>
          <h2>Request Submitted Successfully</h2>
          <p>Your subscription request for <strong>{formData.toolName}</strong> has been sent for approval. You will receive an email update once it is processed.</p>
          <button className="btn-primary" onClick={() => window.location.reload()}>Submit Another Request</button>
        </div>
      </div>
    );
  }

  return (
    <div className="request-form-page">
      <div className="request-form-container">
        <div className="form-header">
          <h1>Subscription Request Form</h1>
          <p>Fill in the details below to request a new subscription. Please provide accurate and complete details to ensure smooth and timely processing.</p>
        </div>

        <form onSubmit={handleSubmit} className="subscription-request-form">
          {/* SECTION 1: Requester Details */}
          <div className="form-section-card">
            <h3>SECTION 1: Requester Details</h3>

            {/* SUBX COMMENTED MODULES: Full Name field - replaced by owner email/name
            <div className="form-group-rf">
              <label>1. Full Name <span className="required">*</span></label>
              <input
                type="text"
                name="fullName"
                required
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
            */}

            <div className="form-group-rf">
              <label>1. Subscription Owner Email ID <span className="required">*</span></label>
              <p className="field-desc">Email ID on which the subscription will be created</p>
              <input
                type="email"
                name="ownerEmail"
                required
                placeholder="user@company.com"
                value={formData.ownerEmail}
                onChange={handleChange}
              />
            </div>

            <div className="form-group-rf">
              <label>2. Subscription Owner Name <span className="required">*</span></label>
              <p className="field-desc">Auto-filled from email — edit if needed</p>
              <input
                type="text"
                name="ownerName"
                required
                placeholder="Full name"
                value={formData.ownerName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group-rf">
              <label>3. Team / Department <span className="required">*</span></label>
              <select name="department" required value={formData.department} onChange={handleChange}>
                <option value="" disabled>Select your department</option>
                {DEPARTMENTS.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* SECTION 2: Subscription Details */}
          <div className="form-section-card">
            <h3>SECTION 2: Subscription Details</h3>
            
            <div className="form-group-rf">
              <label>3. Subscription Tool Name <span className="required">*</span></label>
              <input 
                type="text" 
                name="toolName" 
                required 
                placeholder="e.g. GitHub Copilot, Figma"
                value={formData.toolName} 
                onChange={handleChange} 
              />
            </div>

            <div className="form-group-rf">
              <label>4. Type of Subscription <span className="required">*</span></label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="type" value="AI Tool Subscription" checked={formData.type === 'AI Tool Subscription'} onChange={handleChange} />
                  AI Tool Subscription
                </label>
                <label className="radio-label">
                  <input type="radio" name="type" value="Non-AI Tool Subscription" checked={formData.type === 'Non-AI Tool Subscription'} onChange={handleChange} />
                  Non-AI Tool Subscription
                </label>
              </div>
            </div>

            <div className="form-group-rf">
              <label>5. Subscription Usage Type <span className="required">*</span></label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="usageType" value="Project (Project Code)" checked={formData.usageType === 'Project (Project Code)'} onChange={handleChange} />
                  Project (Project Code)
                </label>
                <label className="radio-label">
                  <input type="radio" name="usageType" value="For Internal Practice Work – Shared with team" checked={formData.usageType === 'For Internal Practice Work – Shared with team'} onChange={handleChange} />
                  For Internal Practice Work – Shared with team
                </label>
                <label className="radio-label">
                  <input type="radio" name="usageType" value="Individual Use" checked={formData.usageType === 'Individual Use'} onChange={handleChange} />
                  Individual Use
                </label>
              </div>
            </div>

            {formData.usageType === 'Project (Project Code)' && (
              <div className="form-group-rf form-group-indented">
                <label>6. Project Code <span className="required">*</span></label>
                <p className="field-desc">Enter the project code since usage type is "Project".</p>
                <input 
                  type="text" 
                  name="projectCode" 
                  required 
                  placeholder="e.g. PRJ-2024-X"
                  value={formData.projectCode} 
                  onChange={handleChange} 
                />
              </div>
            )}

            <div className="form-group-rf">
              <label>7. Purpose of Subscription <span className="required">*</span></label>
              <p className="field-desc">Select the primary reason for requesting this subscription.</p>
              <select name="purpose" required value={formData.purpose} onChange={handleChange}>
                <option value="" disabled>Select purpose</option>
                {PURPOSES.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="form-group-rf">
              <label>8. Subscription Duration <span className="required">*</span></label>
              <select name="duration" required value={formData.duration} onChange={handleChange}>
                <option value="" disabled>Select duration</option>
                {DURATIONS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="form-row-rf">
              <div className="form-group-rf">
                <label>9. Cost per License Including Taxes (USD) <span className="required">*</span></label>
                <input 
                  type="number" 
                  name="costUsd" 
                  required 
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.costUsd} 
                  onChange={handleChange} 
                />
              </div>
              <div className="form-group-rf">
                <label>10. Cost per License Including Taxes (AED) <span className="required">*</span></label>
                <input 
                  type="number" 
                  name="costAed" 
                  required 
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.costAed} 
                  onChange={handleChange} 
                />
              </div>
            </div>

            <div className="form-group-rf">
              <label>11. Expected ROI <span className="required">*</span></label>
              <p className="field-desc">Describe the expected ROI using measurable metrics such as time saved, efficiency improvement, cost reduction, or reduced turnaround time.<br/>
              <em>Example: This tool will speed up the UI design process by approximately 20%, reducing screen creation time from 5 hours to 4 hours.</em></p>
              <textarea 
                name="expectedRoi" 
                required 
                rows={4}
                placeholder="Enter expected ROI details..."
                value={formData.expectedRoi} 
                onChange={handleChange} 
              />
            </div>

            {/* SUBX COMMENTED MODULES: Duplicate owner fields at bottom - moved to Section 1
            <div className="form-group-rf">
              <label>12. Subscription Owner Name <span className="required">*</span></label>
              <p className="field-desc">Name of the user for whom the subscription will be created</p>
              <input type="text" name="ownerName" required placeholder="Full name" value={formData.ownerName} onChange={handleChange} />
            </div>
            <div className="form-group-rf">
              <label>13. Subscription Owner Email ID <span className="required">*</span></label>
              <p className="field-desc">Email ID on which the subscription will be created</p>
              <input type="email" name="ownerEmail" required placeholder="user@company.com" value={formData.ownerEmail} onChange={handleChange} />
            </div>
            */}
          </div>

          <div className="form-actions-rf">
            <button type="button" className="btn-clear-rf" onClick={handleClear}>Clear Form</button>
            <button type="submit" className="btn-primary btn-submit-rf">Submit Request</button>
          </div>
        </form>
      </div>
    </div>
  );
};
