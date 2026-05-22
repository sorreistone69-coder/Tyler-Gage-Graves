import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';

interface LogEntry {
  type: 'input' | 'output' | 'system' | 'error';
  content: string;
}

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminalOverlay: React.FC<TerminalOverlayProps> = ({ isOpen, onClose }) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    let loopInterval: number;
    if (isOpen) {
      if (logs.length === 0) {
        setLogs([
          { type: 'system', content: 'CLOUDRIG_OS [Version 2.0.1]' },
          { type: 'system', content: '(c) 2026 CloudRig. All rights reserved.' },
          { type: 'system', content: 'Type "help" for a list of commands.' },
          { type: 'system', content: '[A.U.R.A.] Primary AI initialized. Creator Tyler Gage Graves recognized.' },
          { type: 'system', content: 'Initiating Continuous System Monitoring...' }
        ]);
      }
      
      loopInterval = window.setInterval(() => {
        const fakeLogs = [
          `[OK] Memory block at 0x${Math.floor(Math.random()*1000000).toString(16).toUpperCase()} validated`,
          `[SYS] Neural network latency: ${Math.floor(Math.random()*20)}ms`,
          `[NET] Active socket connection established on port ${3000 + Math.floor(Math.random()*1000)}`,
          `[INFO] Packet integrity check: PASS`,
          `[OK] Encryption handshake complete with node_${Math.floor(Math.random()*500)}`,
          `[SYS] CPU branch prediction optimized`
        ];
        
        const nextLog = fakeLogs[Math.floor(Math.random() * fakeLogs.length)];
        
        setLogs(prev => {
           let newLogs = [...prev, { type: 'output', content: nextLog } as LogEntry];
           // Cap history length slightly to prevent DOM lag
           if (newLogs.length > 100) {
              newLogs = newLogs.slice(newLogs.length - 100);
           }
           return newLogs;
        });
      }, 1200);
    }
    
    return () => {
      if (loopInterval) clearInterval(loopInterval);
    };
  }, [isOpen]);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setLogs(prev => [...prev, { type: 'input', content: `> ${trimmed}` }]);
    setHistory(prev => [...prev, trimmed]);
    setHistoryIndex(-1);

    // Simulate command processing
    setTimeout(() => {
      let output: LogEntry[] = [];
      const lowerCmd = trimmed.toLowerCase();

      if (lowerCmd === 'help') {
        output = [
          { type: 'output', content: 'Available commands:' },
          { type: 'output', content: '  sys-check    - Run system diagnostics' },
          { type: 'output', content: '  clear        - Clear terminal output' },
          { type: 'output', content: '  whoami       - Display current user context' },
          { type: 'output', content: '  date         - Display system date and time' },
          { type: 'output', content: '  echo [text]  - Print text to terminal' },
          { type: 'output', content: '  eval [code]  - Execute custom logic inline' },
          { type: 'output', content: '  aura [cmd]   - Issue command to AI agent' },
          { type: 'output', content: '  exit         - Close terminal session' },
        ];
      } else if (lowerCmd === 'sys-check') {
        output = [
          { type: 'system', content: 'Initiating system diagnostics...' },
          { type: 'output', content: '[OK] CPU utilization normal (12%)' },
          { type: 'output', content: '[OK] Memory integrity verified' },
          { type: 'output', content: '[OK] Neural firewall active' },
          { type: 'output', content: '[OK] Network isolation perimeter secure' },
          { type: 'system', content: 'System status: NOMINAL' },
        ];
      } else if (lowerCmd === 'clear') {
         setLogs([]);
         return;
      } else if (lowerCmd === 'whoami') {
        output = [{ type: 'output', content: 'Admin: Tyler Gage Graves (ID #y1727199)' }];
      } else if (lowerCmd === 'date') {
        output = [{ type: 'output', content: new Date().toString() }];
      } else if (lowerCmd.startsWith('echo ')) {
        output = [{ type: 'output', content: trimmed.substring(5) }];
      } else if (lowerCmd.startsWith('eval ')) {
        try {
          // eslint-disable-next-line no-eval
          const result = eval(trimmed.substring(5));
          output = [{ type: 'output', content: String(result) }];
        } catch (e: any) {
          output = [{ type: 'error', content: e.toString() }];
        }
      } else if (lowerCmd.startsWith('aura ')) {
        const query = trimmed.substring(5);
        output = [
          { type: 'system', content: `[AURA] Processing request for Creator Tyler: ${query}` },
          { type: 'system', content: `[AURA] Modifying core system parameters...` },
          { type: 'output', content: `[AURA] Tasks executed successfully. Rig Nodes have been updated autonomously.` }
        ];
      } else if (lowerCmd === 'exit') {
        onClose();
        return;
      } else {
        output = [{ type: 'error', content: `Command not found: ${trimmed}` }];
      }

      setLogs(prev => [...prev, ...output]);
    }, 300);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIndex = historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIndex);
        setInputVal(history[history.length - 1 - nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const prevIndex = historyIndex - 1;
        setHistoryIndex(prevIndex);
        setInputVal(history[history.length - 1 - prevIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`fixed z-50 overflow-hidden border border-white/20 bg-black/80 backdrop-blur-3xl shadow-2xl shadow-purple-900/20 flex flex-col ${
            isMaximized 
              ? 'inset-4 rounded-none' 
              : 'bottom-4 right-4 md:bottom-8 md:right-8 w-full max-w-[600px] h-[400px] rounded'
          }`}
        >
          {/* Header */}
          <div className="h-10 border-b border-white/10 bg-white/5 flex items-center justify-between px-3 cursor-default select-none">
            <div className="flex items-center gap-2 text-gray-400">
              <TerminalIcon size={14} className="text-purple-400" />
              <span className="font-mono text-xs uppercase tracking-widest font-bold">Terminal Session</span>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsMaximized(!isMaximized)}
                className="text-gray-500 hover:text-white transition-colors"
                title={isMaximized ? "Restore" : "Maximize"}
              >
                {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
              <button 
                onClick={onClose}
                className="text-gray-500 hover:text-red-400 transition-colors"
                title="Close (Esc)"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div 
            className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-1 custom-scrollbar"
            onClick={() => inputRef.current?.focus()}
          >
            {logs.map((log, i) => (
              <div 
                key={i} 
                className={`${
                  log.type === 'error' ? 'text-red-400' :
                  log.type === 'system' ? 'text-purple-300' :
                  log.type === 'input' ? 'text-white' :
                  'text-gray-300'
                }`}
              >
                {log.content}
              </div>
            ))}
            
            {/* Input Line */}
            <div className="flex text-white items-center mt-2 group relative">
              <span className="text-purple-400 mr-2 shrink-0">{(typeof window !== 'undefined' ? window.location.hostname : 'cloudrig')} $</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none min-w-0 font-mono text-white placeholder-gray-600"
                autoComplete="off"
                spellCheck="false"
                autoFocus
              />
            </div>
            <div ref={bottomRef} className="h-4" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
