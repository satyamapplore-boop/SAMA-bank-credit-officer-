import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, AlertTriangle, ArrowRight } from 'lucide-react';
import { mockApplications, formatSAR } from '../data';

export default function ReferralQueue() {
  const navigate = useNavigate();
  // Filter only referred items or high risk for demo
  const referredApps = mockApplications.filter(a => a.status === 'Referred' || a.riskTier === 'High');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-text">Referral Queue</h1>
        <p className="text-neutral-secondary">Applications escalated for senior credit committee review.</p>
      </div>

      <div className="space-y-4">
        {referredApps.map((app, index) => (
          <div key={app.id} className="card p-0 bg-white hover:border-primary-deep/30 transition-colors shadow-sm">
            <div className="flex flex-col md:flex-row p-6 gap-6 items-start md:items-center">
              
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-bold text-neutral-text">{app.companyName}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-status-referred/10 text-status-referred border border-status-referred/20 flex items-center">
                    <AlertTriangle className="w-3 h-3 mr-1" /> Escalated
                  </span>
                </div>
                <div className="text-sm text-neutral-secondary mb-3">
                  ID: {app.id} • Sector: {app.sector}
                </div>
                <p className="text-sm border-l-2 border-neutral-border pl-3 text-neutral-text italic bg-neutral-bg/50 py-2 pr-2 rounded-r">
                  "High debt ratio, irregular cashflow patterns detected. Requires sign-off for exposure &gt; SAR 20M."
                </p>
              </div>

              <div className="flex md:flex-col justify-between w-full md:w-48 self-stretch md:border-l md:border-t-0 border-t border-neutral-border pt-4 md:pt-0 md:pl-6 space-y-0 md:space-y-4">
                <div>
                  <p className="text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-1">Exposure</p>
                  <p className="font-bold tabular-nums text-neutral-text">{formatSAR(app.loanAmount)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-1">Committee SLA</p>
                  <div className="flex items-center text-status-rejected font-bold text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {index === 0 ? '2 hours left' : '14 hours left'}
                  </div>
                </div>
              </div>

              <div className="w-full md:w-auto h-full flex items-center justify-end">
                <button 
                  onClick={() => navigate(`/applications/${app.id}`)}
                  className="w-full md:w-auto btn-secondary flex items-center justify-center font-semibold"
                >
                  Review Details <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>

            </div>
          </div>
        ))}

        {referredApps.length === 0 && (
          <div className="card p-12 text-center text-neutral-secondary bg-white">
            <CheckCircle className="w-12 h-12 mx-auto text-neutral-border mb-4" />
            <p>No referrals in the queue.</p>
          </div>
        )}
      </div>
    </div>
  );
}
