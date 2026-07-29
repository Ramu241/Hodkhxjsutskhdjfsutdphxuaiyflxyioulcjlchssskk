import React from 'react';
import { ExternalLink, Sparkles, LayoutDashboard, RefreshCw } from 'lucide-react';
import { PredictionResult } from '../types';
import { soundFx } from '../utils/audio';

interface GameIframeViewProps {
  isVisible: boolean;
  onSwitchToPanel: () => void;
  currentPrediction: PredictionResult | null;
  currentPeriod: string;
  timerSeconds: number;
}

export const GameIframeView: React.FC<GameIframeViewProps> = ({
  isVisible,
  onSwitchToPanel,
  currentPrediction,
  currentPeriod,
  timerSeconds,
}) => {
  const gameUrl = 'https://bdgwinmy.cc//#/register?invitationCode=8261315097340';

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
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 border border-amber-300 px-3 py-1.5 rounded-xl text-xs font-black shadow-[0_0_15px_rgba(179,102,255,0.6)] flex items-center gap-1.5 active:scale-95 transition-all"
        >
          <LayoutDashboard className="w-4 h-4 text-amber-300" />
          <span>PREDICTION PANEL</span>
        </button>

        {/* Live Prediction Floating Badge */}
        {currentPrediction && (
          <div className="flex items-center gap-2 bg-black/80 border border-purple-400/60 px-2.5 py-1 rounded-full text-xs font-mono">
            <span className="text-purple-300 font-bold hidden sm:inline">P:{currentPeriod.slice(-4)}</span>
            <span
              className={`font-black px-2 py-0.5 rounded-md ${
                currentPrediction.size === 'BIG'
                  ? 'bg-purple-600 text-amber-300 shadow-[0_0_10px_#cc66ff]'
                  : 'bg-emerald-600 text-white shadow-[0_0_10px_#00ff88]'
              }`}
            >
              {currentPrediction.size} ({currentPrediction.n1},{currentPrediction.n2})
            </span>
            <span className="text-amber-300 font-black animate-pulse">
              00:{timerSeconds.toString().padStart(2, '0')}
            </span>
          </div>
        )}

        {/* External direct link fallback */}
        <a
          href={gameUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-purple-950/80 hover:bg-purple-900 border border-purple-500/60 p-1.5 rounded-xl text-purple-300 flex items-center gap-1 text-[11px] font-bold"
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

        {/* Floating Quick Action Widget overlay at bottom right */}
        <div className="absolute bottom-4 right-4 z-50">
          <button
            onClick={() => {
              soundFx.playClick();
              onSwitchToPanel();
            }}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 border-2 border-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.9)] flex items-center justify-center text-white active:scale-90 transition-all group"
            title="Return to RAMU BHAI Prediction Panel"
          >
            <Sparkles className="w-7 h-7 text-amber-300 group-hover:rotate-12 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
