import React, { useState, useMemo } from 'react';
import { ArrowUpDown, Search, ChevronDown, ChevronUp, X } from 'lucide-react';
import { mockRequests } from '../data/mockRequests';
import type { DetailedRequest } from '../data/mockRequests';
import { RequestDetailModal } from './RequestDetailModal';
import { useAuth } from '../context/AuthContext';
import './RequestsTable.css';

type StatusFilter = 'New' | 'Approved' | 'Rejected' | 'All';

const STATUS_CHIPS: { label: string; value: StatusFilter }[] = [
  { label: 'New', value: 'New' },
  { label: 'Approved', value: 'Approved' },
  { label: 'Rejected', value: 'Rejected' },
  { label: 'All Requests', value: 'All' },
];

interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

export const RequestsTable: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DetailedRequest[]>(mockRequests);
  const [activeStatus, setActiveStatus] = useState<StatusFilter>('New');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'requestedDate', direction: 'desc' });
  const [selectedRequest, setSelectedRequest] = useState<DetailedRequest | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Advanced filters
  const [filterDepartment, setFilterDepartment] = useState('');
  const [filterToolName, setFilterToolName] = useState('');

  const departments = useMemo(() => {
    const set = new Set(mockRequests.map(r => r.department));
    return Array.from(set).sort();
  }, []);

  // Status counts
  const statusCounts = useMemo(() => {
    const isNew = (r: DetailedRequest) => {
      if (user?.role === 'BU Lead') return r.status === 'Pending - BU Lead';
      if (user?.role === 'Subscription Manager') return r.status === 'Pending - Subscription Manager';
      if (user?.role === 'Finance Lead') return r.status === 'Pending - Finance';
      return r.status.startsWith('Pending');
    };

    const isApproved = (r: DetailedRequest) => {
      if (r.status === 'Active') return true;
      if (user?.role === 'BU Lead') return r.status !== 'Pending - BU Lead' && !r.status.startsWith('Rejected');
      if (user?.role === 'Subscription Manager') return r.status !== 'Pending - Subscription Manager' && r.status !== 'Pending - BU Lead' && !r.status.startsWith('Rejected');
      if (user?.role === 'Finance Lead') return r.status !== 'Pending - Finance' && r.status !== 'Pending - Subscription Manager' && r.status !== 'Pending - BU Lead' && !r.status.startsWith('Rejected');
      return false;
    };

    const isRejected = (r: DetailedRequest) => r.status.startsWith('Rejected');

    const newCount = requests.filter(isNew).length;
    const approvedCount = requests.filter(isApproved).length;
    const rejectedCount = requests.filter(isRejected).length;

    return { New: newCount, Approved: approvedCount, Rejected: rejectedCount, All: requests.length };
  }, [requests, user]);

  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const filteredData = useMemo(() => {
    let data = [...requests];

    // Status chip filter
    if (activeStatus === 'New') {
      if (user?.role === 'BU Lead') {
        data = data.filter(r => r.status === 'Pending - BU Lead');
      } else if (user?.role === 'Subscription Manager') {
        data = data.filter(r => r.status === 'Pending - Subscription Manager');
      } else if (user?.role === 'Finance Lead') {
        data = data.filter(r => r.status === 'Pending - Finance');
      } else {
        data = data.filter(r => r.status.startsWith('Pending'));
      }
    } else if (activeStatus === 'Approved') {
      data = data.filter(r => {
        if (r.status === 'Active') return true;
        if (user?.role === 'BU Lead') return r.status !== 'Pending - BU Lead' && !r.status.startsWith('Rejected');
        if (user?.role === 'Subscription Manager') return r.status !== 'Pending - Subscription Manager' && r.status !== 'Pending - BU Lead' && !r.status.startsWith('Rejected');
        if (user?.role === 'Finance Lead') return r.status !== 'Pending - Finance' && r.status !== 'Pending - Subscription Manager' && r.status !== 'Pending - BU Lead' && !r.status.startsWith('Rejected');
        return false;
      });
    } else if (activeStatus === 'Rejected') {
      data = data.filter(r => r.status.startsWith('Rejected'));
    }
    // 'All' shows everything

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(r =>
        r.toolName.toLowerCase().includes(q) ||
        r.requesterName.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q)
      );
    }

    // Advanced filters
    if (filterDepartment) data = data.filter(r => r.department === filterDepartment);
    if (filterToolName) {
      const q = filterToolName.toLowerCase();
      data = data.filter(r => r.toolName.toLowerCase().includes(q));
    }

    // Sorting
    data.sort((a, b) => {
      let aVal: string | number = '';
      let bVal: string | number = '';
      switch (sortConfig.key) {
        case 'totalCostUSD': aVal = a.totalCostUSD; bVal = b.totalCostUSD; break;
        case 'requestedDate': aVal = a.requestedDate; bVal = b.requestedDate; break;
        case 'toolName': aVal = a.toolName; bVal = b.toolName; break;
        case 'requesterName': aVal = a.requesterName; bVal = b.requesterName; break;
        default: aVal = (a as any)[sortConfig.key]; bVal = (b as any)[sortConfig.key];
      }
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return data;
  }, [activeStatus, searchQuery, sortConfig, filterDepartment, filterToolName]);

  const clearFilters = () => {
    setFilterDepartment('');
    setFilterToolName('');
  };

  const hasActiveFilters = filterDepartment || filterToolName;

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSLAStatus = (request: DetailedRequest) => {
    let label = request.status.replace('Pending - ', 'Pending ');
    if (label === 'Pending Subscription Manager') label = 'Pending SM';
    
    let pillClass = 'status-pill pending';
    if (request.status === 'Active') pillClass = 'status-pill active';
    else if (request.status.startsWith('Rejected')) pillClass = 'status-pill closed';
    else if (request.status === 'Pending - Activation') pillClass = 'status-pill uploaded';

    return <span className={pillClass}>{label}</span>;
  };

  return (
    <div className="requests-table-container">
      {/* KPI Cards or other content passed via children */}
      {children}

      {/* Unified Toolbar: Chips + Search + Filters */}
      <div className="table-toolbar-unified">
        <div className="status-chips">
          {STATUS_CHIPS.map(chip => (
            <button
              key={chip.value}
              className={`status-chip ${activeStatus === chip.value ? 'active' : ''}`}
              onClick={() => { setActiveStatus(chip.value); setCurrentPage(1); }}
            >
              {chip.label}
              <span className="chip-count">{statusCounts[chip.value]}</span>
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            />
            {searchQuery && (
              <button className="search-clear-btn" onClick={() => { setSearchQuery(''); setCurrentPage(1); }}>
                <X size={14} />
              </button>
            )}
          </div>

          <button
            className={`filter-toggle ${filtersOpen ? 'active' : ''} ${hasActiveFilters ? 'has-filters' : ''}`}
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            Filters {hasActiveFilters && <span className="filter-dot" />}
            {filtersOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {/* Collapsible Filters */}
      {filtersOpen && (
        <div className="advanced-filters">
          <div className="filter-group">
            <label>Department / Team</label>
            <select value={filterDepartment} onChange={e => { setFilterDepartment(e.target.value); setCurrentPage(1); }}>
              <option value="">All Departments</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label>Tool Name</label>
            <input
              type="text"
              placeholder="Filter by tool..."
              value={filterToolName}
              onChange={e => { setFilterToolName(e.target.value); setCurrentPage(1); }}
            />
          </div>
          {hasActiveFilters && (
            <button className="clear-filters-btn" onClick={() => { clearFilters(); setCurrentPage(1); }}>Clear All</button>
          )}
        </div>
      )}
      {/* Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th onClick={() => handleSort('toolName')} className="sortable">
                <div className="th-content">Tool Name <ArrowUpDown size={13} /></div>
              </th>
              <th>Status</th>
              <th onClick={() => handleSort('requesterName')} className="sortable">
                <div className="th-content">Requester Name <ArrowUpDown size={13} /></div>
              </th>
              <th>Department / Team</th>
              <th onClick={() => handleSort('totalCostUSD')} className="sortable text-right">
                <div className="th-content justify-end">Total Cost ($) <ArrowUpDown size={13} /></div>
              </th>
              <th>Approver</th>
              <th onClick={() => handleSort('requestedDate')} className="sortable">
                <div className="th-content">Requested Date <ArrowUpDown size={13} /></div>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((request) => (
                <tr key={request.id} onClick={() => setSelectedRequest(request)}>
                  <td className="cell-id">{request.id}</td>
                  <td className="cell-tool">{request.toolName}</td>
                  <td className="cell-sla">{renderSLAStatus(request)}</td>
                  <td className="cell-requester">{request.requesterName}</td>
                  <td className="cell-dept">{request.department}</td>
                  <td className="text-right cell-cost">
                    ${request.totalCostUSD.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                  </td>
                  <td className="cell-approver">{request.approver}</td>
                  <td className="cell-date">{request.requestedDate}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="empty-state">No requests found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button 
            disabled={currentPage === 1} 
            onClick={() => handlePageChange(currentPage - 1)}
            className="page-btn"
          >
            Previous
          </button>
          <span className="page-info">Page {currentPage} of {totalPages}</span>
          <button 
            disabled={currentPage === totalPages} 
            onClick={() => handlePageChange(currentPage + 1)}
            className="page-btn"
          >
            Next
          </button>
        </div>
      )}

      {selectedRequest ? (
        <RequestDetailModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onApprove={(id, costType, pmoCard, costAmount) => {
            const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
            setRequests(prev =>
              prev.map(r => {
                if (r.id === id) {
                  let nextStatus = r.status;
                  const newWorkflow = { ...r.approvalWorkflow };

                  if (user?.role === 'BU Lead' && r.status === 'Pending - BU Lead') {
                    nextStatus = 'Pending - Subscription Manager';
                    newWorkflow.step2 = {
                      status: 'Approved',
                      actorName: 'Lakshit Bhutani',
                      actionDate: timestamp,
                      comment: 'BU Approval granted.'
                    };
                    newWorkflow.step3 = { status: 'Your action needed', actorName: 'Awaiting' };
                  } else if (
                    user?.role === 'Subscription Manager' &&
                    r.status === 'Pending - Subscription Manager'
                  ) {
                    nextStatus = 'Pending - Finance';
                    newWorkflow.step3 = {
                      status: 'Approved',
                      actorName: 'Dhruket Patel',
                      actionDate: timestamp,
                      costType,
                      pmoCard,
                      costAmount
                    };
                    newWorkflow.step4 = { status: 'Your action needed', actorName: 'Awaiting' };
                  } else if (user?.role === 'Finance Lead' && r.status === 'Pending - Finance') {
                    nextStatus = 'Pending - Activation';
                    newWorkflow.step4 = {
                      status: 'Approved',
                      actorName: 'Finance Lead',
                      actionDate: timestamp,
                      moneyLoadedConfirmed: true
                    };
                    newWorkflow.step5 = { status: 'Your action needed', actorName: 'Awaiting' };
                  }

                  return {
                    ...r,
                    status: nextStatus,
                    costType: costType || r.costType,
                    pmoCard: pmoCard || r.pmoCard,
                    approvalWorkflow: newWorkflow
                  };
                }
                return r;
              })
            );
            setSelectedRequest(null);
          }}
          onDecline={(id, reason, comment) => {
            const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
            setRequests(prev =>
              prev.map(r => {
                if (r.id === id) {
                  let nextStatus = r.status;
                  const newWorkflow = { ...r.approvalWorkflow };

                  if (user?.role === 'BU Lead') {
                    nextStatus = 'Rejected - BU Lead';
                    newWorkflow.step2 = {
                      status: 'Rejected',
                      actorName: 'Lakshit Bhutani',
                      actionDate: timestamp,
                      rejectionReason: reason,
                      comment
                    };
                  } else if (user?.role === 'Subscription Manager') {
                    nextStatus = 'Rejected - SM';
                    newWorkflow.step3 = {
                      status: 'Rejected',
                      actorName: 'Dhruket Patel',
                      actionDate: timestamp,
                      rejectionReason: reason,
                      comment
                    };
                  } else if (user?.role === 'Finance Lead') {
                    nextStatus = 'Rejected - Finance';
                    newWorkflow.step4 = {
                      status: 'Rejected',
                      actorName: 'Finance Lead',
                      actionDate: timestamp,
                      rejectionReason: reason,
                      comment
                    };
                  }

                  return {
                    ...r,
                    status: nextStatus,
                    approvalWorkflow: newWorkflow
                  };
                }
                return r;
              })
            );
            setSelectedRequest(null);
          }}
          onActivate={(id) => {
            const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16);
            setRequests(prev =>
              prev.map(r => {
                if (r.id === id) {
                  const newWorkflow = { ...r.approvalWorkflow };
                  newWorkflow.step5 = {
                    status: 'Approved',
                    actorName: 'Dhruket Patel',
                    actionDate: timestamp,
                    activationDate: timestamp.substring(0, 10)
                  };

                  // Put activated request to local storage so Subscriptions page gets it!
                  const newSub = {
                    id: `SUB-${r.id.split('-').pop()}`,
                    toolName: r.toolName,
                    owner: r.requesterName,
                    team: r.department,
                    startDate: timestamp.substring(0, 10),
                    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().substring(0, 10),
                    cost: r.totalCostUSD,
                    billingFrequency: 'Annual',
                    status: 'Active'
                  };
                  try {
                    const existing = localStorage.getItem('subx_subscriptions');
                    const currentSubs = existing ? JSON.parse(existing) : [];
                    localStorage.setItem('subx_subscriptions', JSON.stringify([...currentSubs, newSub]));
                  } catch (e) {
                    console.error(e);
                  }

                  return {
                    ...r,
                    status: 'Active',
                    approvalWorkflow: newWorkflow
                  };
                }
                return r;
              })
            );
            setSelectedRequest(null);
          }}
        />
      ) : null}
    </div>
  );
};
