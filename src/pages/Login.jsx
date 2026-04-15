import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Lock } from 'lucide-react';

export default function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1000); // Simulate API call
  };

  return (
    <div className="min-h-screen flex text-neutral-text font-sans selection:bg-primary-deep/20">
      {/* Left Branding Section */}
      <div className="hidden lg:flex w-1/2 bg-primary-deep text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Abstract shapes for premium enterprise feel without being flashy */}
        <div className="absolute top-0 right-0 -m-32 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -m-32 w-96 h-96 bg-primary-action/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 shadow-soft">
            <ShieldCheck className="w-7 h-7 text-primary-deep" />
          </div>
          <h1 className="text-4xl font-bold mb-4 font-sans tracking-tight">Credit Intelligence<br />Platform</h1>
          <p className="text-primary-deep-100 text-lg max-w-md opacity-90">
            AI-powered credit decisioning for enterprise lending. SAMA-aligned architecture for secure and compliant risk management.
          </p>
        </div>

        <div className="relative z-10 border-t border-white/10 pt-6">
          <p className="text-sm opacity-80 flex items-center">
            <ShieldCheck className="w-4 h-4 mr-2" />
            Regulated by Saudi Central Bank (SAMA)
          </p>
        </div>
      </div>

      {/* Right Login Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-neutral-bg p-8">
        <div className="max-w-md w-full">
          <div className="lg:hidden w-12 h-12 bg-primary-deep rounded-lg flex items-center justify-center mb-6 shadow-soft">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
          <p className="text-neutral-secondary mb-8">Sign in to your credit officer workspace.</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Email address</label>
              <input 
                type="email" 
                defaultValue="ahmed.khan@sabbank.sa"
                className="w-full px-4 py-3 rounded-md border border-neutral-border bg-white focus:outline-none focus:border-primary-deep focus:ring-1 focus:ring-primary-deep transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  defaultValue="••••••••"
                  className="w-full px-4 py-3 rounded-md border border-neutral-border bg-white focus:outline-none focus:border-primary-deep focus:ring-1 focus:ring-primary-deep transition-colors pr-12"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-secondary hover:text-neutral-text"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">MFA Token <span className="text-neutral-secondary font-normal">(Optional)</span></label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-neutral-secondary" />
                </div>
                <input 
                  type="text" 
                  placeholder="000000"
                  className="w-full pl-10 pr-4 py-3 rounded-md border border-neutral-border bg-white focus:outline-none focus:border-primary-deep focus:ring-1 focus:ring-primary-deep transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded border-neutral-border text-primary-deep focus:ring-primary-deep" />
                <span className="ml-2 text-sm text-neutral-secondary">Remember this device</span>
              </label>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary py-3 flex justify-center items-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
          
          <div className="mt-8 pt-6 border-t border-neutral-border flex justify-between items-center text-xs text-neutral-secondary">
            <span>Secure 256-bit encryption</span>
            <span>v2.4.1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
