import React, { useState } from 'react';
import { Wallet, TrendingUp, ShieldCheck, Sparkles, ChevronDown, ChevronUp, RefreshCw, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface LevelFundCalculatorProps {
  consecutiveLosses: number;
  walletBalance: number;
  lastRoundProfit?: number;
  onResetWallet: () => void;
  predictedSize?: 'BIG' | 'SMALL';
  predictedN1?: number;
  predictedN2?: number;
}

export const LevelFundCalculator: React.FC<LevelFundCalculatorProps> = ({
  consecutiveLosses,
  walletBalance,
  lastRoundProfit,
  onResetWallet,
  predictedSize = 'BIG',
  predictedN1 = 7,
  predictedN2 = 2,
}) => {
  const [showFullDetails, setShowFullDetails] = useState<boolean>(false);

  // Base bet for standard ₹1000 wallet is ₹10
  const baseBet = 10;

  // 4-Level Management for ₹1000 Wallet (Size Bet + Opposite Number N2 Bet)
  const levels = [
    {
      level: 1,
      name: 'LEVEL 1 (Base)',
      multiplier: '1x',
      sizeBet: baseBet,
      numBet: 2,
      totalCost: 12,
      cumulativeCost: 12,
      statusColor: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
      label: '🟢 Safe Bet',
    },
    {
      level: 2,
      name: 'LEVEL 2 (Recovery 1)',
      multiplier: '3x',
      sizeBet: baseBet * 3,
      numBet: 6,
      totalCost: 36,
      cumulativeCost: 48,
      statusColor: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
      label: '🟡 3x Recovery',
    },
    {
      level: 3,
      name: 'LEVEL 3 (Recovery 2)',
      multiplier: '9x',
      sizeBet: baseBet * 9,
      numBet: 18,
      totalCost: 108,
      cumulativeCost: 156,
      statusColor: 'text-orange-400 border-orange-500/40 bg-orange-500/10',
      label: '🟠 9x High Recovery',
    },
    {
      level: 4,
      name: 'LEVEL 4 (SUPER RECOVERY)',
      multiplier: '27x',
      sizeBet: baseBet * 27,
      numBet: 54,
      totalCost: 324,
      cumulativeCost: 480,
      statusColor: 'text-rose-400 border-rose-500/40 bg-rose-500/10',
      label: '🔥 27x Super Recovery',
    },
  ];

  const currentLevelIdx = Math.min(3, Math.max(0, consecutiveLosses));
  const activeLvl = levels[currentLevelIdx];

  const profitOnSizeWin = activeLvl.sizeBet * 2 - activeLvl.totalCost;
  const profitOnJackpotWin = activeLvl.numBet * 9 - activeLvl.totalCost;

  return (
    <div className="w-full bg-slate-950/95 border border-purple-500/50 rounded-2xl p-2.5 sm:p-3 shadow-[0_0_20px_rgba(168,85,247,0.25)] text-white mb-3">
      {/* Top Header: Live Wallet Balance + Last Round Profit Indicator */}
      <div className="flex items-center justify-between gap-2 border-b border-purple-500/30 pb-2 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-900/80 border border-amber-400 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(251,191,36,0.4)]">
            <Wallet className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
              <span>LIVE WALLET BALANCE</span>
              {lastRoundProfit !== undefined && lastRoundProfit !== 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded text-[9px] font-black inline-flex items-center ${
                    lastRoundProfit > 0
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {lastRoundProfit > 0 ? (
                    <>
                      <ArrowUpRight className="w-3 h-3 text-emerald-400 inline" /> +₹{lastRoundProfit}
                    </>
                  ) : (
                    <>
                      <ArrowDownRight className="w-3 h-3 text-rose-400 inline" /> -₹{Math.abs(lastRoundProfit)}
                    </>
                  )}
                </span>
              )}
            </div>
            <div className="text-base sm:text-lg font-black font-mono text-amber-300 flex items-center gap-2">
              <span>₹{walletBalance.toLocaleString('en-IN')}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${activeLvl.statusColor}`}>
                {activeLvl.label}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Reset Wallet Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onResetWallet();
            }}
            className="text-[10px] font-mono text-amber-300 hover:text-white bg-amber-950/60 border border-amber-500/50 px-2 py-1 rounded-lg flex items-center gap-1"
            title="Reset Wallet to ₹1000"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset ₹1000</span>
          </button>

          {/* Expand/Collapse Toggle */}
          <button
            onClick={() => {
              soundFx.playClick();
              setShowFullDetails(!showFullDetails);
            }}
            className="text-[10px] font-mono text-purple-300 hover:text-white flex items-center gap-1 bg-purple-900/60 border border-purple-500/40 px-2 py-1 rounded-lg"
          >
            <span>{showFullDetails ? 'Hide' : 'Plan'}</span>
            {showFullDetails ? <ChevronUp className="w-3 h-3 text-amber-300" /> : <ChevronDown className="w-3 h-3 text-amber-300" />}
          </button>
        </div>
      </div>

      {/* Live Active Bet & Profit Recommendation Box */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-gradient-to-r from-purple-950/80 via-black to-purple-950/80 border border-amber-400/40 rounded-xl p-2.5 font-mono">
        {/* Left: Recommended Bet Amounts */}
        <div className="flex flex-col justify-center">
          <div className="text-[10px] text-purple-300 font-semibold uppercase flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-400" /> PLAY THIS BET ({activeLvl.name}):
          </div>
          <div className="text-xs sm:text-sm font-black text-white mt-1 flex items-center gap-1.5 flex-wrap">
            <span>
              <strong className="bg-purple-600 px-1.5 py-0.5 rounded text-amber-300">{predictedSize}</strong>: ₹{activeLvl.sizeBet}
            </span>
            <span className="text-purple-400">|</span>
            <span>
              Opposite Num (<strong className="text-cyan-300">{predictedN2}</strong>): ₹{activeLvl.numBet}
            </span>
          </div>
        </div>

        {/* Right: Auto Net Profit Output */}
        <div className="flex flex-col justify-center sm:border-l border-purple-500/30 sm:pl-3">
          <div className="text-[10px] text-purple-300 font-semibold uppercase flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300" /> AUTOMATIC PROFIT ON WIN:
          </div>
          <div className="text-xs sm:text-sm font-black text-emerald-400 mt-1 flex items-center gap-2 flex-wrap">
            <span className="bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded text-emerald-300">
              Size Win: <strong className="text-amber-300">+₹{profitOnSizeWin > 0 ? profitOnSizeWin : activeLvl.sizeBet}</strong>
            </span>
            <span className="bg-amber-950/80 border border-amber-500/40 px-2 py-0.5 rounded text-amber-300">
              Jackpot Win: <strong className="text-emerald-300">+₹{profitOnJackpotWin}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Expanded Full Details 4-Level Table */}
      {showFullDetails && (
        <div className="mt-3 space-y-2 pt-2 border-t border-purple-500/30">
          <div className="text-[11px] font-mono text-purple-300 font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 4-LEVEL FUND PLAN FOR ₹1,000 WALLET:
          </div>

          <div className="overflow-x-auto rounded-xl border border-purple-500/30 bg-black/90">
            <table className="w-full text-left text-[11px] font-mono">
              <thead>
                <tr className="bg-purple-950 text-purple-300 border-b border-purple-500/40 text-[9px] uppercase">
                  <th className="p-1.5">Level</th>
                  <th className="p-1.5">Size Bet</th>
                  <th className="p-1.5">Opp. Num (N2) Bet</th>
                  <th className="p-1.5">Round Cost</th>
                  <th className="p-1.5">Cumulative Fund</th>
                  <th className="p-1.5 text-right">Size Win Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-900/30">
                {levels.map((lvl, idx) => {
                  const isActive = idx === currentLevelIdx;
                  const winProfit = lvl.sizeBet * 2 - lvl.totalCost;
                  return (
                    <tr
                      key={lvl.level}
                      className={isActive ? 'bg-purple-900/80 text-white font-bold border-l-2 border-l-amber-300' : 'text-purple-200'}
                    >
                      <td className="p-1.5">
                        <span className={`px-1.5 py-0.2 rounded border text-[9px] ${lvl.statusColor}`}>
                          {lvl.multiplier}
                        </span>{' '}
                        L{lvl.level}
                      </td>
                      <td className="p-1.5 text-amber-300 font-bold">₹{lvl.sizeBet}</td>
                      <td className="p-1.5 text-cyan-300">₹{lvl.numBet}</td>
                      <td className="p-1.5 text-purple-300">₹{lvl.totalCost}</td>
                      <td className="p-1.5 text-rose-300 font-bold">₹{lvl.cumulativeCost}</td>
                      <td className="p-1.5 text-right text-emerald-400 font-bold">+₹{winProfit > 0 ? winProfit : lvl.sizeBet}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-purple-300 px-1">
            <span>
              Total 4-Level Fund Required: <strong className="text-amber-300">₹480</strong>
            </span>
            <span className="text-emerald-400 font-bold">
              Safe Reserve Balance: ₹{Math.max(0, walletBalance - 480)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};


