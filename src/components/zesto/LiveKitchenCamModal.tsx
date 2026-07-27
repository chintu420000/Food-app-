import React, { useState, useEffect } from 'react';
import { X, Video, ShieldCheck, Flame, Sparkles, RefreshCw, Eye, ChefHat, Clock } from 'lucide-react';

interface LiveKitchenCamModalProps {
  restaurantName: string;
  dishName: string;
  onClose: () => void;
}

export const LiveKitchenCamModal: React.FC<LiveKitchenCamModalProps> = ({
  restaurantName,
  dishName,
  onClose,
}) => {
  const [prepStep, setPrepStep] = useState(0);
  const [temperature, setTemperature] = useState(185);

  const steps = [
    'Sautéing aromatic spices & herbs in cold-pressed oil',
    'Adding fresh house broth & slow simmer',
    'Plating & garnish with organic microgreens',
    'Sealing with tamper-evident hygienic foil',
    'Quality check & handed over to Zesto Express Rider',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setPrepStep((prev) => (prev + 1) % steps.length);
      setTemperature(180 + Math.floor(Math.random() * 15));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <Video className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  Live Kitchen Cam #2
                </span>
                <span className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded-full border border-slate-700">
                  HD 1080p
                </span>
              </div>
              <p className="text-sm font-extrabold text-white truncate max-w-[280px]">
                {dishName} • {restaurantName}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Camera View Box */}
        <div className="relative bg-black aspect-video flex items-center justify-center overflow-hidden">
          {/* Simulated Video Stream Background */}
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
            alt="Live Kitchen"
            className="w-full h-full object-cover opacity-80 filter brightness-90 saturate-110"
          />

          {/* Steam / Heat Effect Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/60" />

          {/* Live Overlay Badges */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <div className="bg-rose-600 text-white font-black text-[10px] px-2.5 py-1 rounded-lg uppercase tracking-widest flex items-center gap-1 shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              LIVE STREAM
            </div>

            <div className="bg-slate-900/80 backdrop-blur-md text-amber-300 border border-amber-500/30 font-bold text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              Pan Temp: {temperature}°C
            </div>
          </div>

          <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-slate-300 border border-slate-700 font-bold text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-lime-400" />
            28 Watching
          </div>

          {/* Center Live Chef Activity Box */}
          <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-lime-500/20 text-lime-400 border border-lime-500/30 flex items-center justify-center shrink-0">
                <ChefHat className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Current Cooking Phase
                </p>
                <p className="text-xs font-black text-lime-300 truncate">
                  {steps[prepStep]}
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[10px] font-black uppercase text-slate-400">Hygienic Rating</span>
              <p className="text-xs font-black text-emerald-400 flex items-center justify-end gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Certified
              </p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Zesto Live Cam ensures complete meal transparency & safety</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all"
          >
            Close Live Feed
          </button>
        </div>

      </div>
    </div>
  );
};
