import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, CheckCircle, AlertTriangle, BarChart3, LogOut } from 'lucide-react';
import clsx from 'clsx';

export default function Sidebar({ isOpen }) {
  if (!isOpen) return null;

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { label: 'Application Queue', icon: FileText, path: '/applications' },
    { label: 'Referral Queue', icon: AlertTriangle, path: '/referrals' },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-neutral-border flex flex-col h-full transition-all duration-300">
      <div className="h-16 flex items-center px-6 border-b border-neutral-border">
        <div className="w-8 h-8 rounded-md bg-primary-deep flex items-center justify-center mr-3">
          <CheckCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-neutral-text leading-tight">Credit Intel</h1>
          <p className="text-[10px] text-neutral-secondary">SAMA Certified</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        <div className="px-3 text-xs font-semibold text-neutral-secondary uppercase tracking-wider mb-2">Operations</div>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => clsx(
              "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
              isActive 
                ? "bg-primary-deep/10 text-primary-deep" 
                : "text-neutral-secondary hover:bg-neutral-bg hover:text-neutral-text"
            )}
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-neutral-border">
        <div className="flex items-center group cursor-pointer hover:bg-neutral-bg p-2 rounded-md transition-colors">
          <div className="w-8 h-8 rounded-full bg-neutral-bg flex items-center justify-center text-primary-action font-semibold text-sm mr-3">
            AK
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-neutral-text truncate">Ahmed Khan</p>
            <p className="text-xs text-neutral-secondary truncate">Senior Credit Officer</p>
          </div>
          <LogOut className="w-4 h-4 text-neutral-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </aside>
  );
}
