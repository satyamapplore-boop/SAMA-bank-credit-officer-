import React from 'react';
import { Menu, Search, Bell, Settings } from 'lucide-react';

export default function Topbar({ toggleSidebar }) {
  return (
    <header className="h-16 bg-white border-b border-neutral-border flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center flex-1">
        <button 
          onClick={toggleSidebar}
          className="text-neutral-secondary hover:text-neutral-text transition-colors mr-4 focus:outline-none"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="relative max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-neutral-secondary" />
          </div>
          <input 
            type="text" 
            placeholder="Search applications or companies..." 
            className="block w-full pl-10 pr-3 py-2 border border-neutral-border rounded-md leading-5 bg-neutral-bg placeholder-neutral-secondary focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-deep focus:border-primary-deep sm:text-sm transition-colors"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="text-neutral-secondary hover:text-neutral-text relative transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-status-rejected ring-2 ring-white"></span>
        </button>
        <button className="text-neutral-secondary hover:text-neutral-text transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
