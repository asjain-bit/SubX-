import React, { useState } from 'react';
import './SpendTrend.css';

const allMonths = [
  { label: 'Nov', value: 12200 },
  { label: 'Dec', value: 14800 },
  { label: 'Jan', value: 13500 },
  { label: 'Feb', value: 15300 },
  { label: 'Mar', value: 16100 },
  { label: 'Apr', value: 18400 },
];

const RANGE_OPTIONS = [
  { label: '2M', count: 2 },
  { label: '3M', count: 3 },
  { label: '4M', count: 4 },
  { label: '6M', count: 6 },
];

export const SpendTrend: React.FC = () => {
  const [range, setRange] = useState(6);
  const months = allMonths.slice(-range);

  const maxVal = Math.max(...months.map(m => m.value));
  const minVal = Math.min(...months.map(m => m.value));
  const dataRange = maxVal - minVal || 1;
  const chartHeight = 100;
  const padding = 15;

  const points = months.map((m, i) => {
    const x = months.length === 1 ? 50 : (i / (months.length - 1)) * 100;
    const y = chartHeight - padding - ((m.value - minVal) / dataRange) * (chartHeight - padding * 2);
    return { x, y, ...m };
  });

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaD = pathD + ` L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

  return (
    <div className="card spend-trend-container">
      {/* Range Selector */}
      <div className="spend-range-selector">
        {RANGE_OPTIONS.map(opt => (
          <button
            key={opt.label}
            className={`range-btn ${range === opt.count ? 'active' : ''}`}
            onClick={() => setRange(opt.count)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="spend-chart">
        <svg viewBox={`0 0 100 ${chartHeight}`} preserveAspectRatio="none" className="trend-svg">
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary-color, #E94C17)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--primary-color, #E94C17)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaD} fill="url(#areaGradient)" />
          <path d={pathD} fill="none" stroke="var(--primary-color, #E94C17)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="2" fill="#FFFFFF" stroke="var(--primary-color, #E94C17)" strokeWidth="1.2" />
          ))}
        </svg>
      </div>

      <div className="spend-labels">
        {months.map((m) => (
          <div key={m.label} className="spend-label-item">
            <span className="spend-month">{m.label}</span>
            <span className="spend-value">${(m.value / 1000).toFixed(1)}k</span>
          </div>
        ))}
      </div>
    </div>
  );
};
