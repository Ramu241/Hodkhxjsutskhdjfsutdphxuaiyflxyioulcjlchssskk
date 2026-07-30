import React from 'react';
import { History, Sparkles, CheckCircle, XCircle } from 'lucide-react';
import { SessionHistoryItem } from '../types';

interface HistoryTableProps {
  history: SessionHistoryItem[];
  onClearHistory: () => void;
}

export const HistoryTable: React.FC<HistoryTableProps> = ({ history, onClearHistory }) => {
  return (
    <div className="w-full bg-slate-950/90 border-2 border-purple-500/80 rounded-3xl p-4 shadow-[0_0_30px_rgba(179,102,255,0.3)] backdrop-blur-md">
      {/* Table Header */}
      <div className="flex items-center justify-between mb-3 border-b border-purple-500/40 pb-2">
        <div className="flex items-center gap-2 text-sm font-bold text-purple-300">
          <History className="w-4 h-4 text-amber-300" />
          <span>SESSION HISTORY (OUR PREDICTION vs GAME RESULT)</span>
        </div>
        <button
          onClick={onClearHistory}
          className="text-[10px] font-mono font-bold text-rose-400 hover:text-rose-300 bg-rose-950/60 border border-rose-500/40 px-2.5 py-1 rounded-lg transition-all"
        >
          CLEAR SESSION
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto max-h-72 overflow-y-auto rounded-xl border border-purple-500/30">
        <table className="w-full text-center border-collapse text-xs">
          <thead className="bg-purple-950/90 text-purple-300 font-mono text-[10px] uppercase sticky top-0 z-10 border-b border-purple-500/50">
            <tr>
              <th className="py-2 px-1">PERIOD</th>
              <th className="py-2 px-1">PANEL PRED</th>
              <th className="py-2 px-1">GAME RESULT</th>
              <th className="py-2 px-1">STATUS</th>
              <th className="py-2 px-1 text-right">PROFIT / WALLET</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-900/40 font-mono">
            {history.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-purple-400/60 text-center font-mono">
                  📭 Active Session History is empty. Period predictions will record here in real-time...
                </td>
              </tr>
            ) : (
              history.map((item) => (
                <tr key={item.id} className="hover:bg-purple-900/30 transition-colors">
                  {/* Period */}
                  <td className="py-2.5 px-1 font-bold text-amber-300">
                    {item.period.slice(-4)}
                  </td>

                  {/* Panel Prediction */}
                  <td className="py-2.5 px-1">
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        item.predictedSize === 'BIG' ? 'bg-purple-900/80 text-amber-300' : 'bg-pink-900/80 text-pink-200'
                      }`}
                    >
                      {item.predictedSize} ({item.predictedN1},{item.predictedN2})
                    </span>
                  </td>

                  {/* Actual Game Result */}
                  <td className="py-2.5 px-1 font-bold text-purple-100">
                    <span className="bg-black/80 px-2 py-0.5 rounded border border-purple-500/40">
                      {item.actualNum} ({item.actualSize})
                    </span>
                  </td>

                  {/* Outcome Status */}
                  <td className="py-2.5 px-1">
                    {item.status === 'JACKPOT' && (
                      <span className="bg-amber-500/20 text-amber-300 border border-amber-400 px-2 py-0.5 rounded-full font-black text-[10px] inline-flex items-center gap-1 shadow-[0_0_10px_#ffd93d]">
                        <Sparkles className="w-3 h-3 text-amber-300" /> JACKPOT
                      </span>
                    )}
                    {item.status === 'WIN' && (
                      <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500 px-2 py-0.5 rounded-full font-bold text-[10px] inline-flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> WIN
                      </span>
                    )}
                    {item.status === 'LOSS' && (
                      <span className="bg-rose-500/20 text-rose-400 border border-rose-500 px-2 py-0.5 rounded-full font-bold text-[10px] inline-flex items-center gap-1">
                        <XCircle className="w-3 h-3" /> LOSS
                      </span>
                    )}
                  </td>

                  {/* Profit & Wallet Balance */}
                  <td className="py-2.5 px-1 text-right">
                    {item.netProfit !== undefined ? (
                      <div className="flex flex-col items-end">
                        <span className={`font-black text-xs ${item.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {item.netProfit >= 0 ? `+₹${item.netProfit}` : `-₹${Math.abs(item.netProfit)}`}
                        </span>
                        <span className="text-[9px] text-amber-300/90 font-mono">
                          Wallet: ₹{item.walletBalance}
                        </span>
                      </div>
                    ) : (
                      <span className="text-purple-400 text-[10px]">-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-2 text-[10px] text-purple-400/80 text-center font-mono">
        💡 Note: History resets fresh when closing/refreshing the app tab (In-Memory Session Only)
      </div>
    </div>
  );
};
