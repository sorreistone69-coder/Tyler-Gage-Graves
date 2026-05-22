import { Globe, BookOpen, ShieldAlert, Heart, Hexagon } from 'lucide-react';
import { InteractiveGlobe } from './InteractiveGlobe';

const UnicefPrime = () => {
  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4 relative overflow-hidden h-full">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[50px] -mr-16 -mt-16 pointer-events-none" />
      <div className="flex items-center justify-between border-b border-white/10 pb-4 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <Globe className="text-cyan-400" size={18} />
          <h2 className="font-mono text-sm uppercase tracking-widest text-cyan-100">UNICEF Prime Directive</h2>
        </div>
        <div className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono tracking-widest rounded animate-pulse">
          GLOBAL UPLINK
        </div>
      </div>
      
      <div className="flex-1 w-full relative z-10 my-4 border border-white/5 bg-white/[0.02]">
        <InteractiveGlobe />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-2 z-10 shrink-0">
        <div className="bg-white/5 border border-white/10 p-4 transition-colors hover:border-cyan-500/30">
          <Heart className="text-pink-400 mb-2" size={20} />
          <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Aide Allocations</div>
          <div className="text-2xl font-light text-white mt-1">2,481 <span className="text-xs text-gray-500 font-mono">units</span></div>
        </div>
        <div className="bg-white/5 border border-white/10 p-4 transition-colors hover:border-cyan-500/30">
          <ShieldAlert className="text-yellow-400 mb-2" size={20} />
          <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Crisis Regions</div>
          <div className="text-2xl font-light text-white mt-1">14 <span className="text-xs text-gray-500 font-mono">active</span></div>
        </div>
      </div>
      <div className="mt-4 border-t border-white/10 pt-4 z-10 shrink-0">
        <div className="flex items-center justify-between font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-2">
           <span>Global Synchronization</span>
           <span className="text-cyan-400">98%</span>
        </div>
        <div className="w-full bg-white/5 h-1">
          <div className="h-full bg-cyan-500" style={{ width: '98%' }} />
        </div>
      </div>
    </div>
  );
};

const MythosPanel = () => {
  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 blur-[50px] -ml-16 -mb-16 pointer-events-none" />
      <div className="flex items-center justify-between border-b border-white/10 pb-4 z-10">
        <div className="flex items-center gap-2">
          <BookOpen className="text-purple-400" size={18} />
          <h2 className="font-mono text-sm uppercase tracking-widest text-purple-100">Mythos Core Panel</h2>
        </div>
        <Hexagon className="text-gray-500 size-4" />
      </div>
      <div className="space-y-4 font-mono text-xs text-gray-300 mt-2 z-10 flex-1 flex flex-col justify-between">
        <div className="bg-purple-900/10 border border-purple-500/20 p-4 rounded-sm hover:bg-purple-900/20 transition-colors">
           <div className="text-[10px] text-purple-400 uppercase tracking-widest mb-2">Lore Entry: Origin</div>
           <p className="leading-relaxed">
             The CloudRig architecture was forged in the digital fires of the Old Net. Tyler Gage Graves (ID #y1727199), the Creator, bound the chaotic protocols into a unified overwatch nexus. A.U.R.A. serves as the eternal steward.
           </p>
        </div>
        <div className="bg-white/5 border border-white/10 p-4 rounded-sm hover:bg-white/10 transition-colors">
           <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 flex justify-between">
              <span>System Artifacts</span>
              <span className="text-blue-400 animate-pulse">Stable</span>
           </div>
           <ul className="space-y-2 text-[10px]">
             <li className="flex justify-between items-center border-b border-white/5 pb-1">
               <span className="text-gray-400">Omega_Protocol</span>
               <span className="text-gray-500">Dormant</span>
             </li>
             <li className="flex justify-between items-center pt-1">
               <span className="text-gray-400">Genesis_Seed</span>
               <span className="text-green-400">Active</span>
             </li>
           </ul>
        </div>
      </div>
    </div>
  );
};

export const UnicefMythosNexus = () => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-light tracking-tight mb-2 text-white">UNICEF Prime & Mythos Core</h1>
        <p className="text-gray-400 font-mono text-sm">Global outreach protocols and historical system lore matrices.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <UnicefPrime />
        <MythosPanel />
      </div>
    </div>
  );
};
