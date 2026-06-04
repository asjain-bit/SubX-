import React from 'react';
import './SummaryList.css';

const expiringItems = [
  { tool: 'Datadog Pro', daysLeft: 5 },
  { tool: 'Postman Enterprise', daysLeft: 12 },
  { tool: 'Miro Business', daysLeft: 22 },
];

export const ExpiringSoon: React.FC = () => {
  return (
    <div className="card summary-list-container">
      <div className="summary-items">
        {expiringItems.map((item, i) => (
          <div key={i} className="summary-item">
            <div className="summary-item-info">
              <span className="summary-tool">{item.tool}</span>
              <span className="summary-timeline">Expires in {item.daysLeft} days</span>
            </div>
            <span className="status-pill expiring">Expiring</span>
          </div>
        ))}
      </div>
    </div>
  );
};
