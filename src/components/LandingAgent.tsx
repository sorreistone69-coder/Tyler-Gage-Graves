import { useState, useEffect, useRef } from 'react';
import { Send, BrainCircuit, Activity } from 'lucide-react';

export const LandingAgent = ({ onEnterFullApp }: { onEnterFullApp: () => void }) => {
  const [chatLog, setChatLog] = useState<{id: number, sender: 'user'|'aura', text: string}[]>([
    { id: 1, sender: 'aura', text: 'I am Tyler Gage Graves, the Super Agent. I am monitoring the CloudRig architecture for you, Creator Tyler. How may I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [initProgress, setInitProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isInitializing) {
      let p = 0;
      const interval = setInterval(() => {
        p += Math.floor(Math.random() * 20) + 5;
        if (p >= 100) {
          p = 100;
          clearInterval(interval);
          setTimeout(() => setIsInitializing(false), 800);
        }
        setInitProgress(p);
      }, 150);
      return () => clearInterval(interval);
    }
  }, [isInitializing]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isProcessing) return;
    
    const userMsg = input.trim();
    setInput('');
    const newId = Date.now();
    
    setChatLog(prev => [...prev, { id: newId, sender: 'user', text: userMsg }]);
    setIsProcessing(true);
    
    try {
      // Use the actual backend API
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: userMsg,
          history: chatLog.map(l => ({ role: l.sender === 'user' ? 'user' : 'model', parts: l.text }))
        })
      });
      
      let reply = "";
      if (res.ok) {
         const data = await res.json();
         reply = data.message || "No response received.";
      } else {
         const err = await res.json();
         reply = `[SYSTEM ERROR] \${err.error || 'Failed to connect to AI Core'}`;
      }
      
      setChatLog(prev => [...prev, { id: newId + 1, sender: 'aura', text: reply }]);
      
      // If the user says something indicating they want to enter or bypass
      if (userMsg.toLowerCase().includes('enter') || userMsg.toLowerCase().includes('bypass') || userMsg.toLowerCase().includes('open os')) {
         setTimeout(() => {
           onEnterFullApp();
         }, 2000);
      }
    } catch (_) {
      setChatLog(prev => [...prev, { id: newId + 1, sender: 'aura', text: '[SYSTEM WARNING] Offline mode engaged. Neural link to Google Gemini unsuccessful.' }]);
    }

    setIsProcessing(false);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatLog, isProcessing]);

  if (isInitializing) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md pointer-events-auto">
        <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-700">
           <div className="w-24 h-24 rounded-full border border-blue-500/30 flex items-center justify-center bg-black/60 relative">
             <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse" />
             <BrainCircuit className="text-blue-400 relative z-10" size={40} />
             <div className="absolute inset-0 rounded-full border-t-2 border-blue-400 animate-spin" />
           </div>
           
           <div className="text-center">
             <h2 className="font-mono text-xl tracking-widest uppercase text-blue-100 mb-2">Initializing Super Agent</h2>
             <p className="font-mono text-[10px] uppercase tracking-widest text-blue-400 animate-pulse">Tyler Gage Graves Link Established</p>
           </div>

           <div className="w-64 max-w-sm mt-4">
             <div className="flex justify-between font-mono text-[10px] text-gray-500 tracking-widest uppercase mb-2">
               <span>Loading Matrix...</span>
               <span className="text-blue-400">{initProgress}%</span>
             </div>
             <div className="h-1 w-full bg-white/10 relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-blue-500 transition-all duration-150 ease-out shadow-[0_0_10px_rgba(59,130,246,0.8)]" 
                  style={{ width: `${initProgress}%` }} 
                />
             </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/40 backdrop-blur-sm pointer-events-auto">
       <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-4 animate-in slide-in-from-top-10 duration-1000">
         <div className="w-16 h-16 rounded-full border border-blue-500/30 flex items-center justify-center bg-black/60 relative">
           <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse" />
           <BrainCircuit className="text-blue-400 relative z-10" size={28} />
         </div>
         <div className="flex flex-col items-start bg-black/60 border border-white/10 p-3 rounded backdrop-blur-md">
           <h1 className="font-mono text-lg tracking-widest uppercase text-blue-100 flex items-center gap-2">
             Super Agent
             <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 font-mono text-[10px] rounded tracking-widest uppercase animate-pulse">Online</span>
           </h1>
           <p className="text-gray-400 font-mono text-[10px] mt-1 uppercase tracking-widest">Tyler Gage Graves</p>
         </div>
         
         <button 
           onClick={onEnterFullApp}
           className="ml-8 px-4 py-2 border border-white/20 bg-white/5 hover:bg-white/10 text-white font-mono text-[10px] uppercase tracking-widest transition-colors backdrop-blur-md"
         >
           Access OS
         </button>
       </div>

       {/* Chat Area */}
       <div className="w-full max-w-4xl mx-auto mb-8 px-4 flex flex-col items-center">
          <div className="w-full max-h-[50vh] overflow-y-auto mb-4 custom-scrollbar px-2 space-y-4" ref={scrollRef}>
             {chatLog.map(msg => (
                <div key={msg.id} className={`flex \${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4`}>
                  <div className={`max-w-[85%] p-4 rounded font-mono text-sm leading-relaxed whitespace-pre-wrap border backdrop-blur-md \${
                    msg.sender === 'user' 
                      ? 'bg-blue-900/40 border-blue-500/30 text-blue-50' 
                      : 'bg-black/80 border-white/10 text-gray-300'
                  }`}>
                    <div className={`text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2 \${
                      msg.sender === 'user' ? 'text-blue-400 justify-end' : 'text-gray-500'
                    }`}>
                      {msg.sender === 'user' ? 'Creator (Tyler)' : 'Super Agent (Tyler)'}
                    </div>
                    {msg.text}
                  </div>
                </div>
             ))}
             {isProcessing && (
                <div className="flex justify-start animate-in fade-in">
                  <div className="bg-black/80 border border-white/10 text-gray-400 rounded p-4 font-mono text-xs flex items-center gap-3 backdrop-blur-md">
                    <Activity className="size-4 animate-spin text-blue-500" />
                    <span>Googling relevant laws and analyzing directives...</span>
                  </div>
                </div>
             )}
          </div>

          <div className="relative w-full">
            {/* Mist Effect */}
            <div className="absolute -top-32 left-0 w-full h-32 pointer-events-none flex justify-center overflow-hidden">
               <div className="w-full max-w-2xl h-full bg-gradient-to-t from-blue-500/20 via-blue-500/5 to-transparent blur-3xl animate-[pulse_4s_ease-in-out_infinite] opacity-60 mix-blend-screen" />
               <div className="absolute bottom-0 w-[150%] h-[150%] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj4KICAgIDxmaWx0ZXIgaWQ9Im5vaXNlRmlsdGVyIj4KICAgICAgICA8ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMSIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPgogICAgPC9maWx0ZXI+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgibm9pc2VGaWx0ZXIpIiBvcGFjaXR5PSIwLjA1Ii8+Cjwvc3ZnPg==')] opacity-30 animate-[slide_20s_linear_infinite] pointer-events-none" />
            </div>

            <form onSubmit={handleSend} className="relative z-10 w-full bg-black/80 border border-blue-500/30 backdrop-blur-xl rounded-lg p-2 shadow-[0_0_50px_rgba(59,130,246,0.1)]">
              <div className="flex items-end gap-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Communicate with Super Agent. Type your request..."
                  className="flex-1 min-h-[60px] max-h-[200px] bg-transparent border-none text-white font-mono text-sm p-3 focus:outline-none focus:ring-0 resize-none custom-scrollbar placeholder-gray-600"
                  spellCheck={false}
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isProcessing}
                  className="mb-1 mr-1 h-12 px-6 bg-blue-600/20 border border-blue-500/50 text-blue-300 hover:bg-blue-600/40 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all rounded flex items-center justify-center shrink-0"
                >
                  <Send size={18} className={isProcessing ? "opacity-50" : ""} />
                </button>
              </div>
            </form>
          </div>
       </div>
    </div>
  );
};
