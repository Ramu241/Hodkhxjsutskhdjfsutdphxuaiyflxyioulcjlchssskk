import React from 'react';
import { motion } from 'motion/react';
import { Send, Volume2, VolumeX, Maximize2, Trash2, Lock, Unlock, Gamepad2, LayoutDashboard, BarChart3 } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface HeaderProps {
  onToggleSound: () => void;
  soundEnabled: boolean;
  onClearHistory: () => void;
  onOpenStats: () => void;
  onLockClick: () => void;
  isUnlocked: boolean;
  activeView: 'panel' | 'game';
  onSwitchView: (view: 'panel' | 'game') => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSound,
  soundEnabled,
  onClearHistory,
  onOpenStats,
  onLockClick,
  isUnlocked,
  activeView,
  onSwitchView,
}) => {
  const telegramUrl = 'https://t.me/+cFIMYplJlMphMzRl';

  const toggleFullscreen = async () => {
    soundFx.playClick();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  };

  return (
    <header className="w-full bg-slate-950/90 border-b-2 border-purple-500/80 px-3 py-2.5 rounded-b-2xl shadow-[0_4px_30px_rgba(179,102,255,0.4)] backdrop-blur-md mb-3 sticky top-0 z-30">
      <div className="max-w-4xl mx-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        {/* Title */}
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <h1 className="text-lg sm:text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-400 to-amber-300 tracking-wide drop-shadow-[0_0_12px_rgba(179,102,255,0.8)]">
              ㉨‿╯RAMUㅤᏴᎻᎪᏆ। 🔥🔥㉨'
            </h1>
          </motion.div>

          {/* View Switcher Pill (Mobile) */}
          <div className="flex sm:hidden items-center bg-purple-950/80 p-0.5 rounded-xl border border-purple-500/50">
            <button
              onClick={() => {
                soundFx.playClick();
                onSwitchView('panel');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                activeView === 'panel'
                  ? 'bg-purple-600 text-amber-300 shadow-[0_0_10px_#cc66ff]'
                  : 'text-purple-300 hover:text-white'
              }`}
            >
              PANEL
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                onSwitchView('game');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                activeView === 'game'
                  ? 'bg-emerald-600 text-white shadow-[0_0_10px_#00ff88]'
                  : 'text-purple-300 hover:text-white'
              }`}
            >
              GAME
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-1.5 flex-wrap">
          {/* Desktop View Switcher */}
          <div className="hidden sm:flex items-center bg-purple-950/80 p-1 rounded-xl border border-purple-500/50 mr-1">
            <button
              onClick={() => {
                soundFx.playClick();
                onSwitchView('panel');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                activeView === 'panel'
                  ? 'bg-purple-600 text-amber-300 shadow-[0_0_10px_#cc66ff]'
                  : 'text-purple-300 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> PANEL
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                onSwitchView('game');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                activeView === 'game'
                  ? 'bg-emerald-600 text-white shadow-[0_0_10px_#00ff88]'
                  : 'text-purple-300 hover:text-white'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" /> GAME PAGE
            </button>
          </div>

          {/* Telegram Channel Button */}
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playClick()}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border border-cyan-300/60 px-2.5 py-1.5 rounded-xl text-white text-xs font-bold flex items-center gap-1 shadow-[0_0_12px_rgba(6,182,212,0.5)] active:scale-95 transition-all"
          >
            <Send className="w-3.5 h-3.5 text-cyan-200" />
            <span className="hidden xs:inline">TELEGRAM</span>
          </a>

          {/* AI Stats */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenStats();
            }}
            className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/60 px-2.5 py-1.5 rounded-xl text-emerald-400 text-xs font-bold flex items-center gap-1 active:scale-95 transition-all"
            title="AI Stats"
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            className={`p-1.5 rounded-xl border text-xs font-bold active:scale-95 transition-all ${
              soundEnabled
                ? 'bg-purple-900/80 border-purple-400 text-amber-300'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
            title="Toggle Audio Sound FX"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Clear History (In-Memory) */}
          <button
            onClick={() => {
              soundFx.playClick();
              onClearHistory();
            }}
            className="p-1.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-500/60 text-rose-300 text-xs font-bold active:scale-95 transition-all"
            title="Clear In-Memory History"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {/* Lock / Unlock Security Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onLockClick();
            }}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-black flex items-center gap-1 active:scale-95 transition-all ${
              isUnlocked
                ? 'bg-emerald-950/80 border-emerald-500/80 text-emerald-400 shadow-[0_0_10px_#00ff88]'
                : 'bg-amber-950/80 border-amber-500/80 text-amber-300 animate-pulse'
            }`}
          >
            {isUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            <span className="hidden xs:inline">{isUnlocked ? 'ACTIVE' : 'LOCK'}</span>
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/60 text-purple-300 text-xs font-bold active:scale-95 transition-all"
            title="Fullscreen Mode"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
