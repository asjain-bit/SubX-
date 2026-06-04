import React from 'react';
import { RequestsTable } from '../components/RequestsTable';
import { KPICards, type KPIItem } from '../components/KPICards';
import { Clock, DollarSign, GitPullRequest } from 'lucide-react';

const requestKpis: KPIItem[] = [
  {
    title: 'Awaiting Approval',
    value: '8',
    trend: 'Needs attention',
    trendType: 'warning',
    trendIcon: null,
    icon: Clock,
    colorClass: 'kpi-icon-orange'
  },
  {
    title: 'Total Requests This Month',
    value: '42',
    trend: '+12% from last month',
    trendType: 'success',
    trendIcon: null,
    icon: GitPullRequest,
    colorClass: 'kpi-icon-blue'
  },
  {
    title: 'Total Monthly Spend',
    value: '$12,400',
    trend: '+8% from last month',
    trendType: 'warning',
    trendIcon: null,
    icon: DollarSign,
    colorClass: 'kpi-icon-green'
  }
];

export const RequestsPage: React.FC = () => {
  return (
    <div className="dashboard-content compact-layout">
      <div className="section-container">
        <div className="section-header-row">
          <h3>My Requests</h3>
        </div>
        <RequestsTable>
          <KPICards data={requestKpis} />
        </RequestsTable>
      </div>
    </div>
  );
};
