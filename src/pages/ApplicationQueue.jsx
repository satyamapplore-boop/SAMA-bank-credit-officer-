import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { mockApplications, formatSAR } from '../data';

export default function ApplicationQueue() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [riskFilter, setRiskFilter] = useState('');
  const [isSLAFilter, setIsSLAFilter] = useState(false);
  const [sortBy, setSortBy] = useState('Amount');

  // Handle cross-page filtering from Dashboard
  useEffect(() => {
    if (location.state && location.state.filterType) {
      const { filterType, filterValue } = location.state;
      
      // Reset filters first
      setStatusFilter('');
      setRiskFilter('');
      setIsSLAFilter(false);

      if (filterType === 'status') setStatusFilter(filterValue);
      if (filterType === 'risk') setRiskFilter(filterValue);
      if (filterType === 'isSLA') setIsSLAFilter(true);
      
      // Clear location state to prevent sticky filters on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const filteredAndSortedApps = useMemo(() => {
    let apps = [...mockApplications];

    // Filter
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      apps = apps.filter(a => 
        a.companyName.toLowerCase().includes(lower) || 
        a.sector.toLowerCase().includes(lower)
      );
    }
    if (statusFilter) {
      apps = apps.filter(a => a.status === statusFilter);
    }
    if (riskFilter) {
      apps = apps.filter(a => a.riskTier === riskFilter);
    }
    if (isSLAFilter) {
      apps = apps.filter(a => a.isSLABreached);
    }

    // Sort
    apps.sort((a, b) => {
      if (sortBy === 'Amount') {
        return b.loanAmount - a.loanAmount;
      }
      if (sortBy === 'Risk') {
        const riskVal = { 'Low': 1, 'Medium': 2, 'High': 3 };
        return riskVal[b.riskTier] - riskVal[a.riskTier];
      }
      if (sortBy === 'Oldest') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      return 0;
    });

    return apps;
  }, [searchTerm, statusFilter, riskFilter, isSLAFilter, sortBy]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Approved': return 'text-status-approved bg-status-approved/10 border-status-approved/20';
      case 'Rejected': return 'text-status-rejected bg-status-rejected/10 border-status-rejected/20';
      case 'Referred': return 'text-status-referred bg-status-referred/10 border-status-referred/20';
      default: return 'text-status-pending bg-status-pending/10 border-status-pending/20';
    }
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Low': return 'text-status-approved bg-status-approved/10 border-status-approved/20';
      case 'Medium': return 'text-accent-gold bg-accent-gold/10 border-accent-gold/20';
      case 'High': return 'text-status-rejected bg-status-rejected/10 border-status-rejected/20';
      default: return 'text-neutral-secondary bg-neutral-bg border-neutral-border';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-text">Application Queue</h2>
          <p className="text-neutral-secondary">Review and process incoming facility requests</p>
        </div>
        {isSLAFilter && (
          <button 
            onClick={() => setIsSLAFilter(false)}
            className="text-xs px-3 py-1 bg-status-referred/10 text-status-referred font-bold rounded-full border border-status-referred/20"
          >
            Filter: SLA Breaches ✕
          </button>
        )}
      </div>

      <div className="card p-4 flex flex-col md:flex-row gap-4 items-end bg-white">
        <div className="w-full md:w-1/3">
          <label className="block text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-2">Search</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-neutral-secondary" />
            </div>
            <input 
              type="text" 
              placeholder="Search companies, sectors..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-neutral-border rounded-md text-sm bg-neutral-bg focus:outline-none focus:bg-white focus:border-primary-deep"
            />
          </div>
        </div>

        <div className="w-full md:w-1/6">
          <label className="block text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-2">Status</label>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full px-3 py-2 border border-neutral-border rounded-md text-sm bg-neutral-bg focus:outline-none focus:bg-white focus:border-primary-deep"
          >
            <option value="">All</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Referred">Referred</option>
          </select>
        </div>

        <div className="w-full md:w-1/6">
          <label className="block text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-2">Risk Tier</label>
          <select 
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="block w-full px-3 py-2 border border-neutral-border rounded-md text-sm bg-neutral-bg focus:outline-none focus:bg-white focus:border-primary-deep"
          >
            <option value="">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="w-full md:w-1/6">
          <label className="block text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-2">Sort By</label>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="block w-full px-3 py-2 border border-neutral-border rounded-md text-sm bg-neutral-bg focus:outline-none focus:bg-white focus:border-primary-deep"
          >
            <option value="Amount">Amount (Desc)</option>
            <option value="Risk">Risk (Desc)</option>
            <option value="Oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="card w-full overflow-x-auto bg-white border border-neutral-border rounded-xl shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-bg/50 text-[10px] uppercase text-neutral-secondary font-bold tracking-widest border-b border-neutral-border">
              <th className="px-6 py-4">Company Name</th>
              <th className="px-6 py-4">Sector</th>
              <th className="px-6 py-4 font-bold">Loan Amount</th>
              <th className="px-6 py-4 text-center">Credit Score</th>
              <th className="px-6 py-4">Risk Tier</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-border text-sm">
            {filteredAndSortedApps.length > 0 ? filteredAndSortedApps.map(app => (
              <tr 
                key={app.id} 
                onClick={() => navigate(`/applications/${app.id}`)}
                className="hover:bg-neutral-bg/30 cursor-pointer transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="font-bold text-neutral-text group-hover:text-primary-action transition-colors">{app.companyName}</div>
                  <div className="text-[10px] font-medium text-neutral-secondary uppercase">{app.id}</div>
                </td>
                <td className="px-6 py-4 text-neutral-secondary font-medium">{app.sector}</td>
                <td className="px-6 py-4 font-bold tabular-nums text-neutral-text">{formatSAR(app.loanAmount)}</td>
                <td className="px-6 py-4 text-center font-bold tabular-nums">
                  <span className={app.creditScore >= 700 ? 'text-status-approved' : app.creditScore >= 600 ? 'text-accent-gold' : 'text-status-rejected'}>
                    {app.creditScore}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold border uppercase ${getRiskColor(app.riskTier)}`}>
                    {app.riskTier}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold border uppercase ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-neutral-secondary font-medium">
                  No applications found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
