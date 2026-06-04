import React from 'react';
import './RequestTable.css';

interface RequestTableProps {
  userEmail: string;
}

export const RequestTable: React.FC<RequestTableProps> = ({ userEmail: _userEmail }) => {
  // Placeholder data – in a real app this would be filtered mockRequests
  const requests = [
    { id: 'REQ-001', tool: 'Analytics Pro', date: '2024-09-01', status: 'Pending', cost: '$1200' },
    { id: 'REQ-002', tool: 'CRM Suite', date: '2024-08-15', status: 'Approved', cost: '$800' },
  ];

  return (
    <div className="request-table-wrapper">
      <h3>My Requests</h3>
      <table className="request-table">
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Tool Name</th>
            <th>Submitted Date</th>
            <th>Status</th>
            <th>Total Cost</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.tool}</td>
              <td>{r.date}</td>
              <td>{r.status}</td>
              <td>{r.cost}</td>
              <td>
                <button className="btn-primary btn-xs">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
