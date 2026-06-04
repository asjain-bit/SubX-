import React from 'react';
import './SummaryList.css';

const renewalRequests = [
  { tool: 'Intercom', requestedBy: 'Sarah A.', status: 'Pending', date: '2024-04-18' },
  { tool: 'Adobe CC', requestedBy: 'Mark T.', status: 'Approved', date: '2024-04-15' },
];

export const RenewalRequests: React.FC = () => {
  return (
    <div className="card summary-list-container">
      <div className="summary-items">
        {renewalRequests.map((req, i) => (
          <div key={i} className="summary-item">
            <div className="summary-item-info">
              <span className="summary-tool">{req.tool}</span>
              <span className="summary-timeline">Requested by {req.requestedBy} • {req.date}</span>
            </div>
            <div className="summary-meta-right">
              <span className={`status-pill ${req.status.toLowerCase()}`}>{req.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
