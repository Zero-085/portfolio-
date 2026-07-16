import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { PortfolioData } from '../types/portfolio';
import { AlertTriangle, RefreshCw, Terminal } from 'lucide-react';
import { Button } from '../components/Button';

// Export type references for consumer convenience
export type { PortfolioData, Project, Personal, About, Skills, Certifications } from '../types/portfolio';

const PortfolioContext = createContext<PortfolioData | null>(null);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPortfolioData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/data/portfolio.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData = await response.json();
      setData(jsonData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch portfolio database');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolioData();
  }, [fetchPortfolioData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-950 text-amber-500 font-mono">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
          <span className="text-xs uppercase tracking-wider">system_fetch: loading_portfolio_data...</span>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-950 text-zinc-100 font-sans p-4">
        <div className="glass-panel w-full max-w-md p-6 rounded-xl border border-red-500/20 bg-zinc-900/40 shadow-xl relative overflow-hidden">
          {/* Scientific background grid */}
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
          
          <div className="flex items-center gap-2 text-red-500 font-mono text-[10px] font-semibold uppercase tracking-wider mb-4 relative">
            <AlertTriangle className="w-4 h-4" />
            <span>[ connection_failure ]</span>
          </div>

          <h3 className="text-lg font-bold text-zinc-200 mb-2 relative">
            Database Log Read Error
          </h3>
          
          <div className="p-3.5 rounded bg-zinc-950 border border-zinc-850 mb-6 font-mono text-xs text-red-400/90 leading-relaxed break-all relative">
            <div className="flex items-center gap-1 text-[9px] text-zinc-500 mb-1">
              <Terminal className="w-3 h-3 text-red-500/40" />
              <span>sys_err_output</span>
            </div>
            {error || 'No portfolio data returned.'}
          </div>

          <Button
            variant="outline"
            onClick={fetchPortfolioData}
            className="w-full flex items-center justify-center gap-2 text-red-400 hover:text-zinc-950 hover:bg-red-500 border-red-500/30 hover:shadow-red-500/10 cursor-pointer relative"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Connection // Fetch
          </Button>
        </div>
      </div>
    );
  }

  return (
    <PortfolioContext.Provider value={data}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = (): PortfolioData => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
