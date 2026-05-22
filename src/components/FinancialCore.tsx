import { useState, useEffect } from 'react';
import { ShieldCheck, Briefcase, TrendingUp } from 'lucide-react';

const SponsorDashboard = () => {
  const [allocation, setAllocation] = useState(124500.00);

  useEffect(() => {
    const interval = setInterval(() => {
      setAllocation(prev => prev + (Math.random() * 10 - 2)); // slight upward trend
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Briefcase className="text-yellow-400" size={18} />
          <h2 className="font-mono text-sm uppercase tracking-widest">Sponsor Dashboard</h2>
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex justify-between items-end">
          <div>
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mb-1">Total Allocation</div>
            <div className="text-3xl font-light text-white">
              ${allocation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-sm font-mono text-yellow-500 ml-2">CRD</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-green-400">
            <TrendingUp size={14} />
            <span className="text-xs font-mono">+12.4%</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="bg-white/5 p-3 border border-white/10">
            <div className="text-[10px] text-gray-500 font-mono">ACTIVE CONTRACTS</div>
            <div className="text-lg">8</div>
          </div>
          <div className="bg-white/5 p-3 border border-white/10">
            <div className="text-[10px] text-gray-500 font-mono">PENDING</div>
            <div className="text-lg text-gray-400">2</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SponsorShowcase = () => (
  <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
    <div className="flex items-center gap-2 border-b border-white/10 pb-4">
      <ShieldCheck className="text-blue-400" size={18} />
      <h2 className="font-mono text-sm uppercase tracking-widest">Partner Showcase</h2>
    </div>
    <div className="grid grid-cols-2 gap-4 mt-2">
      {['NeuroLink Systems', 'CyberDyne Ops', 'AeroSpace Inc', 'Quantum Core'].map((sponsor) => (
        <div key={sponsor} className="p-4 border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-colors flex flex-col items-center justify-center text-center gap-2 h-24">
          <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-gray-400 font-mono text-xs">
            {sponsor.charAt(0)}
          </div>
          <span className="text-xs text-gray-400 font-mono tracking-widest uppercase">{sponsor}</span>
        </div>
      ))}
    </div>
  </div>
);

export const FinancialCore = () => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-light tracking-tight mb-2">Financial Core</h1>
        <p className="text-gray-400 font-mono text-sm">Monetization engines, sponsor syndication, and ledgers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SponsorDashboard />
        <SponsorShowcase />
      </div>
    </div>
  );
};
