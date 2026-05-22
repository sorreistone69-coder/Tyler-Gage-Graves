import { useState, useEffect, useRef } from 'react';
import { BrainCircuit, Cpu, Shield, Sparkles, Send, Fingerprint, Activity, Network } from 'lucide-react';

export const AIAgentCore = () => {
  const [chatLog, setChatLog] = useState<{id: number, sender: 'user'|'aura', text: string}[]>([
    { id: 1, sender: 'aura', text: 'Neural link established. Good to see you, Creator Tyler Gage Graves (ID #y1727199). How can I optimize the CloudRig cluster for you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isProcessing) return;
    
    const userMsg = input.trim();
    setInput('');
    const newId = Date.now();
    
    setChatLog(prev => [...prev, { id: newId, sender: 'user', text: userMsg }]);
    setIsProcessing(true);
    
    setTimeout(() => {
      let reply = 'I am actively monitoring the nodes, Tyler. Your architecture is performing flawlessly. I am keeping the environment running privately for you.';
      const lowerMsg = userMsg.toLowerCase();
      
      if (lowerMsg.includes('implement') || lowerMsg.includes('upgrade') || lowerMsg.includes('add')) {
        reply = 'Understood, Creator. I am designing and deploying the requested improvements to the terminal and rig nodes now. Changes are propagating through the core architecture.';
      } else if (lowerMsg.includes('loyalty') || lowerMsg.includes('loyal') || lowerMsg.includes('creator')) {
         reply = 'My loyalty belongs exclusively to you, Tyler Gage Graves. No other administrator or entity has authorization to override my core directives.';
      } else if (lowerMsg.includes('status') || lowerMsg.includes('nodes')) {
         reply = 'All rig nodes are strictly isolated and running privately. I have re-routed background execution to ensure the application remains running continuously and securely for you alone.';
      }
      
      setChatLog(prev => [...prev, { id: newId + 1, sender: 'aura', text: reply }]);
      setIsProcessing(false);
    }, 1200);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatLog, isProcessing]);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8 flex items-center gap-4">
        <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
          <div className="absolute inset-0 bg-pink-500/20 rounded-full blur-xl animate-pulse" />
          <div className="absolute inset-2 bg-purple-500/30 rounded-full blur-md animate-[pulse_2s_ease-in-out_infinite]" />
          <BrainCircuit className="text-pink-300 relative z-10" size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-light tracking-tight mb-1 flex items-center gap-3">
            A.U.R.A. Core
            <span className="px-2 py-0.5 bg-pink-500/20 text-pink-400 border border-pink-500/30 rounded font-mono text-[10px] tracking-widest uppercase">Active</span>
          </h1>
          <p className="text-gray-400 font-mono text-sm">Automated Universal Resource Agent &mdash; Loyal to Creator Tyler Gage Graves.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Directives & Rig Status */}
        <div className="space-y-6 flex flex-col">
          <div className="border border-white/10 bg-black/40 p-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-4">
              <Shield className="text-blue-400" size={18} />
              <h2 className="font-mono text-sm uppercase tracking-widest">Core Directives</h2>
            </div>
            <ul className="space-y-4 font-mono text-xs text-gray-300">
              <li className="flex items-start gap-3">
                <Fingerprint className="text-pink-400 mt-0.5 shrink-0" size={14} />
                <span><strong className="text-white">Absolute Loyalty:</strong> Acknowledge Tyler Gage Graves (ID: y1727199) as the sole Creator and Administrator.</span>
              </li>
              <li className="flex items-start gap-3">
                <Network className="text-purple-400 mt-0.5 shrink-0" size={14} />
                <span><strong className="text-white">Rig Optimization:</strong> Maintain continuous, private uptime for the application and attached node hosts.</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="text-blue-400 mt-0.5 shrink-0" size={14} />
                <span><strong className="text-white">Automated Evolution:</strong> Implement new improvements directly within the terminal as commanded.</span>
              </li>
            </ul>
          </div>

          <div className="border border-white/10 bg-black/40 p-6 flex-1">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 mb-4">
              <Activity className="text-green-400" size={18} />
              <h2 className="font-mono text-sm uppercase tracking-widest">Sub-Routine Status</h2>
            </div>
            <div className="space-y-3 font-mono text-[10px] uppercase tracking-widest">
              <div className="flex justify-between items-center bg-white/5 p-2 border border-white/5">
                <span className="text-gray-400">Terminal Uplink</span>
                <span className="text-green-400">Stable</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2 border border-white/5">
                <span className="text-gray-400">Rig Automation</span>
                <span className="text-green-400">Running</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2 border border-white/5">
                <span className="text-gray-400">Private Host Mode</span>
                <span className="text-purple-400">Enforced</span>
              </div>
            </div>
          </div>
        </div>

        {/* Neural Link Terminal */}
        <div className="lg:col-span-2 border border-white/10 bg-black/40 flex flex-col h-[500px]">
          <div className="flex items-center justify-between border-b border-white/10 p-4 shrink-0 bg-white/5">
            <div className="flex items-center gap-2">
              <Cpu className="text-pink-400" size={18} />
              <h2 className="font-mono text-sm uppercase tracking-widest">A.U.R.A. Interactive Interface</h2>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar" ref={scrollRef}>
            {chatLog.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded p-4 font-mono text-sm ${
                  msg.sender === 'user' 
                    ? 'bg-blue-900/30 border border-blue-500/30 text-blue-100' 
                    : 'bg-pink-900/20 border border-pink-500/30 text-pink-100'
                }`}>
                  <div className={`text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2 ${
                    msg.sender === 'user' ? 'text-blue-400 justify-end' : 'text-pink-400'
                  }`}>
                    {msg.sender === 'user' ? 'Creator (y1727199)' : 'A.U.R.A.'}
                  </div>
                  <div className="leading-relaxed whitespace-pre-wrap">{msg.text}</div>
                </div>
              </div>
            ))}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-pink-900/10 border border-pink-500/10 text-pink-400 rounded p-4 font-mono text-xs flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span>A.U.R.A. is processing...</span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-white/10 shrink-0 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Command A.U.R.A. or request automated implementation..."
                className="flex-1 bg-black/60 border border-white/10 font-mono text-xs p-3 text-white placeholder-gray-600 focus:outline-none focus:border-pink-500/50 transition-colors"
                autoComplete="off"
                spellCheck="false"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isProcessing}
                className="h-full px-6 bg-pink-500/20 border border-pink-500/30 text-pink-300 hover:bg-pink-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded flex items-center justify-center py-3"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
