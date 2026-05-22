import { useState, useEffect } from 'react';
import { Radio, Video, Edit3, Disc, PlayCircle, PauseCircle, Settings2, Code, Play } from 'lucide-react';

const NativeFMRadio = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-[50px] -mr-16 -mt-16 pointer-events-none" />
      <div className="flex items-center justify-between border-b border-white/10 pb-4 z-10">
        <div className="flex items-center gap-2">
          <Radio className="text-orange-400" size={18} />
          <h2 className="font-mono text-sm uppercase tracking-widest">Native FM Radio</h2>
        </div>
        <div className={`px-2 py-0.5 transition-colors ${isPlaying ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'} text-[10px] font-mono tracking-widest rounded border`}>
          {isPlaying ? 'LIVE' : 'PAUSED'}
        </div>
      </div>
      <div className="flex items-center gap-6 z-10 mt-2">
        <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-white/5 relative group-hover:border-orange-500/50 transition-colors shrink-0">
          <Disc className={`text-gray-400 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`} size={24} />
          <div 
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 rounded-full cursor-pointer hover:bg-black/80"
          >
            {isPlaying ? <PauseCircle className="text-white" size={24} /> : <PlayCircle className="text-white" size={24} />}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-orange-400 font-mono tracking-widest mb-1 transition-colors">{isPlaying ? 'NOW PLAYING' : 'READY TO PLAY'}</div>
          <div className="text-lg text-white font-light">CloudRig Ambient Vol. 4</div>
          <div className="text-sm text-gray-500">Neural Sync Frequencies</div>
        </div>
      </div>
      <div className="w-full bg-white/5 h-1 mt-2 z-10 relative">
        <div className={`absolute top-0 left-0 h-full w-[65%] transition-colors ${isPlaying ? 'bg-orange-500' : 'bg-gray-500'}`} />
      </div>
    </div>
  );
};

const ScriptInjector = () => {
  const [code, setCode] = useState('const status = "NOMINAL";\nreturn {\n  system: status,\n  uptime: process.uptime\n};');
  const [output, setOutput] = useState<string>('');

  const executeScript = () => {
    try {
      const mockContext = { process: { uptime: Math.floor(Math.random() * 10000) } };
      // eslint-disable-next-line no-new-func
      const f = new Function('process', code);
      const result = f(mockContext.process);
      setOutput(typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result));
    } catch (err: any) {
      setOutput(`[ERROR]: ${err.message}`);
    }
  };

  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 shrink-0">
        <div className="flex items-center gap-2">
          <Code className="text-blue-400" size={18} />
          <h2 className="font-mono text-sm uppercase tracking-widest">Script Injector</h2>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-24 bg-black/60 border border-white/10 text-green-400 font-mono text-xs p-3 focus:outline-none focus:border-blue-500/50 resize-none custom-scrollbar"
          spellCheck={false}
        />
        <button
          onClick={executeScript}
          className="w-full flex justify-center items-center gap-2 px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-mono tracking-widest uppercase transition-colors"
        >
          <Play size={14} /> Execute Injection
        </button>
        {output && (
          <div className="p-3 bg-white/5 border border-white/10 h-24 overflow-y-auto custom-scrollbar font-mono text-xs whitespace-pre-wrap">
            <span className="text-gray-500">Output:</span>
            <div className={`mt-1 break-words ${output.startsWith('[ERROR]') ? 'text-red-400' : 'text-gray-300'}`}>
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const CreationStudio = () => {
  const [pipelineProgress, setPipelineProgress] = useState(72);

  useEffect(() => {
    const int = setInterval(() => {
      setPipelineProgress(prev => (prev >= 100 ? 0 : prev + Math.floor(Math.random() * 5)));
    }, 1000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="border border-white/10 bg-black/40 p-6 flex flex-col gap-4 md:col-span-2">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Edit3 className="text-pink-400" size={18} />
          <h2 className="font-mono text-sm uppercase tracking-widest">Creation Studio Engine</h2>
        </div>
        <Settings2 className="text-gray-500 hover:text-white cursor-pointer transition-colors" size={18} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
        <div className="border border-white/5 bg-white/[0.02] p-4 flex flex-col justify-center items-center gap-3 hover:bg-white/[0.05] cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <Video className="text-gray-300" size={18} />
          </div>
          <div className="text-sm font-mono text-gray-400">New Render Target</div>
        </div>
        
        <div className="col-span-2 border border-white/5 bg-white/[0.02] p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-[10px] text-pink-400 font-mono uppercase tracking-widest mb-1">Active Pipeline</div>
              <div className="text-base text-gray-200">Holographic Asset Pack_v2</div>
            </div>
            <span className="text-xs font-mono text-gray-500">{pipelineProgress}%</span>
          </div>
          <div className="w-full bg-white/10 h-1 mt-2">
            <div className="h-full bg-pink-500 transition-all duration-500 ease-out" style={{ width: `${pipelineProgress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const OperationsNexus = () => {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-light tracking-tight mb-2">Operations Nexus</h1>
        <p className="text-gray-400 font-mono text-sm">Creative suites, broadcast control, and master script injections.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NativeFMRadio />
        <ScriptInjector />
        <CreationStudio />
      </div>
    </div>
  );
};
