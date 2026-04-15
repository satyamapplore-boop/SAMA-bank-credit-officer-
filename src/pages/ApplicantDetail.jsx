import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, AlertTriangle, FileText, Download } from 'lucide-react';
import { mockApplications, formatSAR } from '../data';

export default function ApplicantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = mockApplications.find(a => a.id === id);

  const [decisionMode, setDecisionMode] = useState(null); // 'Approved', 'Rejected', 'Referred'
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (!app) return <div className="p-8 text-center text-neutral-secondary">Application not found</div>;

  const handleDecisionClick = (mode) => {
    setDecisionMode(mode);
    setReason('');
    setShowConfirm(false);
  };

  const submitDecision = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowConfirm(true);
      app.status = decisionMode; // Mutating mock for demo
    }, 800);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Approved': return 'text-status-approved bg-status-approved/10 border-status-approved/20';
      case 'Rejected': return 'text-status-rejected bg-status-rejected/10 border-status-rejected/20';
      case 'Referred': return 'text-status-referred bg-status-referred/10 border-status-referred/20';
      default: return 'text-status-pending bg-status-pending/10 border-status-pending/20';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 700) return 'text-status-approved';
    if (score >= 600) return 'text-accent-gold';
    return 'text-status-rejected';
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center text-sm text-neutral-secondary mb-2 hover:text-neutral-text cursor-pointer transition-colors w-fit" onClick={() => navigate('/applications')}>
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Queue
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-neutral-border pb-6">
        <div>
          <h1 className="text-3xl font-bold text-neutral-text mb-1">{app.companyName}</h1>
          <div className="text-neutral-secondary font-medium flex items-center space-x-3">
            <span>ID: {app.id}</span>
            <span>•</span>
            <span>Sector: {app.sector}</span>
            <span>•</span>
            <span>Amount: <strong className="text-neutral-text">{formatSAR(app.loanAmount)}</strong></span>
          </div>
        </div>
        <div className={`px-4 py-1.5 rounded-full text-sm font-bold border ${getStatusColor(showConfirm ? decisionMode : app.status)}`}>
          {showConfirm ? decisionMode : app.status}
        </div>
      </div>

      {/* Financial Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4 bg-white">
          <p className="text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-1">Revenue</p>
          <p className="text-xl font-bold text-neutral-text">{formatSAR(app.revenue)}</p>
        </div>
        <div className="card p-4 bg-white">
          <p className="text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-1">Profit</p>
          <p className={`text-xl font-bold ${app.profit >= 0 ? 'text-neutral-text' : 'text-status-rejected'}`}>
            {formatSAR(app.profit)}
          </p>
        </div>
        <div className="card p-4 bg-white">
          <p className="text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-1">Liabilities</p>
          <p className="text-xl font-bold text-neutral-text">{formatSAR(app.liabilities)}</p>
        </div>
        <div className="card p-4 bg-white">
          <p className="text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-1">Cashflow</p>
          <p className={`text-xl font-bold ${app.cashflow >= 0 ? 'text-neutral-text' : 'text-status-rejected'}`}>
            {formatSAR(app.cashflow)}
          </p>
        </div>
      </div>

      {/* Grid: Risk & AI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 bg-white md:col-span-1 flex flex-col items-center text-center">
          <h3 className="font-semibold text-lg self-start w-full text-left mb-6">Risk Assessment</h3>
          <div className={`text-6xl font-black mb-2 ${getScoreColor(app.creditScore)}`}>
            {app.creditScore}
          </div>
          <p className="text-sm font-semibold text-neutral-secondary uppercase tracking-wider mb-6">Credit Score</p>
          
          <div className="w-full space-y-4 pt-4 border-t border-neutral-border">
            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-secondary">Risk Tier</span>
              <span className="font-bold">{app.riskTier}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-secondary">Prob. of Default</span>
              <span className="font-bold">{app.pd}</span>
            </div>
          </div>
        </div>

        <div className="card p-6 bg-white md:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg flex items-center">
              AI Explanation
            </h3>
            <span className="text-xs font-bold px-2 py-1 bg-primary-deep/10 text-primary-deep rounded">AI Insights</span>
          </div>
          
          <div className="space-y-4">
            <p className="text-sm font-medium text-neutral-secondary uppercase tracking-wider mb-2">Top Drivers</p>
            {app.factors.map((f, i) => (
              <div key={i} className="flex items-start">
                <div className="w-6 h-6 rounded-full bg-neutral-bg text-neutral-text flex items-center justify-center text-xs font-bold mr-3 shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 bg-neutral-bg p-3 rounded text-sm text-neutral-text font-medium">
                  {f}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-neutral-border">
            <h4 className="text-sm font-bold mb-3">Supporting Documents</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Financial_Statements_2025.pdf', 'Auditor_Report.pdf', 'Commercial_CR.pdf'].map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-neutral-border rounded hover:border-primary-action transition-colors cursor-pointer group">
                  <div className="flex items-center text-sm overflow-hidden whitespace-nowrap">
                    <FileText className="w-4 h-4 mr-2 text-neutral-secondary shrink-0" />
                    <span className="truncate max-w-[140px] font-medium group-hover:text-primary-action transition-colors">{doc}</span>
                  </div>
                  <Download className="w-4 h-4 text-neutral-secondary group-hover:text-primary-action" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decision Panel */}
      <div className="card bg-white mt-8 overflow-hidden shadow-md border-primary-deep/20">
        <div className="bg-neutral-bg px-6 py-4 border-b border-neutral-border flex justify-between items-center">
          <h3 className="font-bold text-lg">Decision Panel</h3>
          {!showConfirm && <div className="text-xs text-neutral-secondary flex items-center">
            <FileText className="w-3 h-3 mr-1" /> Requires Rationale
          </div>}
        </div>
        
        {showConfirm ? (
          <div className="p-8 text-center bg-[#f8fafc]">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              decisionMode === 'Approved' ? 'bg-status-approved/20 text-status-approved' : 
              decisionMode === 'Rejected' ? 'bg-status-rejected/20 text-status-rejected' : 
              'bg-status-referred/20 text-status-referred'
            }`}>
              {decisionMode === 'Approved' ? <CheckCircle className="w-8 h-8" /> :
               decisionMode === 'Rejected' ? <XCircle className="w-8 h-8" /> : 
               <AlertTriangle className="w-8 h-8" />}
            </div>
            <h2 className="text-2xl font-bold mb-2">Application {decisionMode}</h2>
            <p className="text-neutral-secondary mb-6 max-w-md mx-auto">
              Your decision has been recorded in the audit log under Ahmed Khan. The relationship manager has been notified.
            </p>
            <button className="btn-primary" onClick={() => navigate('/applications')}>
              Next Application in Queue
            </button>
          </div>
        ) : (
          <div className="p-6">
            <div className="flex flex-wrap gap-4 mb-6">
              <button 
                onClick={() => handleDecisionClick('Approved')}
                className={`flex-1 py-3 px-4 rounded-md border-2 font-bold flex items-center justify-center transition-all ${
                  decisionMode === 'Approved' 
                    ? 'border-status-approved bg-status-approved/10 text-status-approved' 
                    : 'border-neutral-border text-neutral-secondary hover:border-status-approved/50 hover:text-status-approved hover:bg-status-approved/5'
                }`}
              >
                <CheckCircle className="w-5 h-5 mr-2" /> Approve
              </button>
              <button 
                onClick={() => handleDecisionClick('Rejected')}
                className={`flex-1 py-3 px-4 rounded-md border-2 font-bold flex items-center justify-center transition-all ${
                  decisionMode === 'Rejected' 
                    ? 'border-status-rejected bg-status-rejected/10 text-status-rejected' 
                    : 'border-neutral-border text-neutral-secondary hover:border-status-rejected/50 hover:text-status-rejected hover:bg-status-rejected/5'
                }`}
              >
                <XCircle className="w-5 h-5 mr-2" /> Reject
              </button>
              <button 
                onClick={() => handleDecisionClick('Referred')}
                className={`flex-1 py-3 px-4 rounded-md border-2 font-bold flex items-center justify-center transition-all ${
                  decisionMode === 'Referred' 
                    ? 'border-status-referred bg-status-referred/10 text-status-referred' 
                    : 'border-neutral-border text-neutral-secondary hover:border-status-referred/50 hover:text-status-referred hover:bg-status-referred/5'
                }`}
              >
                <AlertTriangle className="w-5 h-5 mr-2" /> Refer
              </button>
            </div>

            {decisionMode && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                <label className="block text-sm font-semibold text-neutral-text mb-2">
                  Mandatory Decision Rationale
                </label>
                <textarea 
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  placeholder={`Explain the reasoning for deciding to ${decisionMode.toLowerCase()} this facility...`}
                  className="w-full p-4 border border-neutral-border rounded-md focus:outline-none focus:border-primary-deep focus:ring-1 focus:ring-primary-deep bg-white text-sm min-h-[120px] mb-4"
                />
                <div className="flex justify-between items-center pt-4 border-t border-neutral-border">
                  <div className="text-xs text-neutral-secondary">
                    <strong>Audit Info:</strong> Ahmed Khan • {new Date().toLocaleString('en-US', { hour12: false })}
                  </div>
                  <button 
                    disabled={!reason.trim() || isSubmitting}
                    onClick={submitDecision}
                    className={`btn-primary py-2 px-8 flex items-center ${(!reason.trim() || isSubmitting) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Recording...' : `Confirm ${decisionMode}`}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
