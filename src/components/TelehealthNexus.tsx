import { useState, useEffect } from 'react';
import { HeartPulse, BrainCircuit, Activity, User } from 'lucide-react';

const UserProfile = () => (
  <div className="border border-white/10 bg-black/40 p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
    <div className="w-24 h-24 rounded-full border-2 border-white/20 bg-white/5 flex items-center justify-center shrink-0">
      <User className="text-gray-500 size-12" />
    </div>
    <div className="flex flex-col gap-2 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4">
        <div>
          <h2 className="text-2xl font-light">Admin_Prime</h2>
          <div className="text-xs text-blue-400 font-mono uppercase tracking-widest mt-1">Level 10 Clearance</div>
        </div>
        <div className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded font-mono text-[10px]">
          BIOMETRICS SYNCED
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mt-4 text-sm font-mono text-gray-400">
        <div>ID: <span className="text-gray-200">CR-8921-X</span></div>
        <div>Sector: <span className="text-gray-200">Core_01</span></div>
        <div>Session Time: <span className="text-gray-200">14h 22m</span></div>
        <div>Neural Load: <span className="text-yellow-400">84%</span></div>
      </div>
    </div>
  </div>
);

const BiometricsScanner = () => {
  const [bpm, setBpm] = useState(72);
  const [stress, setStress] = useState(12);
  const [synapse, setSynapse] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setBpm(prev => prev + (Math.floor(Math.random() * 5) - 2));
      setStress(prev => Math.max(0, Math.min(100, prev + (Math.floor(Math.random() * 3) - 1))));
      setSynapse(prev => Math.max(1, prev + (Math.floor(Math.random() * 3) - 1)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-4">
        <BrainCircuit className="text-pink-400" size={18} />
        <h2 className="font-mono text-sm uppercase tracking-widest">Neural Link Telemetry</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
        <div className="bg-white/5 border border-white/10 p-4 flex flex-col items-center text-center gap-2 transition-all">
          <HeartPulse className="text-red-400 animate-pulse" size={24} />
          <div className="text-[10px] text-gray-500 font-mono tracking-widest">BPM RATE</div>
          <div className="text-2xl font-light">{bpm} <span className="text-sm text-gray-500 font-mono">bpm</span></div>
        </div>
        <div className="bg-white/5 border border-white/10 p-4 flex flex-col items-center text-center gap-2 transition-all">
          <Activity className="text-blue-400" size={24} />
          <div className="text-[10px] text-gray-500 font-mono tracking-widest">CORTEX STRESS</div>
          <div className="text-2xl font-light">{stress} <span className="text-sm text-gray-500 font-mono">%</span></div>
        </div>
        <div className="bg-white/5 border border-white/10 p-4 flex flex-col items-center text-center gap-2 transition-all">
          <BrainCircuit className="text-purple-400" size={24} />
          <div className="text-[10px] text-gray-500 font-mono tracking-widest">SYNAPSE RESP</div>
          <div className="text-2xl font-light">{synapse} <span className="text-sm text-gray-500 font-mono">ms</span></div>
        </div>
      </div>
    </div>
  );
};

export const TelehealthNexus = () => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-light tracking-tight mb-2">Telehealth Nexus & Profiles</h1>
        <p className="text-gray-400 font-mono text-sm">Operator vitals, neural uplink diagnostics, and identity.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <UserProfile />
        <BiometricsScanner />
      </div>
    </div>
  );
};
