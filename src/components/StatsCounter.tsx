import React from 'react';
import { Trophy, Target, Flame, Sparkles } from 'lucide-react';

interface StatsCounterProps {
  wins: number;
  losses: number;
  jackpots: number;
  winStreak: number;
  bestStreak: number;
}

export const StatsCounter: React.FC<StatsCounterProps> = ({
  wins,
  losses,
  jackpots,
  winStreak,
  bestStreak,
}) => {
  const total = wins + losses;
  const winRate = total > 0 ? Math.round((wins / total) * 100) : 100;

  return (
    <div className="w-full mb-3 space-y-2">
      {/* 4 Stat Boxes */}
      <div className="grid grid-cols-4 gap-2 text-center">
        {/* WIN */}
        <div className="bg-gradient-to-b from-purple-950/80 to-slate-950/90 border border-purple-500/60 rounded-2xl p-2 shadow-[0_0_15px_rgba(179,102,255,0.2)]">
          <div className="text-[10px] sm:text-xs font-bold text-purple-300 flex items-center justify-center gap-1">
            <Trophy className="w-3 h-3 text-emerald-400" /> WIN
          </div>
          <div className="text-base sm:text-xl font-black text-emerald-400 drop-shadow-[0_0_8px_#00ff88]">
            {wins}
          </div>
        </div>

        {/* LOSS */}
        <div className="bg-gradient-to-b from-purple-950/80 to-slate-950/90 border border-purple-500/60 rounded-2xl p-2 shadow-[0_0_15px_rgba(179,102,255,0.2)]">
          <div className="text-[10px] sm:text-xs font-bold text-purple-300 flex items-center justify-center gap-1">
            <Target className="w-3 h-3 text-rose-400" /> LOSS
          </div>
          <div className="text-base sm:text-xl font-black text-rose-400 drop-shadow-[0_0_8px_#ff4444]">
            {losses}
          </div>
        </div>

        {/* JACKPOT */}
        <div className="bg-gradient-to-b from-purple-950/80 to-slate-950/90 border border-purple-500/60 rounded-2xl p-2 shadow-[0_0_15px_rgba(179,102,255,0.2)]">
          <div className="text-[10px] sm:text-xs font-bold text-purple-300 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300" /> JACKPOT
          </div>
          <div className="text-base sm:text-xl font-black text-amber-300 drop-shadow-[0_0_8px_#ffd93d]">
            {jackpots}
          </div>
        </div>

        {/* STREAK */}
        <div className="bg-gradient-to-b from-purple-950/80 to-slate-950/90 border border-purple-500/60 rounded-2xl p-2 shadow-[0_0_15px_rgba(179,102,255,0.2)]">
          <div className="text-[10px] sm:text-xs font-bold text-purple-300 flex items-center justify-center gap-1">
            <Flame className="w-3 h-3 text-orange-400 animate-pulse" /> STREAK
          </div>
          <div className="text-base sm:text-xl font-black text-orange-400 drop-shadow-[0_0_8px_#ff6b6b]">
            {winStreak > 0 ? `🔥${winStreak}` : 0}
          </div>
        </div>
      </div>

      {/* Sub-bar with Win Rate % & Best Streak */}
      <div className="bg-black/60 border border-purple-500/30 rounded-xl px-3 py-1.5 flex items-center justify-between text-xs font-mono text-purple-300">
        <span className="flex items-center gap-1">
          📊 Win Rate: <strong className="text-emerald-400">{winRate}%</strong>
        </span>
        <span className="flex items-center gap-1">
          🏆 Best Streak: <strong className="text-amber-300">🔥{bestStreak}</strong>
        </span>
      </div>
    </div>
  );
};
