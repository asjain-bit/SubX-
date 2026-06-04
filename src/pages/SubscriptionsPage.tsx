import React, { useState, useMemo } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { mockSubscriptions } from '../data/mockSubscriptions';
import type { Subscription } from '../data/mockSubscriptions';
/* SUBX COMMENTED MODULES: Renewals imports
import type { Renewal } from '../data/mockSubscriptions';
*/
/* SUBX COMMENTED MODULES: Renewals imports
import { mockRenewals } from '../data/mockSubscriptions';
import { RenewalDetailModal } from '../components/RenewalDetailModal';
*/
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './SubscriptionsPage.css';

type TabType = 'subscriptions' | 'renewals';

export const SubscriptionsPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const activeTab: TabType = 'subscriptions';
  const [searchQuery, setSearchQuery] = useState('');
  const [subFilter, setSubFilter] = useState('All');
  
  // Local state for subscriptions to handle termination action
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions);
  /* SUBX COMMENTED MODULES: Renewals state
  const [renewals, setRenewals] = useState<Renewal[]>(mockRenewals);
  const [selectedRenewal, setSelectedRenewal] = useState<Renewal | null>(null);
  */

  const handleTerminateSubscription = (id: string) => {
    setSubscriptions(prev => prev.map(sub => sub.id === id ? { ...sub, status: 'Terminated' } as Subscription : sub));
    addToast(`Pemo card removed and subscription ${id} marked as Terminated!`, 'success');
  };

  const filteredSubscriptions = useMemo(() => {
    let data = [...subscriptions];

    // BU Member only sees their own subscriptions (all statuses)
    if (user?.role === 'BU Member') {
      data = data.filter(s => s.owner === user.name || s.owner === user.email);
      // No filter on Expiring Soon for BU members
    } else {
      // Other roles: exclude Expiring Soon
      data = data.filter(s => s.status !== 'Expiring Soon');
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(s => s.toolName.toLowerCase().includes(q) || s.owner.toLowerCase().includes(q));
    }
    if (subFilter !== 'All') {
      if (subFilter === 'Closed') {
        data = data.filter(s => s.status === 'Closed' || s.status === 'Terminated');
      } else {
        data = data.filter(s => s.status === subFilter);
      }
    }

    // SORTING: Active at top, Terminated/Closed at bottom
    data.sort((a, b) => {
      if (a.status === 'Active' && b.status !== 'Active') return -1;
      if (a.status !== 'Active' && b.status === 'Active') return 1;
      if ((a.status === 'Closed' || a.status === 'Terminated') && b.status !== 'Closed' && b.status !== 'Terminated') return 1;
      if ((b.status === 'Closed' || b.status === 'Terminated') && a.status !== 'Closed' && a.status !== 'Terminated') return -1;
      return 0;
    });

    return data;
  }, [searchQuery, subFilter, user, subscriptions]);

  /* SUBX COMMENTED MODULES: Renewals logic
  const filteredRenewals = useMemo(() => {
    let data = [...renewals];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(r => r.toolName.toLowerCase().includes(q) || r.owner.toLowerCase().includes(q));
    }
    
    // SORTING: Expired at the top, Expiring soon at the bottom
    data.sort((a, b) => {
      if (a.status === 'Expired' && b.status !== 'Expired') return -1;
      if (a.status !== 'Expired' && b.status === 'Expired') return 1;
      if (a.status === 'Expiring Soon' && b.status !== 'Expiring Soon') return 1;
      if (a.status !== 'Expiring Soon' && b.status === 'Expiring Soon') return -1;
      return 0;
    });
    
    return data;
  }, [searchQuery, renewals]);
  */

  return (
    <div className="dashboard-content compact-layout">
      {/* Separated Heading */}
      <div className="section-header-row" style={{ marginBottom: '0.5rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>
          Subscriptions
        </h3>
      </div>

      {/* SUBX COMMENTED MODULES: Subscriptions Tab Row - hidden for all roles
      <div className="tabs-row-container" style={{ marginBottom: '0.75rem', display: 'flex', justifyContent: 'flex-start' }}>
        <div className="tabs-container" style={{ padding: 0, background: 'transparent', display: 'flex', gap: '1.5rem', borderBottom: '1px solid #E5E7EB', width: '100%', borderRadius: 0 }}>
          <button
            className={`tab-btn ${activeTab === 'subscriptions' ? 'active' : ''}`}
            onClick={() => setActiveTab('subscriptions')}
            style={{ padding: '0.5rem 0.25rem', fontSize: '0.875rem', fontWeight: 600, background: 'transparent', border: 'none', borderBottom: activeTab === 'subscriptions' ? '2px solid #E94C17' : '2px solid transparent', color: activeTab === 'subscriptions' ? '#E94C17' : '#6B7280', cursor: 'pointer', borderRadius: 0, marginBottom: '-1px', transition: 'all 0.15s' }}
          >
            Subscriptions
          </button>
        </div>
      </div>
      */}

      {/* Unified Toolbar Row placed above the table */}
      <div className="table-toolbar-unified" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {activeTab === 'subscriptions' ? (
            <div className="filter-chip-group" style={{ marginBottom: 0, display: 'flex', gap: '0.5rem' }}>
              {(user?.role === 'Subscription Manager'
                ? [
                    { label: 'All', value: 'All' },
                    { label: 'Active', value: 'Active' },
                    { label: 'Expired', value: 'Expired' },
                    { label: 'Terminated', value: 'Closed' },
                  ]
                : user?.role === 'BU Member'
                ? [
                    { label: 'All', value: 'All' },
                    { label: 'Active', value: 'Active' },
                    { label: 'Expiring Soon', value: 'Expiring Soon' },
                    { label: 'Expired', value: 'Expired' },
                    { label: 'Terminated', value: 'Closed' },
                  ]
                : [
                    { label: 'All', value: 'All' },
                    { label: 'Active', value: 'Active' },
                    { label: 'Terminated', value: 'Closed' },
                  ]
              ).map(chip => (
                <button 
                  key={chip.value}
                  className={`filter-chip ${subFilter === chip.value ? 'active' : ''}`}
                  onClick={() => setSubFilter(chip.value)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="filter-chip-group" style={{ marginBottom: 0, display: 'flex', gap: '0.5rem' }}>
              <span className="filter-chip active">All Renewals</span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="search-input-wrapper" style={{ width: '240px', margin: 0 }}>
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {user?.role !== 'BU Member' && (
            <>
              <button className="btn-secondary btn-compact" style={{ height: '38px', borderRadius: '12px', whiteSpace: 'nowrap' }}>
                <Filter size={14} /> Filters
              </button>
              <button className="btn-primary btn-compact" style={{ height: '38px', borderRadius: '12px', whiteSpace: 'nowrap' }} onClick={() => alert('Exporting data...')}>
                <Download size={14} /> Export
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content based on Tab */}
      <div className="tab-content">
        {activeTab === 'subscriptions' ? (
          <div className="subscription-tab">

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tool Name</th>
                    <th>Owner Name</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Cost (Year)</th>
                    <th>Billing</th>
                    <th>Status</th>
                    {user?.role === 'Subscription Manager' && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredSubscriptions.map(sub => (
                    <tr key={sub.id}>
                      <td className="cell-tool">{sub.toolName}</td>
                      <td>
                        {user?.role === 'BU Member' ? (
                          <span className="owner-name">{sub.owner}</span>
                        ) : (
                          <div className="owner-team">
                            <span className="owner-name">{sub.owner}</span>
                            <span className="team-name">{sub.team}</span>
                          </div>
                        )}
                      </td>
                      <td>{sub.startDate}</td>
                      <td>{sub.endDate}</td>
                      <td className="cell-cost">${sub.cost.toLocaleString()}</td>
                      <td>{sub.billingFrequency}</td>
                      <td>
                        <span className={`status-pill ${sub.status.toLowerCase().replace(' ', '-')}`}>
                          {sub.status === 'Closed' ? 'Terminated' : sub.status}
                        </span>
                      </td>
                      {user?.role === 'Subscription Manager' && (
                        <td>
                          {sub.status === 'Expired' && (
                            <button 
                              className="btn-primary btn-xs"
                              onClick={() => handleTerminateSubscription(sub.id)}
                            >
                              Mark as Terminated
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="renewal-tab">
            {/* SUBX COMMENTED MODULES: Renewals Tab Content */}
          </div>
        )}
      </div>

      {/* SUBX COMMENTED MODULES: Renewals Modal
      {selectedRenewal && (
        <RenewalDetailModal
          renewal={selectedRenewal}
          onClose={() => setSelectedRenewal(null)}
          onTerminate={(id) => {
            setRenewals(prev => prev.map(r => r.id === id ? { ...r, status: 'Expired', daysLeft: -999 } : r));
            addToast(`Pemo card removed and subscription ${id} marked as Terminated successfully!`, 'success');
            setSelectedRenewal(null);
          }}
        />
      )}
      */}
    </div>
  );
};
