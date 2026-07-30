import React from 'react';

interface NumberBallProps {
  number: number;
  label?: string; // e.g. 'MATCHING' | 'OPPOSITE' | 'RESULT'
  size?: 'sm' | 'md' | 'lg';
}

export const NumberBall: React.FC<NumberBallProps> = ({ number, label, size = 'md' }) => {
  const getBallStyle = (num: number) => {
    if (num === 0) {
      return 'bg-gradient-to-br from-rose-600 via-purple-600 to-indigo-900 border-2 border-amber-300 shadow-[0_0_20px_rgba(236,72,153,0.8)] text-amber-200';
    }
    if (num === 5) {
      return 'bg-gradient-to-br from-emerald-500 via-purple-600 to-indigo-900 border-2 border-amber-300 shadow-[0_0_20px_rgba(16,185,129,0.8)] text-amber-200';
    }
    if ([1, 3, 7, 9].includes(num)) {
      return 'bg-gradient-to-br from-emerald-400 via-emerald-600 to-teal-950 border-2 border-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.8)] text-emerald-100';
    }
    // 2, 4, 6, 8
    return 'bg-gradient-to-br from-rose-500 via-pink-600 to-red-950 border-2 border-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.8)] text-rose-100';
  };

  const dimensions = {
    sm: 'w-10 h-10 text-lg',
    md: 'w-14 h-14 text-2xl sm:w-16 sm:h-16 sm:text-3xl',
    lg: 'w-20 h-20 text-4xl',
  }[size];

  const sizeTag = number >= 5 ? 'BIG' : 'SMALL';

  return (
    <div className="flex flex-col items-center">
      <div
        className={`${dimensions} ${getBallStyle(
          number
        )} rounded-full flex items-center justify-center font-black font-mono relative shadow-lg transform transition-transform duration-300 hover:scale-105 active:scale-95`}
      >
        {/* Sphere 3D shine overlay */}
        <div className="absolute top-1 left-2 w-1/3 h-1/3 bg-white/35 rounded-full blur-[1px] pointer-events-none" />
        <span className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">{number}</span>
      </div>

      {label && (
        <span
          className={`text-[9px] font-mono font-bold mt-1.5 px-2 py-0.5 rounded-full border ${
            label === 'MATCHING'
              ? 'bg-emerald-950/90 text-amber-300 border-amber-400/80 shadow-[0_0_10px_#ffd93d]'
              : 'bg-pink-950/90 text-rose-300 border-rose-400/80 shadow-[0_0_10px_#ff6b6b]'
          }`}
        >
          {label} ({sizeTag})
        </span>
      )}
    </div>
  );
};
