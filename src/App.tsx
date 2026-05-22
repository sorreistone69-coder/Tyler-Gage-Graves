import { useState, useEffect } from 'react';
import { Terminal, Shield, LayoutDashboard, HeartPulse, DollarSign, Command, BrainCircuit, Globe } from 'lucide-react';
import { TerminalOverlay } from './components/TerminalOverlay';
import { UnifiedOverwatchNexus } from './components/UnifiedOverwatchNexus';
import { TelehealthNexus } from './components/TelehealthNexus';
import { FinancialCore } from './components/FinancialCore';
import { OperationsNexus } from './components/OperationsNexus';
import { AIAgentCore } from './components/AIAgentCore';
import { AuthGate } from './components/AuthGate';
import { UnicefMythosNexus } from './components/UnicefMythosNexus';

import { LandingAgent } from './components/LandingAgent';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAgentActive, setIsAgentActive] = useState(true);
  const [activeTab, setActiveTab] = useState('mythos');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isTerminalOpen) {
        setIsTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTerminalOpen]);

  if (!isAuthenticated) {
    return <AuthGate onVerified={() => setIsAuthenticated(true)} />;
  }

  return (
    <>
      {isAgentActive && <LandingAgent onEnterFullApp={() => setIsAgentActive(false)} />}
      <div className={`flex h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans transition-all duration-1000 ${isAgentActive ? 'opacity-30 blur-md pointer-events-none scale-95' : 'opacity-100 scale-100'}`}>
      {/* Sidebar Navigation */}
      <div className="w-64 border-r border-white/10 bg-black/60 backdrop-blur-xl flex flex-col z-20 shrink-0">
        <div className="p-6 border-b border-white/10 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
            <Shield size={16} className="text-purple-400" />
          </div>
          <div>
            <h1 className="font-mono text-sm font-bold tracking-widest text-gray-200">CLOUDRIG_OS</h1>
            <p className="text-[9px] text-green-400 font-mono uppercase tracking-widest mt-0.5 animate-pulse">System Restored</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
          <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mb-4 mt-2 px-2">Core Modules</div>
          
          <button 
            onClick={() => setActiveTab('mythos')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-left font-mono text-xs tracking-wide transition-all ${activeTab === 'mythos' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
          >
            <Globe size={16} className={activeTab === 'mythos' ? 'text-cyan-400' : ''} /> UNICEF Prime / Mythos
          </button>
          
          <button 
            onClick={() => setActiveTab('overwatch')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-left font-mono text-xs tracking-wide transition-all ${activeTab === 'overwatch' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
          >
            <LayoutDashboard size={16} className={activeTab === 'overwatch' ? 'text-blue-400' : ''} /> Unified Overwatch
          </button>

          <button 
            onClick={() => setActiveTab('agent')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-left font-mono text-xs tracking-wide transition-all ${activeTab === 'agent' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
          >
            <BrainCircuit size={16} className={activeTab === 'agent' ? 'text-pink-400' : ''} /> A.U.R.A. Core
          </button>
          
          <button 
            onClick={() => setActiveTab('health')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-left font-mono text-xs tracking-wide transition-all ${activeTab === 'health' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
          >
            <HeartPulse size={16} className={activeTab === 'health' ? 'text-red-400' : ''} /> Telehealth Nexus
          </button>

          <button 
            onClick={() => setActiveTab('ops')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-left font-mono text-xs tracking-wide transition-all ${activeTab === 'ops' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
          >
            <Command size={16} className={activeTab === 'ops' ? 'text-orange-400' : ''} /> Operations Matrix
          </button>

          <button 
            onClick={() => setActiveTab('finance')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-left font-mono text-xs tracking-wide transition-all ${activeTab === 'finance' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}
          >
            <DollarSign size={16} className={activeTab === 'finance' ? 'text-green-400' : ''} /> Financial Core
          </button>
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={() => setIsTerminalOpen(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 transition-colors font-mono text-[10px] uppercase tracking-widest rounded-md"
          >
            <Terminal size={14} /> Initialize Terminal
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-y-auto custom-scrollbar">
        {/* Background Grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none z-0" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen z-0" />

        <div className="relative z-10 p-8 min-h-full">
          {activeTab === 'mythos' && <UnicefMythosNexus />}
          {activeTab === 'agent' && <AIAgentCore />}
          {activeTab === 'overwatch' && <UnifiedOverwatchNexus />}
          {activeTab === 'health' && <TelehealthNexus />}
          {activeTab === 'ops' && <OperationsNexus />}
          {activeTab === 'finance' && <FinancialCore />}
        </div>
      </div>
      
      <TerminalOverlay isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
      </div>
    </>
  );
}

export default App;
