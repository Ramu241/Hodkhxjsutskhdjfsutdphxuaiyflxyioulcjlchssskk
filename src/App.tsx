import { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { ParticleBackground } from './components/ParticleBackground';
import { Header } from './components/Header';
import { StatsCounter } from './components/StatsCounter';
import { PredictionCard } from './components/PredictionCard';
import { HistoryTable } from './components/HistoryTable';
import { GameIframeView } from './components/GameIframeView';
import { PasswordModal } from './components/PasswordModal';
import { KhatarnakLoader } from './components/KhatarnakLoader';
import { AIStatsModal } from './components/AIStatsModal';
import { LevelFundCalculator } from './components/LevelFundCalculator';
import { WinGoResponse, WinGoItem, PredictionResult, SessionHistoryItem } from './types';
import { aiEngine } from './utils/aiEngine';
import { soundFx } from './utils/audio';

export default function App() {
  // Navigation View: 'panel' or 'game'
  const [activeView, setActiveView] = useState<'panel' | 'game'>('panel');

  // Security / Unlock states
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [showPasswordModal, setShowPasswordModal] = useState<boolean>(false);
  const [showKhatarnakLoader, setShowKhatarnakLoader] = useState<boolean>(false);
  const [pendingGameSwitch, setPendingGameSwitch] = useState<boolean>(false);

  // Audio / Sound states
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Modal states
  const [showAIStatsModal, setShowAIStatsModal] = useState<boolean>(false);

  // Timer state
  const [timerSeconds, setTimerSeconds] = useState<number>(60);

  // Live Automated ₹1000 Wallet State
  const [walletBalance, setWalletBalance] = useState<number>(1000);
  const [lastRoundProfit, setLastRoundProfit] = useState<number | undefined>(undefined);

  const handleResetWallet = () => {
    setWalletBalance(1000);
    setLastRoundProfit(undefined);
    triggerToast('Wallet balance reset to ₹1,000 💰', 'info');
  };

  // Prediction and API Data
  const [currentPeriod, setCurrentPeriod] = useState<string>('');
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  // In-Memory Session History ONLY (Resets when browser reloads/closes)
  const [sessionHistory, setSessionHistory] = useState<SessionHistoryItem[]>([]);

  // Stats Counters
  const [stats, setStats] = useState({
    wins: 0,
    losses: 0,
    jackpots: 0,
    winStreak: 0,
    bestStreak: 0,
  });

  // Track processed period to avoid duplicate evaluation
  const lastProcessedPeriodRef = useRef<string>('');
  const historyNumbersRef = useRef<number[]>([]);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);

  const triggerToast = (text: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sound FX toggle handler
  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundFx.enabled = nextState;
    soundFx.playClick();
    triggerToast(`Sound FX ${nextState ? 'Enabled 🔊' : 'Muted 🔇'}`, nextState ? 'success' : 'info');
  };

  // Clear in-memory history
  const handleClearHistory = () => {
    soundFx.playClick();
    setSessionHistory([]);
    setStats({ wins: 0, losses: 0, jackpots: 0, winStreak: 0, bestStreak: 0 });
    triggerToast('In-Memory Session History Cleared! 🗑️', 'info');
  };

  // Handle View Switching with Mandatory Password Check for Game Mode
  const handleSwitchView = (view: 'panel' | 'game') => {
    soundFx.playClick();
    if (view === 'game' && !isUnlocked) {
      setPendingGameSwitch(true);
      setShowPasswordModal(true);
    } else {
      setActiveView(view);
    }
  };

  // Handle Password Unlock Flow
  const handleUnlockRequest = () => {
    if (isUnlocked) {
      // Toggle relock
      setIsUnlocked(false);
      triggerToast('Prediction Panel Locked 🔒', 'info');
    } else {
      setPendingGameSwitch(false);
      setShowPasswordModal(true);
    }
  };

  const handlePasswordVerified = () => {
    setShowPasswordModal(false);
    setShowKhatarnakLoader(true);
  };

  const handleLoaderComplete = () => {
    setShowKhatarnakLoader(false);
    setIsUnlocked(true);
    triggerToast('RAMU BHAI VIP PREDICTION ACTIVATED! 🔥', 'success');
    if (pendingGameSwitch) {
      setActiveView('game');
      setPendingGameSwitch(false);
    }
  };

  // Trigger Win/Loss/Jackpot Sound & Celebration
  const triggerOutcomeEffects = (outcome: 'JACKPOT' | 'WIN' | 'LOSS') => {
    if (outcome === 'JACKPOT') {
      soundFx.playJackpotTune();
      try {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#b366ff', '#cc66ff', '#ffd93d', '#00ff88'],
        });
      } catch {
        // ignore
      }
      triggerToast('🎰 JACKPOT MATCHED! (Number Matched)', 'success');
    } else if (outcome === 'WIN') {
      soundFx.playWinTune();
      triggerToast('✅ WIN! (Size Matched)', 'success');
    } else {
      soundFx.playLossTune();
      triggerToast('❌ LOSS (Size Missed)', 'error');
    }
  };

  // Fetch WinGo 1M API and update predictions
  const fetchWinGoAPI = useCallback(async () => {
    try {
      const res = await fetch('https://draw.ar-lottery01.com/WinGo/WinGo_1M/GetHistoryIssuePage.json?t=' + Date.now());
      if (!res.ok) return;

      const json: WinGoResponse = await res.json();
      const list: WinGoItem[] = json?.data?.list || json?.list || [];

      if (!list || list.length === 0) return;

      const latest = list[0];
      const latestIssueStr = String(latest.issueNumber || '');
      const latestNum = parseInt(String(latest.number || '0'), 10);
      const actualSize: 'BIG' | 'SMALL' = latestNum >= 5 ? 'BIG' : 'SMALL';

      // Update history numbers array for AI engine
      const historyNums = list.slice(0, 20).map((item) => parseInt(String(item.number || '0'), 10));
      historyNumbersRef.current = historyNums;

      // Compute Next Period Number
      let nextPeriodStr = '';
      try {
        const bigIssue = BigInt(latestIssueStr.replace(/\D/g, ''));
        nextPeriodStr = (bigIssue + 1n).toString();
      } catch {
        nextPeriodStr = String(parseInt(latestIssueStr, 10) + 1);
      }

      // Check if current period finished and evaluate last prediction against actual game result
      if (
        lastProcessedPeriodRef.current &&
        lastProcessedPeriodRef.current !== latestIssueStr &&
        prediction &&
        currentPeriod === latestIssueStr
      ) {
        // Calculate bet amount based on consecutive losses before outcome is registered
        const currentLossStreak = aiEngine.getConsecutiveLosses();
        const levelMultipliers = [1, 3, 9, 27];
        const mult = levelMultipliers[Math.min(3, Math.max(0, currentLossStreak))];

        const sizeBet = 10 * mult;
        const oppNumBet = 2 * mult; // Bet placed ONLY on opposite side number N2
        const totalBetCost = sizeBet + oppNumBet;

        let payout = 0;
        if (actualSize === prediction.size) payout += sizeBet * 2;
        if (latestNum === prediction.n2) payout += oppNumBet * 9;

        const roundNetProfit = payout - totalBetCost;

        // Register outcome in AI engine
        const outcome = aiEngine.registerOutcome(
          prediction.size,
          prediction.n1,
          prediction.n2,
          latestNum
        );

        // Update Wallet Balance & Last Round Profit
        setLastRoundProfit(roundNetProfit);
        let newWalletBal = 1000;
        setWalletBalance((prev) => {
          newWalletBal = Math.max(0, prev + roundNetProfit);
          return newWalletBal;
        });

        // Update stats
        setStats((prev) => {
          const newWins = outcome === 'WIN' || outcome === 'JACKPOT' ? prev.wins + 1 : prev.wins;
          const newLosses = outcome === 'LOSS' ? prev.losses + 1 : prev.losses;
          const newJackpots = outcome === 'JACKPOT' ? prev.jackpots + 1 : prev.jackpots;
          const newWinStreak = outcome === 'WIN' || outcome === 'JACKPOT' ? prev.winStreak + 1 : 0;
          const newBestStreak = Math.max(prev.bestStreak, newWinStreak);

          return {
            wins: newWins,
            losses: newLosses,
            jackpots: newJackpots,
            winStreak: newWinStreak,
            bestStreak: newBestStreak,
          };
        });

        // Trigger Audio Effects
        triggerOutcomeEffects(outcome);

        // Add to In-Memory Session History
        const newHistoryItem: SessionHistoryItem = {
          id: `${latestIssueStr}-${Date.now()}`,
          period: latestIssueStr,
          predictedSize: prediction.size,
          predictedN1: prediction.n1,
          predictedN2: prediction.n2,
          actualNum: latestNum,
          actualSize,
          status: outcome,
          timestamp: new Date().toLocaleTimeString(),
          betAmount: totalBetCost,
          netProfit: roundNetProfit,
          walletBalance: newWalletBal,
        };

        setSessionHistory((prev) => [newHistoryItem, ...prev.slice(0, 49)]);
      }

      // Generate New Prediction for Next Period
      if (currentPeriod !== nextPeriodStr || !prediction) {
        const newPred = aiEngine.getPrediction(historyNums);
        setCurrentPeriod(nextPeriodStr);
        setPrediction(newPred);
      }

      lastProcessedPeriodRef.current = latestIssueStr;
    } catch {
      // ignore fetch errors
    }
  }, [currentPeriod, prediction]);

  // 1-Minute Timer Countdown Loop synced to 60s
  useEffect(() => {
    const timerInterval = setInterval(() => {
      const nowSeconds = new Date().getSeconds();
      const remaining = 60 - nowSeconds;
      setTimerSeconds(remaining);

      // Trigger API refresh when period resets or countdown reaches 0 or 59
      if (remaining === 59 || remaining === 1) {
        fetchWinGoAPI();
      }
    }, 1000);

    // Initial API Fetch
    fetchWinGoAPI();

    return () => clearInterval(timerInterval);
  }, [fetchWinGoAPI]);

  // Share formatted prediction text with Telegram link
  const handleSharePrediction = async () => {
    if (!prediction) return;
    const telegramUrl = 'https://t.me/+cFIMYplJlMphMzRl';
    const text = `🔥 ㉨‿╯RAMUㅤᏴᎻᎪᏆ VIP PREDICTION 🔥\n\n📅 Period: ${currentPeriod.slice(-6)}\n📊 Predicted Size: ${prediction.size}\n🔢 Numbers: Match ${prediction.n1} | Opposite ${prediction.n2}\n⚖️ Confidence: ${prediction.confidence}% (${prediction.confidenceLevel})\n🎯 Rec: ${prediction.recommendation}\n\n👉 Join Official Telegram: ${telegramUrl}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: 'RAMU BHAI VIP Prediction', text });
        triggerToast('Shared Successfully! 📤', 'success');
      } else {
        await navigator.clipboard.writeText(text);
        triggerToast('Prediction Copied to Clipboard! 📋', 'success');
      }
    } catch {
      // fallback copy
      try {
        await navigator.clipboard.writeText(text);
        triggerToast('Prediction Copied! 📋', 'success');
      } catch {
        triggerToast('Share failed', 'error');
      }
    }
  };

  const handleTrainAI = () => {
    aiEngine.train();
    setPrediction(aiEngine.getPrediction(historyNumbersRef.current));
    triggerToast('AI Neural Engine Trained! Accuracy Boosted 🎓', 'success');
  };

  const handleResetAI = () => {
    aiEngine.reset();
    setPrediction(aiEngine.getPrediction([]));
    triggerToast('AI Neural Model Reset 🔄', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-purple-500 selection:text-white relative pb-12">
      {/* Animated Matrix Particle Background */}
      <ParticleBackground />

      {/* Main Container */}
      <div className="relative z-10 max-w-xl mx-auto px-3 sm:px-4">
        {/* Top Header Navigation */}
        <Header
          onToggleSound={handleToggleSound}
          soundEnabled={soundEnabled}
          onClearHistory={handleClearHistory}
          onOpenStats={() => setShowAIStatsModal(true)}
          onLockClick={handleUnlockRequest}
          isUnlocked={isUnlocked}
          activeView={activeView}
          onSwitchView={handleSwitchView}
        />

        {/* View 1: Prediction Panel Mode */}
        {activeView === 'panel' && (
          <main className="space-y-3">
            {/* Stats Counter Bar */}
            <StatsCounter
              wins={stats.wins}
              losses={stats.losses}
              jackpots={stats.jackpots}
              winStreak={stats.winStreak}
              bestStreak={stats.bestStreak}
            />

            {/* Prediction Card */}
            <PredictionCard
              prediction={prediction}
              periodNumber={currentPeriod}
              timerSeconds={timerSeconds}
              isUnlocked={isUnlocked}
              onUnlockClick={handleUnlockRequest}
              onTrainAI={handleTrainAI}
              onResetAI={handleResetAI}
              onToggleSound={handleToggleSound}
              soundEnabled={soundEnabled}
              onShare={handleSharePrediction}
            />

            {/* 3-4 Level Fund & Recovery Calculator */}
            {isUnlocked && (
              <LevelFundCalculator
                consecutiveLosses={aiEngine.getConsecutiveLosses()}
                walletBalance={walletBalance}
                lastRoundProfit={lastRoundProfit}
                onResetWallet={handleResetWallet}
                predictedSize={prediction?.size}
                predictedN1={prediction?.n1}
                predictedN2={prediction?.n2}
              />
            )}

            {/* In-Memory Session History Table */}
            <HistoryTable
              history={sessionHistory}
              onClearHistory={handleClearHistory}
            />

            {/* Switch to Full Screen Gaming Page Button */}
            <div className="pt-2">
              <button
                onClick={() => handleSwitchView('game')}
                className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-purple-600 hover:opacity-95 border-2 border-emerald-400 text-white font-black py-3.5 px-4 rounded-2xl shadow-[0_0_25px_rgba(0,255,136,0.5)] text-sm flex items-center justify-center gap-2 active:scale-98 transition-all"
              >
                <span>🎮 OPEN FULL SCREEN GAME PAGE</span>
              </button>
            </div>
          </main>
        )}
      </div>

      {/* View 2: Fullscreen Gaming Iframe (Kept rendered in DOM so state is preserved!) */}
      <GameIframeView
        isVisible={activeView === 'game'}
        onSwitchToPanel={() => setActiveView('panel')}
        currentPrediction={prediction}
        currentPeriod={currentPeriod}
        timerSeconds={timerSeconds}
        consecutiveLosses={aiEngine.getConsecutiveLosses()}
      />

      {/* Modals & Loaders */}
      {showPasswordModal && (
        <PasswordModal
          onSuccess={handlePasswordVerified}
          onClose={() => setShowPasswordModal(false)}
        />
      )}

      {showKhatarnakLoader && (
        <KhatarnakLoader onComplete={handleLoaderComplete} />
      )}

      {showAIStatsModal && (
        <AIStatsModal
          stats={aiEngine.getStats()}
          onClose={() => setShowAIStatsModal(false)}
        />
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-sm w-11/12 bg-slate-900/95 border-2 border-purple-500 rounded-2xl px-4 py-3 shadow-[0_0_30px_rgba(179,102,255,0.7)] backdrop-blur-md text-xs font-bold font-mono text-center flex items-center justify-center gap-2 animate-bounce">
          <span className="text-amber-300">{toastMessage.text}</span>
        </div>
      )}
    </div>
  );
}
