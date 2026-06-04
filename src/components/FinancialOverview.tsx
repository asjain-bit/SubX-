import React from 'react';
import './SummaryList.css';

const financialItems = [
  { tool: 'ChatGPT Enterprise', cost: '$3,000', timeline: 'Payment in 5 days' },
  { tool: 'Snowflake Standard', cost: '$2,400', timeline: 'Payment in 12 days' },
  { tool: 'Slack Enterprise Grid', cost: '$2,250', timeline: 'Payment in 18 days' },
];

export const FinancialOverview: React.FC = () => {
  return (
    <div className="card summary-list-container">
      <div className="summary-items">
        {financialItems.map((item, i) => (
          <div key={i} className="summary-item">
            <div className="summary-item-info">
              <span className="summary-tool">{item.tool}</span>
              <span className="summary-timeline">{item.timeline}</span>
            </div>
            <span className="summary-cost">{item.cost}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
