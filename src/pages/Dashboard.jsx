import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle,
  Timer,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Globe,
  Filter,
  Calendar
} from 'lucide-react';
import { mockApplications, formatSAR } from '../data';
import clsx from 'clsx';

// Reusable KPI Card component following the user's provided design
const KPICard = ({ label, value, icon: Icon, colorClass, priority, onClick, subValue }) => (
  <div 
    onClick={onClick}
    className={clsx(
      "bg-white rounded-lg shadow-sm border-l-4 p-5 flex flex-col justify-between cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 min-h-[140px]",
      colorClass || "border-l-primary-deep"
    )}
  >
    <div className="flex justify-between items-start">
      <span className="text-[13px] font-semibold text-neutral-secondary uppercase tracking-wider">{label}</span>
      <div className={clsx("p-2 rounded-lg bg-neutral-bg", colorClass?.replace('border-l-', 'text-'))}>
        <Icon className="w-5 h-5 opacity-80" />
      </div>
    </div>
    
    <div className="flex justify-between items-end mt-4">
      <div className="flex flex-col">
        <span className="text-4xl font-bold text-neutral-text leading-tight">{value}</span>
        {subValue && <span className="text-[11px] font-bold text-primary-action uppercase mt-1">{subValue}</span>}
      </div>
      <span className="text-[11px] font-semibold text-neutral-secondary opacity-50 uppercase tracking-tighter">
        {priority || "Priority: High"}
      </span>
    </div>
  </div>
);

export default function Dashboard() {
  const navigate = useNavigate();
  
  // --- Dashboard State ---
  const [timeRange, setTimeRange] = useState('This Month');
  const [regionFilter, setRegionFilter] = useState('All Regions');
  const [cityFilter, setCityFilter] = useState('All Cities');
  const [sectorFilter, setSectorFilter] = useState('All Sectors');
  const [riskFilter, setRiskFilter] = useState('All Tiers');

  // --- Derived Data / Filtering Logic ---
  const filteredApps = useMemo(() => {
    return mockApplications.filter(app => {
      const regionMatch = regionFilter === 'All Regions' || app.region === regionFilter;
      const cityMatch = cityFilter === 'All Cities' || app.city === cityFilter;
      const sectorMatch = sectorFilter === 'All Sectors' || app.sector === sectorFilter;
      const riskMatch = riskFilter === 'All Tiers' || app.riskTier === riskFilter;
      return regionMatch && cityMatch && sectorMatch && riskMatch;
    });
  }, [regionFilter, cityFilter, sectorFilter, riskFilter, timeRange]);

  // Primary KPIs (Action Focused)
  const pendingDecisions = filteredApps.filter(a => a.status === 'Pending').length;
  const highRiskPending = filteredApps.filter(a => a.status === 'Pending' && a.isHighRisk).length;
  const slaBreaches = filteredApps.filter(a => a.isSLABreached).length;
  const avgDecisionTime = "4.2 hrs";

  // Secondary KPIs (Portfolio Overview)
  const totalApps = filteredApps.length;
  const approvedCount = filteredApps.filter(a => a.status === 'Approved').length;
  const rejectedCount = filteredApps.filter(a => a.status === 'Rejected').length;
  const referredCount = filteredApps.filter(a => a.status === 'Referred').length;
  
  const approvalRate = totalApps > 0 ? ((approvedCount / totalApps) * 100).toFixed(1) : 0;
  const rejectionRate = totalApps > 0 ? ((rejectedCount / totalApps) * 100).toFixed(1) : 0;

  const handleKPIClick = (filterType, filterValue) => {
    // Navigate to Application Queue with filters
    navigate('/applications', { state: { filterType, filterValue } });
  };

  return (
    <div className="space-y-10 py-2">
      {/* Header & Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-neutral-border shadow-sm">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-neutral-secondary" />
              <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="text-sm font-bold border-none focus:ring-0 bg-transparent cursor-pointer">
                <option>This Month</option><option>Last Month</option><option>Last 90 Days</option><option>YTD 2026</option>
              </select>
            </div>
            <div className="h-4 w-px bg-neutral-border"></div>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-neutral-secondary" />
              <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} className="text-sm font-bold border-none focus:ring-0 bg-transparent cursor-pointer">
                <option>All Regions</option><option>Riyadh</option><option>Jeddah</option><option>Makkah</option><option>Eastern Province</option><option>Neom</option>
              </select>
            </div>
            <div className="h-4 w-px bg-neutral-border"></div>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-neutral-secondary" />
              <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="text-sm font-bold border-none focus:ring-0 bg-transparent cursor-pointer">
                <option>All Cities</option><option>Riyadh</option><option>Jeddah</option><option>Makkah</option><option>Dammam</option><option>Jubail</option>
              </select>
            </div>
            <div className="h-4 w-px bg-neutral-border"></div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-neutral-secondary" />
              <select value={sectorFilter} onChange={(e) => setSectorFilter(e.target.value)} className="text-sm font-bold border-none focus:ring-0 bg-transparent cursor-pointer">
                <option>All Sectors</option><option>Finance</option><option>Construction</option><option>Healthcare</option><option>Retail</option><option>Energy</option>
              </select>
            </div>
          </div>
          <div className="text-[11px] font-bold text-neutral-secondary uppercase tracking-widest opacity-60">
            Portfolio Live Status
          </div>
        </div>
      </div>

      {/* WHAT NEEDS ACTION NOW Section */}
      <section>
        <h2 className="text-[12px] font-extrabold text-[#64748b] uppercase tracking-[0.08em] mb-4 pl-1">What needs action now</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <KPICard 
            label="Pending Decisions" 
            value={pendingDecisions} 
            icon={Clock} 
            colorClass="border-l-primary-deep" 
            onClick={() => handleKPIClick('status', 'Pending')}
          />
          <KPICard 
            label="High Risk Items" 
            value={highRiskPending} 
            icon={AlertTriangle} 
            colorClass="border-l-status-rejected" 
            onClick={() => handleKPIClick('risk', 'High')}
          />
          <KPICard 
            label="SLA Breaches" 
            value={slaBreaches} 
            icon={Timer} 
            colorClass="border-l-status-referred" 
            onClick={() => handleKPIClick('isSLA', true)}
          />
          <KPICard 
            label="Avg Decision Time" 
            value={avgDecisionTime} 
            icon={TrendingUp} 
            colorClass="border-l-primary-action" 
            priority="Target: 4.0 hrs"
          />
        </div>
      </section>

      {/* PORTFOLIO OVERVIEW Section */}
      <section>
        <h2 className="text-[12px] font-extrabold text-[#64748b] uppercase tracking-[0.08em] mb-4 pl-1">Portfolio Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <KPICard 
            label="Total Applications" 
            value={totalApps} 
            icon={FileText} 
            colorClass="border-l-neutral-secondary" 
            priority="Growth: +12%"
            onClick={() => handleKPIClick('all', '')}
          />
          <KPICard 
            label="Approved" 
            value={approvedCount} 
            icon={CheckCircle} 
            subValue={`${approvalRate}% Approval Rate`}
            colorClass="border-l-status-approved" 
            priority="Last 30 Days"
            onClick={() => handleKPIClick('status', 'Approved')}
          />
          <KPICard 
            label="Rejected" 
            value={rejectedCount} 
            icon={XCircle} 
            subValue={`${rejectionRate}% Rejection Rate`}
            colorClass="border-l-status-rejected" 
            priority="Last 30 Days"
            onClick={() => handleKPIClick('status', 'Rejected')}
          />
          <KPICard 
            label="Referred" 
            value={referredCount} 
            icon={ArrowRight} 
            colorClass="border-l-accent-gold" 
            priority="Requires Senior Review"
            onClick={() => handleKPIClick('status', 'Referred')}
          />
        </div>
      </section>

      {/* Bottom Layout: Recent + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card bg-white rounded-xl shadow-sm border border-neutral-border">
          <div className="p-5 border-b border-neutral-border flex justify-between items-center">
            <h3 className="font-bold text-neutral-text">Recent Active Queue</h3>
            <button onClick={() => navigate('/applications')} className="text-primary-deep text-sm font-bold flex items-center hover:underline">
              View Full Queue <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-neutral-bg/50 text-[10px] uppercase text-neutral-secondary font-bold tracking-widest">
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Exposure</th>
                  <th className="px-6 py-4 text-center">Score</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-border text-sm font-medium">
                {filteredApps.slice(0, 8).map(app => (
                  <tr key={app.id} className="hover:bg-neutral-bg/30 cursor-pointer transition-colors" onClick={() => navigate(`/applications/${app.id}`)}>
                    <td className="px-6 py-4 font-bold text-neutral-text">{app.companyName}<div className="text-[10px] font-medium text-neutral-secondary opacity-70">{app.sector}</div></td>
                    <td className="px-6 py-4 tabular-nums text-neutral-secondary">{formatSAR(app.loanAmount)}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={clsx("font-bold", app.creditScore >= 700 ? 'text-status-approved' : app.creditScore >= 600 ? 'text-accent-gold' : 'text-status-rejected')}>
                        {app.creditScore}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={clsx("text-[10px] font-bold px-2 py-1 rounded-md border uppercase", 
                        app.status === 'Approved' ? 'bg-status-approved/10 text-status-approved border-status-approved/20' :
                        app.status === 'Rejected' ? 'bg-status-rejected/10 text-status-rejected border-status-rejected/20' :
                        app.status === 'Referred' ? 'bg-status-referred/10 text-status-referred border-status-referred/20' :
                        'bg-status-pending/10 text-status-pending border-status-pending/20'
                      )}>{app.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card bg-status-rejected/[0.02] border-status-rejected/10 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-status-rejected flex items-center text-sm uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 mr-2" />
            High Risk Alerts
          </h3>
          <div className="space-y-3">
            {mockApplications.filter(a => a.isHighRisk).slice(0, 4).map((app, i) => (
              <div key={i} className="p-4 bg-white rounded-lg border border-neutral-border shadow-sm hover:border-status-rejected/40 transition-colors cursor-pointer" onClick={() => navigate(`/applications/${app.id}`)}>
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-sm text-neutral-text">{app.companyName}</span>
                  <span className="text-[9px] font-black bg-status-rejected/10 text-status-rejected px-1.5 py-0.5 rounded">PD: {app.pd}</span>
                </div>
                <p className="text-[11px] text-neutral-secondary">Critical risk threshold breached. Immediate review recommended.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
