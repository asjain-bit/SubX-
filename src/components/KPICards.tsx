import React from 'react';
import { ArrowUp, Clock, AlertTriangle, Layers, Zap, ShieldAlert, RefreshCcw } from 'lucide-react';
import './KPICards.css';

export interface KPIItem {
  title: string;
  value: string;
  trend: string;
  trendType: 'success' | 'warning' | 'danger' | 'neutral';
  trendIcon: React.ElementType | null;
  icon: React.ElementType;
  colorClass: string;
}

const defaultKpis: KPIItem[] = [
  { 
    title: 'Total Subscriptions', 
    value: '1,248', 
    trend: '+12 this week', 
    trendType: 'success', 
    trendIcon: ArrowUp,
    icon: Layers,
    colorClass: 'kpi-icon-blue'
  },
  { 
    title: 'Active', 
    value: '1,180', 
    trend: '94.5% of total', 
    trendType: 'neutral',
    trendIcon: null,
    icon: Zap,
    colorClass: 'kpi-icon-green'
  },
  { 
    title: 'Pending Requests', 
    value: '42', 
    trend: '+5 since yesterday', 
    trendType: 'warning', 
    trendIcon: ArrowUp,
    icon: Clock,
    colorClass: 'kpi-icon-orange'
  },
  { 
    title: 'SLA At Risk', 
    value: '8', 
    trend: '< 4hrs remaining', 
    trendType: 'warning', 
    trendIcon: Clock,
    icon: AlertTriangle,
    colorClass: 'kpi-icon-orange'
  },
  { 
    title: 'SLA Breached', 
    value: '3', 
    trend: 'Requires action', 
    trendType: 'danger', 
    trendIcon: AlertTriangle,
    icon: ShieldAlert,
    colorClass: 'kpi-icon-red'
  },
  { 
    title: 'Upcoming Renewals', 
    value: '24', 
    trend: 'Next 30 days', 
    trendType: 'neutral',
    trendIcon: null,
    icon: RefreshCcw,
    colorClass: 'kpi-icon-purple'
  }
];

interface KPICardsProps {
  data?: KPIItem[];
}

export const KPICards: React.FC<KPICardsProps> = ({ data }) => {
  const kpisToDisplay = data || defaultKpis;
  return (
    <div className="kpi-container flex justify-between gap-4">
      {kpisToDisplay.map((kpi, index) => {
        const MainIcon = kpi.icon;
        return (
          <div key={index} className="card kpi-card">
            <div className="kpi-top-row">
              <div className="kpi-body">
                <p className="kpi-value">{kpi.value}</p>
                <h3 className="kpi-title">{kpi.title}</h3>
              </div>
              <div className={`kpi-icon-plain ${kpi.colorClass}`}>
                <MainIcon size={28} />
              </div>
            </div>
            
            <div className={`kpi-subtext ${kpi.trendType === 'danger' ? 'text-danger' : kpi.trendType === 'warning' ? 'text-warning' : 'text-neutral'}`}>
              {kpi.trend}
            </div>
          </div>
        );
      })}
    </div>
  );
};
