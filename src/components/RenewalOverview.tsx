import React from 'react';
import './SummaryList.css';

const renewalItems = [
  { tool: 'Figma Organization', cost: '$360/mo', daysLeft: '5 days' },
  { tool: 'Datadog Pro', cost: '$690/mo', daysLeft: '12 days' },
  { tool: 'Postman Enterprise', cost: '$540/mo', daysLeft: '22 days' },
];

export const RenewalOverview: React.FC = () => {
  return (
    <div className="card summary-list-container">
      <div className="summary-items">
        {renewalItems.map((item, i) => (
          <div key={i} className="summary-item">
            <div className="summary-item-info">
              <span className="summary-tool">{item.tool}</span>
              <span className="summary-timeline">Expires in {item.daysLeft}</span>
            </div>
            <span className="summary-cost">{item.cost}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
