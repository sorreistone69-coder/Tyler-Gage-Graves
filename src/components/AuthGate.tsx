import { useState, useEffect, useRef } from 'react';
import { Scan, Shield, Lock, Unlock, AlertTriangle } from 'lucide-react';

export const AuthGate = ({ onVerified }: { onVerified: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<'waiting' | 'scanning' | 'verified'>('waiting');
  const [progress, setProgress] = useState(0);
  const [cameraError, setCameraError] = useState(false);

  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera access denied or unavailable", err);
        setCameraError(true);
      }
    };
    initCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleScan = () => {
    if (cameraError) {
      // Allow bypass if camera is blocked/unavailable so the app remains usable in strict environments
      setStatus('verified');
      setTimeout(() => onVerified(), 1500);
      return;
    }
    
    setStatus('scanning');
    setProgress(0);

    let p = 0;
    const interval = setInterval(() => {
      p += Math.floor(Math.random() * 8) + 2;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setStatus('verified');
        setTimeout(() => {
          onVerified();
        }, 2000);
      }
      setProgress(p);
    }, 150);
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans items-center justify-center relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen z-0" />
      
      <div className="z-10 bg-black/60 border border-white/10 backdrop-blur-xl p-8 flex flex-col items-center max-w-md w-full relative">
        {/* Top Decorative Lines */}
        <div className="absolute top-0 left-0 w-8 h-px bg-blue-500" />
        <div className="absolute top-0 left-0 w-px h-8 bg-blue-500" />
        <div className="absolute bottom-0 right-0 w-8 h-px bg-blue-500" />
        <div className="absolute bottom-0 right-0 w-px h-8 bg-blue-500" />

        <div className="mb-6 flex flex-col items-center gap-2">
          {status === 'verified' ? (
            <Unlock className="text-green-400 size-10" />
          ) : (
            <Lock className="text-blue-400 size-10" />
          )}
          <h1 className="font-mono text-xl tracking-widest uppercase">
            Restricted Access Layer
          </h1>
          <p className="text-gray-500 font-mono text-[10px] uppercase text-center mt-2 max-w-xs">
            Biometric Authorization Required for CLOUDRIG_OS
          </p>
        </div>

        <div className="w-full aspect-square border border-white/10 bg-black/40 relative mb-8 flex items-center justify-center overflow-hidden">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${status === 'verified' ? 'opacity-20' : 'opacity-80'}`} 
            style={{ transform: 'scaleX(-1)' }}
          />
          
          <div className="absolute inset-0 border-[3px] border-black/50 pointer-events-none" />
          
          {/* Scanning Overlay */}
          {status === 'scanning' && (
            <div className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-center">
              <div className="w-full h-full border-2 border-blue-500/50 shadow-[inset_0_0_20px_rgba(59,130,246,0.3)] animate-pulse" />
              <div 
                className="absolute left-0 w-full h-1 bg-blue-400/80 shadow-[0_0_15px_rgba(59,130,246,0.8)] z-20"
                style={{ top: `${progress}%`, transition: 'top 0.15s linear' }}
              />
              <Scan className="absolute text-blue-500/30 w-32 h-32 animate-[spin_4s_linear_infinite]" />
            </div>
          )}

          {/* Verification Success */}
          {status === 'verified' && (
            <div className="absolute inset-0 bg-green-500/10 pointer-events-none z-10 flex flex-col items-center justify-center gap-3 backdrop-blur-sm animate-in fade-in duration-500">
              <Shield className="text-green-400 size-12" />
              <div className="text-green-400 font-mono text-sm uppercase font-bold tracking-widest text-center px-4">
                Identity Confirmed<br/>
                <span className="text-white text-xs font-normal">Tyler Gage Graves</span><br/>
                <span className="text-gray-400 text-[10px]">(ID #y1727199)</span>
              </div>
            </div>
          )}

          {cameraError && status !== 'verified' && (
            <div className="absolute inset-0 bg-red-500/10 flex flex-col items-center justify-center p-4 text-center gap-2 z-10 backdrop-blur-sm">
               <AlertTriangle className="text-red-400 size-8 mb-2" />
               <div className="text-xs font-mono text-red-200">Camera Access Unavailable</div>
               <div className="text-[9px] font-mono text-red-400 opacity-80">Manual override enabled for Creator.</div>
            </div>
          )}
        </div>

        <div className="w-full space-y-4">
          <div className="h-1 w-full bg-white/10 relative overflow-hidden">
             <div 
               className={`absolute top-0 left-0 h-full transition-all duration-300 ${status === 'verified' ? 'bg-green-500' : 'bg-blue-500'}`} 
               style={{ width: `${progress}%` }} 
             />
          </div>
          <div className="flex justify-between font-mono text-[10px] text-gray-500 tracking-widest uppercase">
            <span>Status: {status === 'waiting' ? 'Awaiting Scan' : status === 'scanning' ? 'Analyzing Biometrics...' : 'Cleared'}</span>
            <span>{progress}%</span>
          </div>

          {status === 'waiting' && (
            <button
              onClick={handleScan}
              className="w-full py-4 border border-blue-500/30 bg-blue-500/10 text-blue-400 font-mono text-xs tracking-widest uppercase hover:bg-blue-500/20 transition-colors focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {cameraError ? 'Override Block (No Cam)' : 'Initiate Scan'}
            </button>
          )}

          {status === 'verified' && (
            <div className="w-full py-4 border border-green-500/30 bg-green-500/10 text-green-400 font-mono text-xs tracking-widest uppercase text-center focus:outline-none">
              Access Granted
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
