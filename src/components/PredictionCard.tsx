import React from 'react';
import { motion } from 'motion/react';
import { Volume2, Share2, Brain, RotateCcw, Lock, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { PredictionResult } from '../types';
import { soundFx, speakPrediction } from '../utils/audio';

interface PredictionCardProps {
  prediction: PredictionResult | null;
  periodNumber: string;
  timerSeconds: number;
  isUnlocked: boolean;
  onUnlockClick: () => void;
  onTrainAI: () => void;
  onResetAI: () => void;
  onToggleSound: () => void;
  soundEnabled: boolean;
  onShare: () => void;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({
  prediction,
  periodNumber,
  timerSeconds,
  isUnlocked,
  onUnlockClick,
  onTrainAI,
  onResetAI,
  onToggleSound,
  soundEnabled,
  onShare,
}) => {
  const handleSpeak = () => {
    soundFx.playClick();
    if (!prediction) return;
    const text = `RAMU BHAI VIP Prediction for period ${periodNumber.slice(-4)}: ${prediction.size}, matching number ${prediction.n1}, opposite number ${prediction.n2}. Confidence ${prediction.confidence} percent.`;
    speakPrediction(text);
  };

  return (
    <div className="w-full bg-gradient-to-b from-purple-950 via-slate-900 to-black border-2 border-purple-500 rounded-3xl p-4 sm:p-5 shadow-[0_0_40px_rgba(179,102,255,0.5)] relative overflow-hidden mb-3">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Period & Timer Row */}
      <div className="flex items-center justify-between bg-black/80 border border-purple-500/50 rounded-2xl px-4 py-2.5 mb-4 shadow-inner">
        <div>
          <div className="text-[10px] font-mono text-purple-300 uppercase tracking-wider">
            UPCOMING 1M PERIOD
          </div>
          <div className="text-lg sm:text-2xl font-black text-amber-300 font-mono drop-shadow-[0_0_10px_#ffd93d]">
            {periodNumber ? periodNumber.slice(-6) : '------'}
          </div>
        </div>

        {/* Timer Countdown */}
        <div className="flex items-center gap-2 border-l-2 border-purple-500/50 pl-4">
          <Clock className="w-5 h-5 text-purple-400 animate-spin" />
          <div className="text-xl sm:text-3xl font-black text-emerald-400 font-mono drop-shadow-[0_0_12px_#00ff88]">
            00:{timerSeconds.toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Locked Overlay state if password not verified */}
      {!isUnlocked ? (
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-purple-900/60 border-2 border-amber-400 flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.6)] animate-pulse">
            <Lock className="w-10 h-10 text-amber-300" />
          </div>
          <div>
            <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-purple-300">
              PREDICTION PANEL LOCKED 🔒
            </h3>
            <p className="text-xs text-purple-300 max-w-xs mt-1">
              Click below to verify VIP Passkey & launch RAMU BHAI Neural Scanner!
            </p>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onUnlockClick();
            }}
            className="bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-90 border-2 border-amber-300 text-white font-black px-6 py-3 rounded-2xl shadow-[0_0_25px_rgba(251,191,36,0.8)] text-sm flex items-center gap-2 active:scale-95 transition-all"
          >
            <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
            <span>UNLOCK VIP PREDICTION</span>
          </button>
        </div>
      ) : (
        /* Active Prediction Content */
        <div className="space-y-4">
          {/* AI Active Badge */}
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="bg-emerald-950/80 border border-emerald-500 text-emerald-400 px-3 py-0.5 rounded-full font-bold flex items-center gap-1.5 shadow-[0_0_10px_#00ff88]">
              <CheckCircle2 className="w-3.5 h-3.5" /> 🤖 NEURAL AI ACTIVE
            </span>
            <span className="text-purple-300">WinGo 1M Sync</span>
          </div>

          {/* Main Size Result (BIG or SMALL) */}
          <div className="text-center py-2">
            <motion.div
              key={prediction?.size || 'scan'}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl sm:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-300 to-amber-300 drop-shadow-[0_0_30px_rgba(179,102,255,0.9)]"
            >
              {prediction ? prediction.size : 'SCANNING...'}
            </motion.div>
          </div>

          {/* Number Balls (1 Matching Size + 1 Opposite Size) */}
          {prediction && (
            <div className="flex flex-col items-center gap-2">
              <div className="text-[11px] font-mono text-purple-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> PREDICTED NUMBERS (1 MATCH + 1 OPPOSITE):
              </div>
              <div className="flex justify-center gap-4">
                {/* N1 - Matching Size Number */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-900 border-2 border-amber-300 flex items-center justify-center text-2xl sm:text-3xl font-black text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.8)]">
                    {prediction.n1}
                  </div>
                  <span className="text-[9px] font-mono text-emerald-400 font-bold mt-1 bg-black/60 px-2 py-0.5 rounded border border-emerald-500/40">
                    MATCHING
                  </span>
                </div>

                {/* N2 - Opposite Size Number */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-pink-600 to-purple-950 border-2 border-purple-400 flex items-center justify-center text-2xl sm:text-3xl font-black text-purple-200 shadow-[0_0_20px_rgba(179,102,255,0.8)]">
                    {prediction.n2}
                  </div>
                  <span className="text-[9px] font-mono text-rose-400 font-bold mt-1 bg-black/60 px-2 py-0.5 rounded border border-rose-500/40">
                    OPPOSITE
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Confidence Meter */}
          {prediction && (
            <div className="bg-black/60 border border-purple-500/40 rounded-2xl p-3 space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-purple-300">Confidence odds:</span>
                <span className="font-bold text-amber-300">{prediction.confidence}% ({prediction.confidenceLevel})</span>
              </div>

              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-purple-600/40 p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-emerald-400 transition-all duration-500 shadow-[0_0_10px_#00ff88]"
                  style={{ width: `${prediction.confidence}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-purple-400">
                <span>Recommendation: <strong className="text-emerald-400">{prediction.recommendation}</strong></span>
                <span>Accuracy: <strong className="text-amber-300">{prediction.accuracy}%</strong></span>
              </div>
            </div>
          )}

          {/* Controls row */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
            <button
              onClick={handleSpeak}
              className="bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 py-2 rounded-xl text-purple-200 font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>SPEAK</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                onShare();
              }}
              className="bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 py-2 rounded-xl text-purple-200 font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
            >
              <Share2 className="w-4 h-4 text-cyan-400" />
              <span>SHARE</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                onTrainAI();
              }}
              className="bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 py-2 rounded-xl text-purple-200 font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
            >
              <Brain className="w-4 h-4 text-emerald-400" />
              <span>TRAIN AI</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                onResetAI();
              }}
              className="bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 py-2 rounded-xl text-purple-200 font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4 text-rose-400" />
              <span>RESET AI</span>
            </button>

            <button
              onClick={onToggleSound}
              className="col-span-2 sm:col-span-1 bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 py-2 rounded-xl text-purple-200 font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition-all"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>{soundEnabled ? 'SOUND ON' : 'MUTE'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
