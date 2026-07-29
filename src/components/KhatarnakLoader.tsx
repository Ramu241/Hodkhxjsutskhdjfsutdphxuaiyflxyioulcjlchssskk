import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Cpu, Zap, Lock, CheckCircle } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface KhatarnakLoaderProps {
  onComplete: () => void;
}

export const KhatarnakLoader: React.FC<KhatarnakLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIATING QUANTUM NEURAL SYNC...');

  useEffect(() => {
    const statuses = [
      'INITIATING QUANTUM NEURAL SYNC...',
      'CONNECTING TO BINGO 1M ENCRYPTED PIPELINE...',
      'BYPASSING SECURITY FIREWALL...',
      'CALCULATING ALGORITHMIC ODDS & NUMBERS...',
      'VERIFYING VIP ENCRYPTION PASSKEY...',
      'RAMU BHAI VIP PREDICTION PANEL ACTIVATED! 🔥'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2.2;
        soundFx.playScanBeep(700 + next * 5);

        if (next >= 20 && currentStep === 0) {
          currentStep = 1;
          setStatusText(statuses[1]);
        } else if (next >= 40 && currentStep === 1) {
          currentStep = 2;
          setStatusText(statuses[2]);
        } else if (next >= 60 && currentStep === 2) {
          currentStep = 3;
          setStatusText(statuses[3]);
        } else if (next >= 80 && currentStep === 3) {
          currentStep = 4;
          setStatusText(statuses[4]);
        } else if (next >= 98 && currentStep === 4) {
          currentStep = 5;
          setStatusText(statuses[5]);
        }

        if (next >= 100) {
          clearInterval(interval);
          soundFx.playJackpotTune();
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        return next;
      });
    }, 90); // ~4.5s total duration

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-xl p-6 text-white overflow-hidden">
      {/* Matrix cyber grid animation */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black pointer-events-none" />

      {/* Cyber pulse ring */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        className="relative w-40 h-40 rounded-full border-4 border-dashed border-purple-500/60 shadow-[0_0_50px_rgba(179,102,255,0.8)] flex items-center justify-center mb-8"
      >
        <div className="w-28 h-28 rounded-full border-2 border-purple-400 border-t-emerald-400 animate-spin flex items-center justify-center">
          <Cpu className="w-12 h-12 text-purple-400 animate-pulse" />
        </div>
      </motion.div>

      {/* Title Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 drop-shadow-[0_0_15px_rgba(179,102,255,0.9)]">
          ㉨‿╯RAMUㅤᏴᎻᎪᏆ। 🔥🔥㉨'
        </h2>
        <div className="flex items-center justify-center gap-2 mt-2 text-xs font-mono text-purple-300 tracking-widest uppercase">
          <ShieldAlert className="w-4 h-4 text-emerald-400 animate-bounce" />
          <span>VIP PREDICTION AUTHENTICATING</span>
          <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
        </div>
      </motion.div>

      {/* Progress Counter */}
      <div className="w-full max-w-md bg-purple-950/60 border-2 border-purple-500/80 rounded-2xl p-4 shadow-[0_0_30px_rgba(179,102,255,0.4)] backdrop-blur-md">
        <div className="flex justify-between items-center mb-2 font-mono text-sm">
          <span className="text-purple-300 font-bold flex items-center gap-2">
            <Lock className="w-4 h-4 text-purple-400" /> SYSTEM DECRYPTING...
          </span>
          <span className="text-emerald-400 font-black text-lg">{Math.floor(progress)}%</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-4 bg-black/80 rounded-full overflow-hidden border border-purple-600/50 p-0.5 shadow-inner">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-emerald-400 shadow-[0_0_15px_#00ff88]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status Text */}
        <div className="mt-4 text-center font-mono text-xs text-amber-300 h-6 flex items-center justify-center gap-2">
          {progress >= 100 ? (
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle className="w-4 h-4" /> VERIFICATION COMPLETE! ACCESS GRANTED
            </span>
          ) : (
            <span className="animate-pulse">{statusText}</span>
          )}
        </div>
      </div>

      {/* Cyber footer info */}
      <div className="mt-8 text-center text-[10px] text-purple-400/80 font-mono tracking-widest uppercase">
        ⚡ WinGo 1M Real-Time AI Neural Bypass Engine • RAMU BHAI SPECIAL ⚡
      </div>
    </div>
  );
};
