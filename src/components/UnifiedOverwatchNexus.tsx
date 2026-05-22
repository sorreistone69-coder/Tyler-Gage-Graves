import { useState, useEffect, useRef } from 'react';
import { Server, Activity, Zap, Network, Terminal } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const mockTelemetry = Array.from({ length: 20 }, (_, i) => ({
  time: `${i}:00`,
  cpu: Math.floor(Math.random() * 40) + 20,
  net: Math.floor(Math.random() * 60) + 40,
}));

const NodeHostDashboard = () => {
  const [nodes, setNodes] = useState([
    { id: 1, mem: 42, online: true },
    { id: 2, mem: 80, online: true },
    { id: 3, mem: 15, online: false },
    { id: 4, mem: 60, online: true }
  ]);

  useEffect(() => {
    const int = setInterval(() => {
      setNodes(prev => prev.map(n => n.online ? { ...n, mem: Math.min(100, Math.max(10, n.mem + Math.floor(Math.random() * 15) - 7)) } : n));
    }, 2000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-4">
        <Server className="text-blue-400" size={18} />
        <h2 className="font-mono text-sm uppercase tracking-widest">Node Host Matrix</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {nodes.map((node) => (
          <div key={node.id} className="bg-white/5 border border-white/10 p-4 relative overflow-hidden group hover:bg-white/10 transition-colors">
            <div className={`absolute top-0 right-0 w-2 h-2 m-2 rounded-full ${!node.online ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`} />
            <div className="text-xs text-gray-500 font-mono mb-1">NODE_{node.id}</div>
            <div className="text-xl font-light">{node.online ? 'Online' : 'Offline'}</div>
            <div className="mt-2 h-1 w-full bg-white/10 overflow-hidden">
              <div className={`h-full transition-all duration-500 ease-out ${!node.online ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${node.mem}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RigConnectionView = () => (
  <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
    <div className="flex items-center gap-2 border-b border-white/10 pb-4">
      <Network className="text-purple-400" size={18} />
      <h2 className="font-mono text-sm uppercase tracking-widest">Active Rig Connections</h2>
    </div>
    <div className="flex flex-col gap-2">
      {['Alpha_Rig', 'Theta_Rig', 'Zeta_Core'].map((rig, i) => (
        <div key={rig} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
          <div className="flex items-center gap-3">
            <Zap className={`size-4 ${i === 1 ? 'text-yellow-400 animate-pulse' : 'text-purple-400'}`} />
            <span className="font-mono text-sm text-gray-300">{rig}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500 font-mono">{100 + i * 45} TH/s</span>
            <span className={`text-xs font-mono uppercase ${i===1?'text-yellow-400':'text-green-400'}`}>{i===1?'SYNCING':'STABLE'}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TelemetryChart = () => (
  <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
    <div className="flex items-center gap-2 border-b border-white/10 pb-4">
      <Activity className="text-green-400" size={18} />
      <h2 className="font-mono text-sm uppercase tracking-widest">Global Telemetry Stream</h2>
    </div>
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockTelemetry} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="time" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
          <YAxis stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', fontFamily: 'monospace' }}
            itemStyle={{ color: '#fff' }}
          />
          <Area type="monotone" dataKey="cpu" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCpu)" />
          <Area type="monotone" dataKey="net" stroke="#10b981" fillOpacity={1} fill="url(#colorNet)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const LiveSystemLogs = () => {
  const [logs, setLogs] = useState<{ id: number, text: string, type: 'info' | 'warn' | 'error' | 'success' | 'aura' }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let idCounter = 0;
    const interval = setInterval(() => {
      const msgs: { text: string, type: 'info' | 'warn' | 'error' | 'success' | 'aura' }[] = [
        { text: '[SYS] Heartbeat signal received from Theta_Rig', type: 'info' },
        { text: '[OK] Block validation successful in region US-E4', type: 'success' },
        { text: '[WARN] Node 3 connection lost - retrying', type: 'error' },
        { text: '[AURA] Privately monitoring Rig operations for Tyler', type: 'aura' },
        { text: '[NET] Handshake complete with Alpha_Rig cluster', type: 'info' },
        { text: '[SYS] Recalibrating neural load balancer...', type: 'info' },
        { text: '[AURA] Node upgrades automatically implemented in terminal', type: 'aura' },
        { text: '[OK] Packet stream secured and encrypted', type: 'success' },
      ];
      const msg = msgs[Math.floor(Math.random() * msgs.length)];
      
      setLogs((prev) => {
        const newLogs = [...prev, { id: ++idCounter, ...msg }];
        if (newLogs.length > 50) return newLogs.slice(newLogs.length - 50);
        return newLogs;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-4">
        <Terminal className="text-gray-400" size={18} />
        <h2 className="font-mono text-sm uppercase tracking-widest">Live System Events</h2>
      </div>
      <div 
        ref={scrollRef}
        className="h-48 overflow-y-auto custom-scrollbar font-mono text-[10px] sm:text-xs flex flex-col gap-1.5"
      >
        {logs.map((log) => (
          <div key={log.id} className={`
            ${log.type === 'warn' ? 'text-yellow-400' : ''}
            ${log.type === 'error' ? 'text-red-400' : ''}
            ${log.type === 'success' ? 'text-green-400' : ''}
            ${log.type === 'info' ? 'text-gray-400' : ''}
            ${log.type === 'aura' ? 'text-pink-400' : ''}
          `}>
            <span className="opacity-50 mr-2">{new Date().toLocaleTimeString(undefined, { hour12: false })}</span>
            {'>'} {log.text}
          </div>
        ))}
        {logs.length === 0 && <div className="text-gray-600 animate-pulse">Awaiting events...</div>}
      </div>
    </div>
  );
};

export const UnifiedOverwatchNexus = () => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-light tracking-tight mb-2">Unified Overwatch Nexus</h1>
        <p className="text-gray-400 font-mono text-sm">System-wide performance aggregation and hardware lifecycle management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NodeHostDashboard />
        <RigConnectionView />
        <TelemetryChart />
        <LiveSystemLogs />
      </div>
    </div>
  );
};
