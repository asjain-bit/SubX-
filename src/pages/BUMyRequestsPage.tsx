import React, { useMemo, useState } from 'react';
import { Search, X, Plus, ArrowUpDown } from 'lucide-react';
import { mockBURequests, NewRequestModal } from './BUMemberDashboard';
import type { BURequest } from './BUMemberDashboard';
import { KPICards } from '../components/KPICards';
import type { KPIItem } from '../components/KPICards';
import { Clock, GitPullRequest, DollarSign } from 'lucide-react';
import './BUMemberDashboard.css';
import '../components/RequestsTable.css';

// ─── Status pill map ─────────────────────────────────────────────────────────
const STATUS_COLORS: Record<string, string> = {
  'Pending BU Lead': 'status-pill expiring',
  'Pending SM': 'status-pill expiring',
  'Pending Finance': 'status-pill expiring',
  'Approved': 'status-pill active',
  'Active': 'status-pill active',
  'Rejected': 'status-pill expired',
};

import { CheckCircle, AlertTriangle } from 'lucide-react';
import '../components/RequestDetailModal.css';

// ─── Request Detail Modal ─────────────────────────────────────────────────────
const BURequestDetailModal: React.FC<{ req: BURequest; onClose: () => void }> = ({ req, onClose }) => {
  const [activeTab, setActiveTab] = useState<'requestDetails' | 'approvalStatus'>('requestDetails');

  const getStepStatusClass = (stepNum: number) => {
    // 1: submitted, 2: BU Lead, 3: SM, 4: Finance, 5: Activation
    if (req.status === 'Rejected') {
      if (stepNum === 1) return 'completed';
      if (stepNum === 2) return 'rejected';
      return 'future';
    }
    const map: Record<string, number> = {
      'Pending BU Lead': 2, 'Pending SM': 3, 'Pending Finance': 4, 'Pending Activation': 5, 'Active': 6, 'Approved': 5,
    };
    const activeStepNum = map[req.status] ?? 2;

    if (stepNum < activeStepNum) return 'completed';
    if (stepNum === activeStepNum) return 'active-pulsing';
    return 'future';
  };

  const getStepIcon = (stepNum: number) => {
    const statusClass = getStepStatusClass(stepNum);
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
            <span className="req-modal-req-id">{req.id}</span>
          </div>
          <button className="req-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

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
                <h3>SECTION 1: REQUESTER DETAILS</h3>
                <div className="req-modal-vertical-list">
                  <div className="req-modal-item">
                    <span className="req-modal-label">1. FULL NAME</span>
                    <span className="req-modal-value">Priya Sharma</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">2. TEAM / DEPARTMENT</span>
                    <span className="req-modal-value">{req.department}</span>
                  </div>
                </div>
              </div>

              {/* Section 2: Subscription Details */}
              <div className="req-modal-section-card">
                <h3>SECTION 2: SUBSCRIPTION DETAILS</h3>
                <div className="req-modal-vertical-list">
                  <div className="req-modal-item">
                    <span className="req-modal-label">3. SUBSCRIPTION TOOL NAME</span>
                    <span className="req-modal-value">{req.toolName}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">4. TYPE OF SUBSCRIPTION</span>
                    <span className="req-modal-value">{req.category === 'AI Tools' ? 'AI Tool' : 'Non-AI Tool'}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">5. SUBSCRIPTION USAGE TYPE</span>
                    <span className="req-modal-value">Project (Project Code)</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">6. PROJECT CODE</span>
                    <span className="req-modal-value">PRJ-{req.department.substring(0, 4).toUpperCase()}-01</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">7. PURPOSE OF SUBSCRIPTION</span>
                    <span className="req-modal-value">{req.justification}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">8. SUBSCRIPTION DURATION</span>
                    <span className="req-modal-value">12 Months</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">9. COST PER LICENSE INCLUDING TAXES (USD)</span>
                    <span className="req-modal-value cost-val">${(req.cost / req.licences).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">10. TOTAL COST INCLUDING TAXES (AED)</span>
                    <span className="req-modal-value">AED {(req.cost * 3.67).toLocaleString()}</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">11. EXPECTED ROI</span>
                    <span className="req-modal-value">Not Specified</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">12. SUBSCRIPTION OWNER NAME</span>
                    <span className="req-modal-value">Priya Sharma</span>
                  </div>
                  <div className="req-modal-item">
                    <span className="req-modal-label">13. SUBSCRIPTION OWNER EMAIL ID</span>
                    <span className="req-modal-value">priya.s@company.com</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="approval-status-timeline">
              {/* Step 1: Submission */}
              <div className={`timeline-step ${getStepStatusClass(1)}`}>
                <div className="step-left">
                  {getStepIcon(1)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 1: Submit Subscription Request</h4>
                    <span className="badge-status-timeline completed">Req. Submitted</span>
                  </div>
                  <p className="step-actor">Submitted by: <strong>Priya Sharma</strong></p>
                  <p className="step-time">Date: {req.submittedDate}</p>
                </div>
              </div>

              {/* Step 2: BU Lead Review */}
              <div className={`timeline-step ${getStepStatusClass(2)}`}>
                <div className="step-left">
                  {getStepIcon(2)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 2: Business Unit Lead Review</h4>
                    <span className={`badge-status-timeline ${getStepStatusClass(2) === 'active-pulsing' ? 'pending' : getStepStatusClass(2) === 'completed' ? 'completed' : 'future'}`}>
                      {getStepStatusClass(2) === 'active-pulsing' ? 'In Review' : getStepStatusClass(2) === 'completed' ? 'Approved' : 'Future'}
                    </span>
                  </div>
                  <p className="step-actor">Approver: <strong>Lakshit Bhutani (BU Lead)</strong></p>
                </div>
              </div>

              {/* Step 3: Subscription Manager Review */}
              <div className={`timeline-step ${getStepStatusClass(3)}`}>
                <div className="step-left">
                  {getStepIcon(3)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 3: Subscription Manager Review</h4>
                    <span className={`badge-status-timeline ${getStepStatusClass(3) === 'active-pulsing' ? 'pending' : getStepStatusClass(3) === 'completed' ? 'completed' : 'future'}`}>
                      {getStepStatusClass(3) === 'active-pulsing' ? 'In Review' : getStepStatusClass(3) === 'completed' ? 'Approved' : 'Future'}
                    </span>
                  </div>
                  <p className="step-actor">Approver: <strong>Dhruket Patel (Subscription Manager)</strong></p>
                </div>
              </div>

              {/* Step 4: Finance Lead Review */}
              <div className={`timeline-step ${getStepStatusClass(4)}`}>
                <div className="step-left">
                  {getStepIcon(4)}
                  <div className="vertical-line-connector"></div>
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 4: Finance Lead Review</h4>
                    <span className={`badge-status-timeline ${getStepStatusClass(4) === 'active-pulsing' ? 'pending' : getStepStatusClass(4) === 'completed' ? 'completed' : 'future'}`}>
                      {getStepStatusClass(4) === 'active-pulsing' ? 'In Review' : getStepStatusClass(4) === 'completed' ? 'Approved' : 'Future'}
                    </span>
                  </div>
                  <p className="step-actor">Approver: <strong>Finance Lead</strong></p>
                </div>
              </div>

              {/* Step 5: Activation */}
              <div className={`timeline-step ${getStepStatusClass(5)}`}>
                <div className="step-left">
                  {getStepIcon(5)}
                </div>
                <div className="step-right">
                  <div className="step-header">
                    <h4>Step 5: Subscription Activation</h4>
                    <span className={`badge-status-timeline ${getStepStatusClass(5) === 'active-pulsing' ? 'pending' : getStepStatusClass(5) === 'completed' ? 'completed' : 'future'}`}>
                      {getStepStatusClass(5) === 'active-pulsing' ? 'In Review' : getStepStatusClass(5) === 'completed' ? 'Approved' : 'Future'}
                    </span>
                  </div>
                  <p className="step-actor">Responsible: <strong>Dhruket Patel (Subscription Manager)</strong></p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── My Requests Page ─────────────────────────────────────────────────────────
type StatusFilter = 'Pending' | 'Approved' | 'Rejected' | 'All';

const STATUS_CHIPS: { label: string; value: StatusFilter }[] = [
  { label: 'Pending', value: 'Pending' },
  { label: 'Approved', value: 'Approved' },
  { label: 'Rejected', value: 'Rejected' },
  { label: 'All Requests', value: 'All' },
];

export const BUMyRequestsPage: React.FC = () => {
  const [selectedReq, setSelectedReq] = useState<BURequest | null>(null);
  const [activeStatus, setActiveStatus] = useState<StatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewRequest, setShowNewRequest] = useState(false);

  const statusCounts = useMemo(() => ({
    Pending: mockBURequests.filter(r => r.status.startsWith('Pending')).length,
    Approved: mockBURequests.filter(r => r.status === 'Approved' || r.status === 'Active').length,
    Rejected: mockBURequests.filter(r => r.status === 'Rejected').length,
    All: mockBURequests.length,
  }), []);

  const filteredRequests = useMemo(() => {
    let data = [...mockBURequests];
    if (activeStatus === 'Pending') data = data.filter(r => r.status.startsWith('Pending'));
    else if (activeStatus === 'Approved') data = data.filter(r => r.status === 'Approved' || r.status === 'Active');
    else if (activeStatus === 'Rejected') data = data.filter(r => r.status === 'Rejected');
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(r =>
        r.toolName.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }
    return data;
  }, [activeStatus, searchQuery]);

  const totalCost = mockBURequests.reduce((sum, r) => sum + r.cost, 0);

  const kpis: KPIItem[] = [
    { title: 'Pending Requests', value: String(statusCounts.Pending), trend: 'Awaiting approval', trendType: 'warning', trendIcon: null, icon: Clock, colorClass: 'kpi-icon-orange' },
    { title: 'Total Requests', value: String(statusCounts.All), trend: 'All time', trendType: 'neutral', trendIcon: null, icon: GitPullRequest, colorClass: 'kpi-icon-blue' },
    { title: 'Total Spend Requested', value: `$${totalCost.toLocaleString()}`, trend: 'Across all requests', trendType: 'neutral', trendIcon: null, icon: DollarSign, colorClass: 'kpi-icon-green' },
  ];

  return (
    <div className="dashboard-content compact-layout">
      <div className="requests-table-container">
        {/* KPI Cards */}
        <KPICards data={kpis} />

        {/* Unified toolbar: chips + search + New Request btn */}
        <div className="table-toolbar-unified">
          <div className="status-chips">
            {STATUS_CHIPS.map(chip => (
              <button
                key={chip.value}
                className={`status-chip ${activeStatus === chip.value ? 'active' : ''}`}
                onClick={() => setActiveStatus(chip.value)}
              >
                {chip.label}
                <span className="chip-count">{statusCounts[chip.value]}</span>
              </button>
            ))}
          </div>
          <div className="toolbar-right">
            <div className="search-input-wrapper">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search by tool or request ID..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button className="search-clear-btn" onClick={() => setSearchQuery('')}><X size={14} /></button>
              )}
            </div>
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap', height: '36px' }} onClick={() => setShowNewRequest(true)}>
              <Plus size={15} /> New Request
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Tool Name <ArrowUpDown size={12} style={{ opacity: 0.4 }} /></th>
                <th>Status</th>
                <th>Category</th>
                <th>Department</th>
                <th>Billing</th>
                <th className="text-right">Total Cost ($)</th>
                <th>Submitted Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length > 0 ? (
                filteredRequests.map(req => (
                  <tr key={req.id} onClick={() => setSelectedReq(req)} style={{ cursor: 'pointer' }}>
                    <td className="cell-id">{req.id}</td>
                    <td className="cell-tool">{req.toolName}</td>
                    <td><span className={STATUS_COLORS[req.status] ?? 'status-pill'}>{req.status}</span></td>
                    <td className="cell-dept">{req.category}</td>
                    <td className="cell-dept">{req.department}</td>
                    <td style={{ color: '#6B7280', fontSize: '0.8125rem' }}>{req.billingCycle}</td>
                    <td className="text-right cell-cost">${req.cost.toLocaleString()}</td>
                    <td className="cell-date">{req.submittedDate}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={8} className="empty-state">No requests found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showNewRequest && <NewRequestModal onClose={() => setShowNewRequest(false)} />}
      {selectedReq && <BURequestDetailModal req={selectedReq} onClose={() => setSelectedReq(null)} />}
    </div>
  );
};
