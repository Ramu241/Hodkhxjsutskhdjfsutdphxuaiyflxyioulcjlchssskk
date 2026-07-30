import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, LayoutDashboard, X, Minimize2, Sparkles, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';
import { PredictionResult } from '../types';
import { soundFx } from '../utils/audio';
import { NumberBall } from './NumberBall';
import catgirlAvatar from '../assets/images/catgirl_avatar_1785379250238.jpg';

interface GameIframeViewProps {
  isVisible: boolean;
  onSwitchToPanel: () => void;
  currentPrediction: PredictionResult | null;
  currentPeriod: string;
  timerSeconds: number;
  consecutiveLosses?: number;
}

export const GameIframeView: React.FC<GameIframeViewProps> = ({
  isVisible,
  onSwitchToPanel,
  currentPrediction,
  currentPeriod,
  timerSeconds,
  consecutiveLosses = 0,
}) => {
  const gameUrl = 'https://bdgwinmy.cc//#/register?invitationCode=8261315097340';
  const [showFloatingPanel, setShowFloatingPanel] = useState<boolean>(true);

  return (
    <div
      className={`fixed inset-0 z-40 bg-black flex flex-col transition-all duration-300 ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'
      }`}
    >
      {/* Top Floating Control Bar */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-purple-950 border-b-2 border-purple-500/80 px-3 py-2 flex items-center justify-between text-white shadow-[0_4px_20px_rgba(179,102,255,0.4)] shrink-0 z-50">
        {/* Switch back to Prediction Panel */}
        <button
          onClick={() => {
            soundFx.playClick();
            onSwitchToPanel();
          }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 border border-amber-300 px-3.5 py-1.5 rounded-xl text-xs font-black shadow-[0_0_15px_rgba(179,102,255,0.6)] flex items-center gap-1.5 active:scale-95 transition-all"
        >
          <LayoutDashboard className="w-4 h-4 text-amber-300" />
          <span>PREDICTION PANEL</span>
        </button>

        {/* VIP Title indicator */}
        <div className="text-xs font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-purple-300">
          ㉨‿╯RAMUㅤᏴᎻᎪᏆ VIP
        </div>

        {/* External direct link fallback */}
        <a
          href={gameUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-purple-950/80 hover:bg-purple-900 border border-purple-500/60 p-1.5 px-2.5 rounded-xl text-purple-300 flex items-center gap-1 text-[11px] font-bold"
          title="Open direct browser tab"
        >
          <ExternalLink className="w-4 h-4 text-amber-300" />
          <span className="hidden md:inline">Open Browser Tab</span>
        </a>
      </div>

      {/* Embedded Fullscreen Game Iframe */}
      <div className="relative flex-1 w-full h-full bg-slate-950 overflow-hidden">
        <iframe
          src={gameUrl}
          title="BDG Win Gaming Portal"
          className="w-full h-full border-0"
          allow="geolocation; microphone; camera; payment; fullscreen"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-top-navigation-by-user-activation"
        />

        {/* DRAGGABLE FLOATING AVATAR WIDGET BUTTON (Anywhere on screen!) */}
        <motion.div
          drag
          dragMomentum={false}
          className="absolute bottom-6 right-6 z-50 cursor-grab active:cursor-grabbing touch-none"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          <button
            onClick={() => {
              soundFx.playClick();
              setShowFloatingPanel((prev) => !prev);
            }}
            className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-amber-300 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 shadow-[0_0_35px_rgba(251,191,36,0.9)] flex items-center justify-center p-0.5 overflow-hidden group transition-all"
            title="Drag anywhere / Tap to toggle Prediction Overlay"
          >
            {/* Cute Catgirl Avatar Image */}
            <img
              src={catgirlAvatar}
              alt="RAMU BHAI VIP Widget"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover group-hover:rotate-6 transition-transform"
            />

            {/* Glowing Pulsing VIP Badge on top */}
            <div className="absolute top-0 right-0 w-5 h-5 bg-emerald-400 border-2 border-white rounded-full flex items-center justify-center shadow-[0_0_10px_#00ff88] animate-ping" />
            <div className="absolute top-0 right-0 w-5 h-5 bg-emerald-400 border-2 border-white rounded-full flex items-center justify-center shadow-[0_0_10px_#00ff88]">
              <Sparkles className="w-3 h-3 text-black" />
            </div>
          </button>
        </motion.div>

        {/* FLOATING PREDICTION OVERLAY PANEL (Pops up over live game!) */}
        {showFloatingPanel && currentPrediction && (
          <motion.div
            drag
            dragMomentum={false}
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="absolute top-3 left-1/2 -translate-x-1/2 z-50 w-10/12 max-w-[280px] sm:max-w-[310px] bg-black/90 border-2 border-purple-500 rounded-2xl p-2.5 sm:p-3 shadow-[0_0_30px_rgba(179,102,255,0.8)] backdrop-blur-xl text-white font-sans cursor-grab active:cursor-grabbing touch-none"
          >
            {/* Header with Title and Close Button */}
            <div className="flex items-center justify-between border-b border-purple-500/40 pb-1.5 mb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-purple-300">
                  ㉨‿╯RAMUㅤᏴᎻᎪᏆ VIP
                </span>
              </div>
              <button
                onClick={() => {
                  soundFx.playClick();
                  setShowFloatingPanel(false);
                }}
                className="p-1 rounded-full bg-purple-900/80 text-purple-300 hover:text-white border border-purple-500/50"
                title="Minimize Overlay"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Upcoming Period & Countdown Timer */}
            <div className="flex items-center justify-between bg-purple-950/80 border border-purple-500/50 rounded-xl px-2.5 py-1 mb-2 font-mono text-[11px]">
              <div>
                <span className="text-purple-300 text-[9px]">PERIOD:</span>
                <div className="font-black text-amber-300 text-xs">
                  {currentPeriod ? currentPeriod.slice(-5) : '----'}
                </div>
              </div>

              <div className="flex items-center gap-1 text-emerald-400 font-black text-xs">
                <Clock className="w-3.5 h-3.5 animate-spin text-purple-400" />
                <span>00:{timerSeconds.toString().padStart(2, '0')}</span>
              </div>
            </div>

            {/* Predicted Size */}
            <div className="text-center py-0.5">
              <div className="text-[9px] font-mono text-purple-300 tracking-wider uppercase">
                PREDICTED RESULT
              </div>
              <div className="text-3xl sm:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-300 to-amber-300 drop-shadow-[0_0_15px_rgba(179,102,255,0.9)]">
                {currentPrediction.size}
              </div>
            </div>

            {/* 2 Numbers (1 Match + 1 Opposite) */}
            <div className="my-2 flex justify-center gap-4">
              <NumberBall number={currentPrediction.n1} label="MATCHING" size="sm" />
              <NumberBall number={currentPrediction.n2} label="OPPOSITE" size="sm" />
            </div>

            {/* Confidence Odds */}
            <div className="bg-black/80 border border-purple-500/40 rounded-lg p-1.5 text-center text-[10px] font-mono space-y-1">
              <div className="flex justify-between text-purple-300">
                <span>Confidence:</span>
                <strong className="text-amber-300">{currentPrediction.confidence}%</strong>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-purple-500/30">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-emerald-400 rounded-full"
                  style={{ width: `${currentPrediction.confidence}%` }}
                />
              </div>
            </div>

            {/* Active Level Bet Recommendation Badge */}
            <div className="mt-1.5 bg-purple-950/90 border border-amber-300/50 rounded-lg p-1.5 text-center text-[10px] font-mono shadow-sm">
              <div className="text-amber-300 font-black">
                {consecutiveLosses === 0 && '🟢 LEVEL 1 (Base Bet)'}
                {consecutiveLosses === 1 && '🟡 LEVEL 2 (3x Recovery)'}
                {consecutiveLosses === 2 && '🟠 LEVEL 3 (9x High Recovery)'}
                {consecutiveLosses >= 3 && '🔥 LEVEL 4 (27x SUPER RECOVERY)'}
              </div>
              <div className="text-purple-200 text-[9px] mt-0.5">
                Suggested Bet: <strong className="text-emerald-400">{consecutiveLosses === 0 ? '1x Base' : consecutiveLosses === 1 ? '3x Multiplier' : consecutiveLosses === 2 ? '9x Multiplier' : '27x Multiplier'}</strong>
              </div>
            </div>

            {/* Switch view full panel button */}
            <div className="mt-2 flex gap-1.5">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setShowFloatingPanel(false);
                }}
                className="flex-1 bg-purple-950 hover:bg-purple-900 border border-purple-600/60 text-purple-200 py-1 rounded-lg font-bold text-[11px] active:scale-95 transition-all"
              >
                Hide
              </button>
              <button
                onClick={() => {
                  soundFx.playClick();
                  onSwitchToPanel();
                }}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 border border-amber-300 text-white font-black py-1 rounded-lg text-[11px] active:scale-95 transition-all shadow-[0_0_10px_#cc66ff]"
              >
                Full Panel
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
