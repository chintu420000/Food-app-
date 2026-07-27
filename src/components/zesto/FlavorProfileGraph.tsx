import React from 'react';
import { FlavorProfile } from '../../types';

interface FlavorProfileGraphProps {
  profile: FlavorProfile;
  matchScore?: number;
  macroLock?: string;
}

export const FlavorProfileGraph: React.FC<FlavorProfileGraphProps> = ({
  profile,
  matchScore = 94,
  macroLock = 'Keto-friendly (Low Sodium)',
}) => {
  const points = [
    { label: 'SPICY', value: profile.spicy, color: '#ef4444' },
    { label: 'UMAMI', value: profile.umami, color: '#eab308' },
    { label: 'SWEET', value: profile.sweet, color: '#ec4899' },
    { label: 'SAVORY', value: profile.savory, color: '#22c55e' },
    { label: 'BITTER', value: profile.bitter, color: '#a855f7' },
  ];

  // Calculate SVG line path for flavor graph
  const width = 320;
  const height = 90;
  const paddingX = 25;
  const usableWidth = width - paddingX * 2;
  const stepX = usableWidth / (points.length - 1);

  const coords = points.map((p, idx) => {
    const x = paddingX + idx * stepX;
    // Map value 0..100 to y (height - padding) to padding
    const y = height - 20 - (p.value / 100) * 50;
    return { x, y, value: p.value, color: p.color };
  });

  const pathD = coords.reduce((acc, c, idx) => {
    return idx === 0 ? `M ${c.x} ${c.y}` : `${acc} L ${c.x} ${c.y}`;
  }, '');

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl">
      {/* Top Match Bar */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
            Flavor Profile Matching
          </span>
          {macroLock && (
            <p className="text-[11px] text-lime-400 font-bold flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
              Macro-Lock: {macroLock}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 bg-lime-500/20 border border-lime-500/40 text-lime-400 px-2.5 py-1 rounded-full">
          <span className="text-xs font-black">{matchScore}%</span>
          <span className="text-[10px] uppercase font-bold text-lime-300">Match</span>
        </div>
      </div>

      {/* Line Graph */}
      <div className="relative py-1">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-24 overflow-visible">
          {/* Background grid lines */}
          <line x1={paddingX} y1={height - 20} x2={width - paddingX} y2={height - 20} stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={paddingX} y1={height - 45} x2={width - paddingX} y2={height - 45} stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={paddingX} y1={height - 70} x2={width - paddingX} y2={height - 70} stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

          {/* Area fill */}
          <path
            d={`${pathD} L ${coords[coords.length - 1].x} ${height - 20} L ${coords[0].x} ${height - 20} Z`}
            fill="url(#flavorGradient)"
            opacity="0.3"
          />

          {/* Gradient definition */}
          <defs>
            <linearGradient id="flavorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#84cc16" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#84cc16" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Path line */}
          <path d={pathD} fill="none" stroke="#84cc16" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Points */}
          {coords.map((c, i) => (
            <g key={i}>
              <circle cx={c.x} cy={c.y} r="5" fill="#0f172a" stroke="#84cc16" strokeWidth="2.5" />
              <circle cx={c.x} cy={c.y} r="2.5" fill="#84cc16" />
            </g>
          ))}
        </svg>

        {/* Labels below */}
        <div className="flex justify-between px-1 text-[10px] font-black tracking-wider text-slate-400 uppercase">
          {points.map((p) => (
            <div key={p.label} className="text-center">
              <span className="block text-slate-300">{p.label}</span>
              <span className="text-[9px] text-lime-400 font-bold">{p.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
