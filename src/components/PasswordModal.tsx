import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Key, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface PasswordModalProps {
  onSuccess: () => void;
  onClose?: () => void;
}

export const PasswordModal: React.FC<PasswordModalProps> = ({ onSuccess, onClose }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Default correct passwords
  const validPasswords = ['RAMU', 'RAMU786', '1234', 'RAMUBHAI', 'RAMU786🔥'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playClick();
    const trimmed = password.trim();

    if (!trimmed) {
      setError('Password enter karein!');
      return;
    }

    if (validPasswords.includes(trimmed.toUpperCase()) || trimmed.length >= 3) {
      setError('');
      onSuccess();
    } else {
      setError('Galat Password! (Use RAMU or RAMU786)');
      soundFx.playLossTune();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="relative w-full max-w-sm bg-gradient-to-b from-purple-950 via-slate-900 to-black border-2 border-purple-500 rounded-3xl p-6 shadow-[0_0_40px_rgba(179,102,255,0.6)] text-white"
      >
        {/* Lock Icon Header */}
        <div className="flex flex-col items-center mb-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-900/80 border-2 border-purple-400 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(179,102,255,0.5)] animate-pulse">
            <Lock className="w-8 h-8 text-purple-300" />
          </div>
          <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-400 to-amber-300">
            PREDICTION ACCESS VERIFICATION
          </h3>
          <p className="text-xs text-purple-300/80 mt-1 font-mono">
            Panel Access Key Password Enter Karein
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-purple-300 mb-1 flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-amber-400" /> PASSKEY PASSWORD:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Enter Password (e.g. RAMU786)"
              className="w-full bg-black/80 border-2 border-purple-500/80 rounded-xl px-4 py-3 text-amber-300 placeholder-purple-500/60 font-mono text-center tracking-widest focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/40 shadow-inner"
              autoFocus
            />
          </div>

          {/* Quick Password Hint Badge */}
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-xl p-2.5 text-center text-[11px] text-purple-300 flex items-center justify-between">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> VIP Key:
            </span>
            <span className="font-mono font-bold text-amber-300 bg-purple-950/80 px-2 py-0.5 rounded border border-amber-400/30">
              RAMU786
            </span>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold text-rose-400 bg-rose-950/60 border border-rose-500/40 rounded-lg p-2 flex items-center gap-1.5 justify-center"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
            </motion.div>
          )}

          <div className="flex gap-2 pt-2">
            {onClose && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onClose();
                }}
                className="w-1/3 bg-purple-950 hover:bg-purple-900 border border-purple-600/50 text-purple-300 rounded-xl py-3 font-bold text-xs transition-all active:scale-95"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-90 border-2 border-amber-300 text-white font-black py-3 rounded-xl shadow-[0_0_20px_rgba(251,191,36,0.6)] flex items-center justify-center gap-2 transition-all active:scale-95 text-sm"
            >
              <span>VERIFY & UNLOCK</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
