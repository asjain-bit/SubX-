import React, { useState } from 'react';
import { X, CheckCircle, AlertTriangle, ShieldCheck, Key } from 'lucide-react';
import type { DetailedRequest, ApprovalStep } from '../data/mockRequests';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './RequestDetailModal.css';

interface RequestDetailModalProps {
  request: DetailedRequest;
  onClose: () => void;
  onApprove: (
    id: string,
    costType?: 'Fixed' | 'Dynamic',
    pmoCard?: string,
    costAmount?: number
  ) => void;
  onDecline: (id: string, reason: string, comment?: string) => void;
  onActivate: (id: string) => void;
}

export const RequestDetailModal: React.FC<RequestDetailModalProps> = ({
  request,
  onClose,
  onApprove,
  onDecline,
  onActivate
}) => {
  const { user } = useAuth();
  const { addToast } = useToast();

  // Check if this request is currently awaiting the logged-in user's role action
  const isAwaitingMyAction = React.useMemo(() => {
    if (!user) return false;
    if (user.role === 'BU Lead' && request.status === 'Pending - BU Lead') return true;
    if (
      user.role === 'Subscription Manager' &&
      (request.status === 'Pending - Subscription Manager' || request.status === 'Pending - Activation')
    )
      return true;
    if (user.role === 'Finance Lead' && request.status === 'Pending - Finance') return true;
    return false;
  }, [user, request.status]);

  const [activeTab, setActiveTab] = useState<'requestDetails' | 'approvalStatus'>('requestDetails');

  // Step 2 Form States (BU Lead)
  const [buComment, setBuComment] = useState('');

  const [buDeclineComment, setBuDeclineComment] = useState('');
  const [showBuDeclineForm, setShowBuDeclineForm] = useState(false);

  // Step 3 Form States (SM Review)
  const [smCostType, setSmCostType] = useState<'Fixed' | 'Dynamic' | ''>('');

  const [smDeclineComment, setSmDeclineComment] = useState('');
  const [showSmDeclineForm, setShowSmDeclineForm] = useState(false);

  // Step 4 Form States (Finance Lead)
  const [financeConfirmLoaded, setFinanceConfirmLoaded] = useState(false);

  const [financeDeclineComment, setFinanceDeclineComment] = useState('');
  const [showFinanceDeclineForm, setShowFinanceDeclineForm] = useState(false);
  
  // Step 5 Activation State
  const [smActivationConfirmed, setSmActivationConfirmed] = useState(false);

  const handleBuApprove = () => {
    onApprove(request.id);
    addToast('Request approved and forwarded to Subscription Manager!', 'success');
    onClose();
  };

  const handleBuDecline = () => {
    if (!buDeclineComment.trim()) {
      addToast('Please provide a rejection reason.', 'error');
      return;
    }
    onDecline(request.id, 'Manually entered', buDeclineComment);
    addToast('Request declined successfully.', 'info');
    onClose();
  };

  const handleSmApprove = () => {
    if (!smCostType) {
      addToast('Please choose a Cost Type classification.', 'error');
      return;
    }
    const finalAmount = request.totalCostUSD || 600;
    const finalCard = 'Pemo Card ending *8821';
    onApprove(request.id, smCostType as 'Fixed' | 'Dynamic', finalCard, finalAmount);
    addToast('Request details saved and forwarded to Finance Lead!', 'success');
    onClose();
  };

  const handleSmDecline = () => {
    if (!smDeclineComment.trim()) {
      addToast('Please provide a rejection reason.', 'error');
      return;
    }
    onDecline(request.id, 'Manually entered', smDeclineComment);
    addToast('Request declined successfully.', 'info');
    onClose();
  };

  const handleFinanceApprove = () => {
    if (!financeConfirmLoaded) {
      addToast('Please confirm the card is loaded with the required amount.', 'error');
      return;
    }
    onApprove(request.id);
    addToast('Request approved and forwarded to Subscription Manager for activation!', 'success');
    onClose();
  };

  const handleFinanceDecline = () => {
    if (!financeDeclineComment.trim()) {
      addToast('Please provide a rejection reason.', 'error');
      return;
    }
    onDecline(request.id, 'Manually entered', financeDeclineComment);
    addToast('Request declined successfully.', 'info');
    onClose();
  };

  const handleActivation = () => {
    if (!smActivationConfirmed) {
      addToast('Please confirm the subscription has been activated.', 'error');
      return;
    }
    onActivate(request.id);
    addToast(`Subscription ${request.toolName} is now Active!`, 'success');
    onClose();
  };

  const getStepStatusClass = (stepNum: number, stepData: ApprovalStep) => {
    if (stepData.status === 'Approved') return 'completed';
    if (stepData.status === 'Rejected') return 'rejected';
    
    // Determine active step dynamically
    let activeStepNum = 2; // default
    if (request.status === 'Pending - BU Lead' || request.status === 'Rejected - BU Lead') activeStepNum = 2;
    else if (request.status === 'Pending - Subscription Manager' || request.status === 'Rejected - SM') activeStepNum = 3;
    else if (request.status === 'Pending - Finance' || request.status === 'Rejected - Finance') activeStepNum = 4;
    else if (request.status === 'Pending - Activation') activeStepNum = 5;
    else if (request.status === 'Active') activeStepNum = 6; // none active

    if (activeStepNum === stepNum) return 'active-pulsing';
    return 'future';
  };

  const getStepIcon = (stepNum: number, stepData: ApprovalStep) => {
    const statusClass = getStepStatusClass(stepNum, stepData);
    if (statusClass === 'completed') {
      return <div className="step-icon-circle completed"><CheckCircle size={18} /></div>;
    }
    if (statusClass === 'rejected') {
      return <div className="step-icon-circle rejected"><AlertTriangle size={18} /></div>;
    }
    if (statusClass === 'active-pulsing') {
      return <div className="step-icon-circle active-pulse"></div>;
    }
    return <div className="step-icon-circle empty"></div>;
  };

  return (
    <div className="req-modal-overlay" onClick={onClose}>
      <div className="req-modal-container" onClick={e => e.stopPropagation()}>
        <div className="req-modal-header">
          <div>
            <h2>Subscription Request Detail</h2>
            <span className="req-modal-req-id">{request.id}</span>
          </div>
          <button className="req-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Premium Tab Switcher */}
        <div className="req-modal-tabs">
          <button
            className={`req-modal-tab-btn ${activeTab === 'requestDetails' ? 'active' : ''}`}
            onClick={() => setActiveTab('requestDetails')}
          >
            Request Details
          </button>
          <button
            className={`req-modal-tab-btn ${activeTab === 'approvalStatus' ? 'active' : ''}`}
            onClick={() => setActiveTab('approvalStatus')}
          >
            Approval Status
          </button>
        </div>

        <div className="req-modal-content">
          {activeTab === 'requestDetails' ? (
            <>
              {/* Section 1: Requester Details */}
              <div className="req-modal-section-card">
                <h3>SECTION 1: Requester Details</h3>
                <div className="req-modal-vertical-list">
                  <div className="req-modal-item">
                    <span className="req-modal-label">1. Full Name</span>
                    <span className="req-modal-value">{request.requesterName}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">2. Team / Department</span>
                    <span className="req-modal-value">{request.department}</span>
                  </div>
                </div>
              </div>

              {/* Section 2: Subscription Details */}
              <div className="req-modal-section-card">
                <h3>SECTION 2: Subscription Details</h3>
                <div className="req-modal-vertical-list">
                  <div className="req-modal-item">
                    <span className="req-modal-label">3. Subscription Tool Name</span>
                    <span className="req-modal-value">{request.toolName}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">4. Type of Subscription</span>
                    <span className="req-modal-value">{request.type || 'Non-AI Tool Subscription'}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">5. Subscription Usage Type</span>
                    <span className="req-modal-value">{request.usageType || 'Project (Project Code)'}</span>
                  </div>
                  {request.projectCode && (
                    <div className="req-modal-item">
                      <span className="req-modal-label">6. Project Code</span>
                      <span className="req-modal-value">{request.projectCode}</span>
                    </div>
                  )}
                  <div className="req-modal-item">
                    <span className="req-modal-label">7. Purpose of Subscription</span>
                    <span className="req-modal-value">{request.purpose}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">8. Subscription Duration</span>
                    <span className="req-modal-value">12 Months</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">9. Cost per License Including Taxes (USD)</span>
                    <span className="req-modal-value cost-val">${request.costPerLicense}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">10. Cost per License Including Taxes (AED)</span>
                    <span className="req-modal-value">AED {request.totalCostAED.toLocaleString()}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">11. Expected ROI</span>
                    <span className="req-modal-value">{request.expectedROI || 'Not Specified'}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">12. Subscription Owner Name</span>
                    <span className="req-modal-value">{request.requesterName}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">13. Subscription Owner Email ID</span>
                    <span className="req-modal-value">{request.requesterEmail}</span>
                  </div>
                  {request.costType && (
                    <div className="req-modal-item">
                      <span className="req-modal-label">14. Cost Type (SM Approved)</span>
                      <span className="req-modal-value font-semibold text-primary">{request.costType} Cost</span>
                    </div>
                  )}
                  {request.pmoCard && (
                    <div className="req-modal-item">
                      <span className="req-modal-label">15. PMO Card Assigned</span>
                      <span className="req-modal-value font-semibold text-gray-700">{request.pmoCard}</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="approval-status-timeline">
              {/* Step 1: Submission */}
              <div className={`timeline-step ${getStepStatusClass(1, request.approvalWorkflow.step1)}`}>
                <div className="step-left">
                  {getStepIcon(1, request.approvalWorkflow.step1)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 1: Submit Subscription Request</h4>
                    <span className="badge-status-timeline completed">Approved</span>
                  </div>
                  <p className="step-actor">Submitted by: <strong>{request.approvalWorkflow.step1.actorName}</strong></p>
                  <p className="step-time">Date: {request.approvalWorkflow.step1.actionDate}</p>
                </div>
              </div>

              {/* Step 2: BU Lead Review */}
              <div className={`timeline-step ${getStepStatusClass(2, request.approvalWorkflow.step2)}`}>
                <div className="step-left">
                  {getStepIcon(2, request.approvalWorkflow.step2)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 2: Business Unit Lead Review</h4>
                    <span className={`badge-status-timeline ${request.approvalWorkflow.step2.status.toLowerCase().replace(' ', '-')}`}>
                      {request.approvalWorkflow.step2.status === 'Your action needed' ? 'Your Action Needed' : request.approvalWorkflow.step2.status}
                    </span>
                  </div>
                  <p className="step-actor">Approver: <strong>Lakshit Bhutani (BU Lead)</strong></p>
                  {request.approvalWorkflow.step2.actionDate && (
                    <p className="step-time">Date: {request.approvalWorkflow.step2.actionDate}</p>
                  )}
                  {request.approvalWorkflow.step2.comment && (
                    <p className="step-comment">Approval comment: <em>"{request.approvalWorkflow.step2.comment}"</em></p>
                  )}
                  {request.approvalWorkflow.step2.rejectionReason && (
                    <p className="step-comment text-danger">Rejection reason: <strong>{request.approvalWorkflow.step2.rejectionReason}</strong> - <em>"{request.approvalWorkflow.step2.comment}"</em></p>
                  )}


                </div>
              </div>

              {/* Step 3: Subscription Manager Review */}
              <div className={`timeline-step ${getStepStatusClass(3, request.approvalWorkflow.step3)}`}>
                <div className="step-left">
                  {getStepIcon(3, request.approvalWorkflow.step3)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 3: Subscription Manager Review</h4>
                    <span className={`badge-status-timeline ${request.approvalWorkflow.step3.status.toLowerCase().replace(' ', '-')}`}>
                      {request.approvalWorkflow.step3.status === 'Your action needed' ? 'Your Action Needed' : request.approvalWorkflow.step3.status}
                    </span>
                  </div>
                  <p className="step-actor">Approver: <strong>Dhruket Patel (Subscription Manager)</strong></p>
                  {request.approvalWorkflow.step3.actionDate && (
                    <p className="step-time">Date: {request.approvalWorkflow.step3.actionDate}</p>
                  )}
                  {request.approvalWorkflow.step3.status === 'Approved' && (
                    <div className="step-payload-summary">
                      <div><label>Cost Type</label><span>{request.approvalWorkflow.step3.costType} Cost</span></div>
                      <div><label>Amount (Year)</label><span>${request.approvalWorkflow.step3.costAmount?.toLocaleString()}</span></div>
                      <div><label>PMO Card Assigned</label><span>{request.approvalWorkflow.step3.pmoCard}</span></div>
                    </div>
                  )}
                  {request.approvalWorkflow.step3.rejectionReason && (
                    <p className="step-comment text-danger">Rejection reason: <strong>{request.approvalWorkflow.step3.rejectionReason}</strong> - <em>"{request.approvalWorkflow.step3.comment}"</em></p>
                  )}


                </div>
              </div>

              {/* Step 4: Finance Lead Review */}
              <div className={`timeline-step ${getStepStatusClass(4, request.approvalWorkflow.step4)}`}>
                <div className="step-left">
                  {getStepIcon(4, request.approvalWorkflow.step4)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 4: Finance Lead Review</h4>
                    <span className={`badge-status-timeline ${request.approvalWorkflow.step4.status.toLowerCase().replace(' ', '-')}`}>
                      {request.approvalWorkflow.step4.status === 'Your action needed' ? 'Your Action Needed' : request.approvalWorkflow.step4.status}
                    </span>
                  </div>
                  <p className="step-actor">Approver: <strong>Finance Lead</strong></p>
                  {request.approvalWorkflow.step4.actionDate && (
                    <p className="step-time">Date: {request.approvalWorkflow.step4.actionDate}</p>
                  )}
                  {request.approvalWorkflow.step4.status === 'Approved' && (
                    <div className="step-payload-summary">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981', fontWeight: 600 }}>
                        <ShieldCheck size={16} /> Pemo card verified & loaded with amount.
                      </div>
                    </div>
                  )}
                  {request.approvalWorkflow.step4.rejectionReason && (
                    <p className="step-comment text-danger">Rejection reason: <strong>{request.approvalWorkflow.step4.rejectionReason}</strong> - <em>"{request.approvalWorkflow.step4.comment}"</em></p>
                  )}


                </div>
              </div>

              {/* Step 5: Activation */}
              <div className={`timeline-step ${getStepStatusClass(5, request.approvalWorkflow.step5)}`}>
                <div className="step-left">
                  {getStepIcon(5, request.approvalWorkflow.step5)}
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 5: Subscription Activation</h4>
                    <span className={`badge-status-timeline ${request.approvalWorkflow.step5.status.toLowerCase().replace(' ', '-')}`}>
                      {request.approvalWorkflow.step5.status === 'Your action needed' ? 'Your Action Needed' : request.approvalWorkflow.step5.status}
                    </span>
                  </div>
                  <p className="step-actor">Responsible: <strong>Dhruket Patel (Subscription Manager)</strong></p>
                  {request.approvalWorkflow.step5.actionDate && (
                    <p className="step-time">Activated on: {request.approvalWorkflow.step5.actionDate}</p>
                  )}


                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Action Section for Approvals & Actions */}
        {isAwaitingMyAction && activeTab === 'requestDetails' && (
          <div className="req-modal-action-section animate-fade-in">
            
            {/* BU Lead Action Form */}
            {user?.role === 'BU Lead' && request.status === 'Pending - BU Lead' && (
              <div className="action-form-wrapper">
                {!showBuDeclineForm ? (
                  <div className="action-row-layout">
                    <textarea
                      className="pemo-input"
                      placeholder="Add approval comment (optional)..."
                      value={buComment}
                      onChange={e => setBuComment(e.target.value)}
                      rows={2}
                      style={{ marginBottom: '1rem' }}
                    />
                    <div className="action-buttons-group" style={{ display: 'flex', gap: '0.75rem' }}>
                      <button className="bu-btn-outline" style={{ flex: 1 }} onClick={() => setShowBuDeclineForm(true)}>
                        Decline Request...
                      </button>
                      <button className="bu-btn-primary" style={{ flex: 1 }} onClick={handleBuApprove}>
                        Approve Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="inline-decline-box white-theme">
                    <h4 className="decline-box-title" style={{ margin: '0 0 0.75rem', fontSize: '0.875rem', fontWeight: 700 }}>Decline Subscription Request</h4>
                    <div className="form-group-pemo">
                      <label className="pemo-field-label">Reason for Rejection <span className="required">*</span></label>
                      <textarea
                        className="pemo-input"
                        placeholder="Please provide details for rejection reason..."
                        value={buDeclineComment}
                        onChange={e => setBuDeclineComment(e.target.value)}
                        rows={3}
                        required
                      />
                    </div>
                    <div className="action-buttons-group" style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                      <button className="bu-btn-outline" style={{ flex: 1 }} onClick={() => setShowBuDeclineForm(false)}>
                        Back
                      </button>
                      <button className="bu-btn-primary decline" style={{ flex: 1 }} onClick={handleBuDecline}>
                        Decline Request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Subscription Manager Action Form */}
            {user?.role === 'Subscription Manager' && request.status === 'Pending - Subscription Manager' && (
              <div className="action-form-wrapper">
                {!showSmDeclineForm ? (
                  <div className="action-row-layout">
                    <div style={{ marginBottom: '1.25rem' }}>
                      <label className="pemo-field-label" style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1F2937' }}>
                        Cost Type Classification <span className="required">*</span>
                      </label>
                      <div style={{ display: 'flex', gap: '2rem', marginTop: '0.625rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: '#4B5563' }}>
                          <input
                            type="radio"
                            name="smCostType"
                            value="Fixed"
                            checked={smCostType === 'Fixed'}
                            onChange={e => setSmCostType(e.target.value as any)}
                            style={{ width: '18px', height: '18px', accentColor: '#E94C17', cursor: 'pointer' }}
                          />
                          Fixed Cost
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: '#4B5563' }}>
                          <input
                            type="radio"
                            name="smCostType"
                            value="Dynamic"
                            checked={smCostType === 'Dynamic'}
                            onChange={e => setSmCostType(e.target.value as any)}
                            style={{ width: '18px', height: '18px', accentColor: '#E94C17', cursor: 'pointer' }}
                          />
                          Dynamic Cost
                        </label>
                      </div>
                    </div>
                    <div className="action-buttons-group" style={{ display: 'flex', gap: '0.75rem' }}>
                      <button className="bu-btn-outline" style={{ flex: 1 }} onClick={() => setShowSmDeclineForm(true)}>
                        Decline Request...
                      </button>
                      <button className="bu-btn-primary" style={{ flex: 1 }} onClick={handleSmApprove}>
                        Approve Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="inline-decline-box white-theme">
                    <h4 className="decline-box-title" style={{ margin: '0 0 0.75rem', fontSize: '0.875rem', fontWeight: 700 }}>Decline Subscription Request</h4>
                    <div className="form-group-pemo">
                      <label className="pemo-field-label">Reason for Rejection <span className="required">*</span></label>
                      <textarea
                        className="pemo-input"
                        placeholder="Please provide details for rejection reason..."
                        value={smDeclineComment}
                        onChange={e => setSmDeclineComment(e.target.value)}
                        rows={3}
                        required
                      />
                    </div>
                    <div className="action-buttons-group" style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                      <button className="bu-btn-outline" style={{ flex: 1 }} onClick={() => setShowSmDeclineForm(false)}>
                        Back
                      </button>
                      <button className="bu-btn-primary decline" style={{ flex: 1 }} onClick={handleSmDecline}>
                        Decline Request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Finance Lead Action Form */}
            {user?.role === 'Finance Lead' && request.status === 'Pending - Finance' && (
              <div className="action-form-wrapper">
                {!showFinanceDeclineForm ? (
                  <div className="action-row-layout">
                    <div className="finance-validation-box" style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '1rem', marginBottom: '1rem' }}>
                      <label className="checkbox-pemo-label" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={financeConfirmLoaded}
                          onChange={e => setFinanceConfirmLoaded(e.target.checked)}
                          style={{ marginTop: '0.25rem' }}
                        />
                        <span style={{ fontSize: '0.875rem', color: '#1F2937', fontWeight: 500, lineHeight: '1.4' }}>
                          I validate that I have loaded the amount of <strong>${request.totalCostUSD.toLocaleString()}</strong> onto the assigned Pemo card (<strong>{request.pmoCard}</strong>).
                        </span>
                      </label>
                    </div>
                    
                    <div className="action-buttons-group" style={{ display: 'flex', gap: '0.75rem' }}>
                      <button className="bu-btn-outline" style={{ flex: 1 }} onClick={() => setShowFinanceDeclineForm(true)}>
                        Decline Request...
                      </button>
                      <button 
                        className="bu-btn-primary" 
                        style={{ flex: 1 }}
                        onClick={handleFinanceApprove}
                        disabled={!financeConfirmLoaded}
                        title={!financeConfirmLoaded ? "You must validate card loading before approving" : "Approve request"}
                      >
                        Approve Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="inline-decline-box white-theme">
                    <h4 className="decline-box-title" style={{ margin: '0 0 0.75rem', fontSize: '0.875rem', fontWeight: 700 }}>Decline Subscription Request</h4>
                    <div className="form-group-pemo">
                      <label className="pemo-field-label">Reason for Rejection <span className="required">*</span></label>
                      <textarea
                        className="pemo-input"
                        placeholder="Please provide details for rejection reason..."
                        value={financeDeclineComment}
                        onChange={e => setFinanceDeclineComment(e.target.value)}
                        rows={3}
                        required
                      />
                    </div>
                    <div className="action-buttons-group" style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                      <button className="bu-btn-outline" style={{ flex: 1 }} onClick={() => setShowFinanceDeclineForm(false)}>
                        Back
                      </button>
                      <button className="bu-btn-primary decline" style={{ flex: 1 }} onClick={handleFinanceDecline}>
                        Decline Request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Subscription Manager Activation Action Form */}
            {user?.role === 'Subscription Manager' && request.status === 'Pending - Activation' && (
              <div className="action-form-wrapper">
                <div className="finance-validation-box" style={{ background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '1rem', marginBottom: '1rem' }}>
                  <label className="checkbox-pemo-label" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={smActivationConfirmed}
                      onChange={e => setSmActivationConfirmed(e.target.checked)}
                      style={{ marginTop: '0.25rem' }}
                    />
                    <span style={{ fontSize: '0.875rem', color: '#1F2937', fontWeight: 500, lineHeight: '1.4' }}>
                      I validate that the subscription is activated and credential access is ready for the requester.
                    </span>
                  </label>
                </div>
                <div className="action-buttons-group" style={{ display: 'flex', gap: '0.75rem' }}>
                  <button 
                    className="bu-btn-outline" 
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem' }} 
                    onClick={() => alert(`Credentials: \nUsername: developer@company.com\nPassword: ••••••••••••`)}
                  >
                    <Key size={14} /> View Credentials
                  </button>
                  <button className="bu-btn-primary" style={{ flex: 1 }} onClick={handleActivation} disabled={!smActivationConfirmed}>
                    Mark as Active
                  </button>
                </div>
              </div>
            )}
          </div>
        )}


      </div>
    </div>
  );
};
