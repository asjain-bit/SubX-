import React from 'react';
import { KPICards } from '../components/KPICards';
import type { KPIItem } from '../components/KPICards';
import { ActionCenter } from '../components/ActionCenter';
import { SpendTrend } from '../components/SpendTrend';
import { ExpiringSoon } from '../components/ExpiringSoon';
import { AlertCircle, Clock, DollarSign, ArrowRight, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const dashboardKpis: KPIItem[] = [
  {
    title: 'Action Required',
    value: '12',
    trend: '5 approvals · 3 payments pending',
    trendType: 'warning',
    trendIcon: null,
    icon: AlertCircle,
    colorClass: 'kpi-icon-orange'
  },
  {
    title: 'Pending Requests',
    value: '8',
    trend: '+3 since yesterday',
    trendType: 'warning',
    trendIcon: null,
    icon: Clock,
    colorClass: 'kpi-icon-red'
  },
  {
    title: 'Monthly Spend',
    value: '$18,400',
    trend: '↑ 20% from last month',
    trendType: 'warning',
    trendIcon: null,
    icon: DollarSign,
    colorClass: 'kpi-icon-green'
  }
];

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const kpis = React.useMemo(() => {
    const list = [...dashboardKpis];
    if (user?.role === 'Subscription Manager') {
      list[0] = {
        ...list[0],
        trend: '5 req. approved from BU awaiting response'
      };
    } else if (user?.role === 'Finance Lead') {
      list[0] = {
        ...list[0],
        trend: '2 req. approved from subscription manager requiring action'
      };
    } else if (user?.role === 'BU Lead') {
      list[0] = {
        ...list[0],
        trend: '5 approvals'
      };
    }
    return list;
  }, [user]);
  
  return (
    <div className="dashboard-content compact-layout">
      {/* 0. Header with Search */}
      <div className="section-header-row" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#111827' }}>Dashboard Overview</h2>
        <div className="search-bar-dashboard">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search insights, tools, or requests..." />
        </div>
      </div>

      {/* 1. KPI Cards */}
      <KPICards data={kpis} />

      {/* 2. Action Required + Spend Trend */}
      <div className="dashboard-grid-2col">
        <div className="section-container">
          <div className="section-header-row">
            <h3>Action Required</h3>
            <a href="/requests" className="view-all-link">View All Requests <ArrowRight size={14} /></a>
          </div>
          <ActionCenter />
        </div>
        <div className="section-container">
          <div className="section-header-row">
            <h3>Spend Trend</h3>
            <span className="section-period">Last 6 months</span>
          </div>
          <SpendTrend />
        </div>
      </div>

      {/* 3. Subscription Overview + Invoices Overview (Shown ONLY to Finance Lead) */}
      {user?.role === 'Finance Lead' && (
        <div className="dashboard-grid-2col">
          <div className="section-container">
            <div className="section-header-row">
              <h3>Subscription Overview</h3>
              <a href="/subscriptions" className="view-all-link">View Subscriptions <ArrowRight size={14} /></a>
            </div>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Req. ID</th>
                    <th>Subscription Name</th>
                    <th>Amount</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="cell-id">SUB-REQ-0003</td>
                    <td className="cell-tool">Jira Premium</td>
                    <td className="cell-cost">$640</td>
                    <td>12 Months</td>
                  </tr>
                  <tr>
                    <td className="cell-id">SUB-REQ-0008</td>
                    <td className="cell-tool">Salesforce Enterprise</td>
                    <td className="cell-cost">$2,250</td>
                    <td>12 Months</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="section-container">
            <div className="section-header-row">
              <h3>Invoices Overview</h3>
              <a href="/invoices" className="view-all-link">View Invoices <ArrowRight size={14} /></a>
            </div>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Req. ID</th>
                    <th>Validated Invoices</th>
                    <th>Pending Invoice</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="cell-id">SUB-REQ-0002</td>
                    <td>GitHub Copilot (INV-002)</td>
                    <td><span className="text-gray-400">—</span></td>
                  </tr>
                  <tr>
                    <td className="cell-id">SUB-REQ-0003</td>
                    <td><span className="text-gray-400">—</span></td>
                    <td>Slack Enterprise (INV-003)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. Expiring Soon (Hidden for Finance Lead, Full Width) */}
      {user?.role !== 'Finance Lead' && (
        <div className="section-container">
          <div className="section-header-row">
            <h3>Expiring Soon</h3>
          </div>
          <ExpiringSoon />
        </div>
      )}

    </div>
  );
};
