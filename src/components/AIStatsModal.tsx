import React from 'react';
import { motion } from 'motion/react';
import { X, Cpu, CheckCircle2 } from 'lucide-react';
import { AIStats } from '../types';
import { soundFx } from '../utils/audio';

interface AIStatsModalProps {
  stats: AIStats;
  onClose: () => void;
}

export const AIStatsModal: React.FC<AIStatsModalProps> = ({ stats, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="relative w-full max-w-md bg-gradient-to-b from-purple-950 via-slate-900 to-black border-2 border-purple-500 rounded-3xl p-6 shadow-[0_0_50px_rgba(179,102,255,0.6)] text-white max-h-[85vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            soundFx.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 text-purple-300 hover:text-white bg-purple-900/60 p-1.5 rounded-full border border-purple-500/50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4 border-b border-purple-500/40 pb-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-900/80 border border-emerald-400 flex items-center justify-center shadow-[0_0_15px_#00ff88]">
            <Cpu className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-400 to-amber-300">
              🤖 AI NEURAL DASHBOARD
            </h3>
            <p className="text-xs text-purple-300 font-mono">WinGo 1M Real-time Analytics</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="space-y-3 font-mono text-xs">
          <div className="bg-black/60 border border-purple-500/40 p-3 rounded-2xl space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-purple-300">Overall Accuracy:</span>
              <span className="text-emerald-400 font-black text-base">{stats.accuracy}</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-purple-500/30">
              <div
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-emerald-400 rounded-full"
                style={{ width: stats.accuracy }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="bg-purple-950/60 border border-purple-500/40 p-2.5 rounded-xl">
              <div className="text-[10px] text-purple-400">BEST ACCURACY</div>
              <div className="text-lg font-black text-amber-300">{stats.bestAccuracy}</div>
            </div>

            <div className="bg-purple-950/60 border border-purple-500/40 p-2.5 rounded-xl">
              <div className="text-[10px] text-purple-400">WIN RATE</div>
              <div className="text-lg font-black text-emerald-400">{stats.winRate}</div>
            </div>

            <div className="bg-purple-950/60 border border-purple-500/40 p-2.5 rounded-xl">
              <div className="text-[10px] text-purple-400">TOTAL PREDICTIONS</div>
              <div className="text-lg font-black text-purple-200">{stats.totalPredictions}</div>
            </div>

            <div className="bg-purple-950/60 border border-purple-500/40 p-2.5 rounded-xl">
              <div className="text-[10px] text-purple-400">JACKPOTS HIT</div>
              <div className="text-lg font-black text-amber-300">{stats.jackpotCount}</div>
            </div>
          </div>

          <div className="bg-black/60 border border-purple-500/40 p-3 rounded-2xl space-y-1.5">
            <div className="flex justify-between">
              <span className="text-purple-300">Status:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Trained & Synced
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-300">Neural Epochs:</span>
              <span className="text-amber-300 font-bold">{stats.epochs}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-300">Pattern Matching Engine:</span>
              <span className="text-cyan-400 font-bold">Markov + Bayesian</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            onClose();
          }}
          className="w-full mt-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-2.5 rounded-xl border border-purple-400 shadow-[0_0_15px_rgba(179,102,255,0.5)] active:scale-95 transition-all text-xs"
        >
          CLOSE DASHBOARD
        </button>
      </motion.div>
    </div>
  );
};
