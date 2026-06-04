import React from 'react';
import { useAuth } from '../context/AuthContext';
import { mockRequests } from '../data/mockRequests';
import './ActionCenter.css';





export const ActionCenter: React.FC = () => {
  const { user } = useAuth();

  const pendingRequests = React.useMemo(() => {
    if (user?.role === 'BU Lead') {
      return mockRequests.filter(req => req.status === 'Pending - BU Lead' && req.slaResponsible === 'BU Lead');
    } else if (user?.role === 'Subscription Manager') {
      // Show requests pending Subscription Manager approval
      return mockRequests.filter(req => req.status === 'Pending - Subscription Manager');
    } else if (user?.role === 'Finance Lead') {
      // Show requests pending Finance Lead review
      return mockRequests.filter(req => req.status === 'Pending - Finance');
    }
    return mockRequests.filter(req => req.status === 'Pending - BU Lead');
  }, [user]);

  return (
    <div className="card action-center-container" style={{ padding: 0, overflow: 'hidden' }}>
      <table className="data-table" style={{ width: '100%', margin: 0 }}>
        <thead>
          <tr>
            <th>Req ID</th>
            <th>Tool Name</th>
            <th>Req Name</th>
            <th style={{ textAlign: 'right' }}>Total Cost (USD)</th>
          </tr>
        </thead>
        <tbody>
          {pendingRequests.map(req => (
            <tr key={req.id}>
              <td className="font-medium">{req.id}</td>
              <td>{req.toolName}</td>
              <td className="text-gray-500">{req.requesterName}</td>
              <td style={{ textAlign: 'right', fontWeight: 600 }}>
                ${req.totalCostUSD.toLocaleString()}
              </td>
            </tr>
          ))}
          {pendingRequests.length === 0 && (
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#6B7280' }}>
                No pending requests requiring your action.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
