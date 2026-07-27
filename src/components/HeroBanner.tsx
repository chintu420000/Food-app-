import React, { useState, useEffect } from 'react';
import { Sparkles, Bell, Utensils, ShieldCheck, Zap, MapPin } from 'lucide-react';
import { Hotel } from '../types';
import { locationManager } from '../services/locationManager';

interface HeroBannerProps {
  onQuickDemoBooking: () => void;
  totalHotelsCount: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onQuickDemoBooking, totalHotelsCount }) => {
  const [presentLocation, setPresentLocation] = useState(locationManager.getFormattedLocation());

  useEffect(() => {
    const unsub = locationManager.subscribe(() => {
      setPresentLocation(locationManager.getFormattedLocation());
    });
    return () => unsub();
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40 border border-slate-800 p-6 sm:p-8 md:p-10 mb-8 shadow-2xl">
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="relative z-10 max-w-3xl space-y-4">
        
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black tracking-wide shadow-sm">
            <span className="text-amber-400 font-black">ZESTO™</span>
            <span className="text-slate-400">•</span>
            <span>Taste Delivered</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold tracking-wide shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-rose-400 fill-rose-400/20 animate-bounce" />
            <span>Delivering in {presentLocation}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            Live Rider Tracking & Booking Active
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
          Zesto™ – <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-amber-200 bg-clip-text text-transparent">Fresh Food, Fast Delivery</span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Your Food. Your Way. Cravings, Delivered — browse curated restaurants, track assigned riders live, and experience taste delivered straight to your door.
        </p>

        {/* Quick Features Row */}
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/80">
            <Utensils className="w-4 h-4 text-amber-400" />
            <span>{totalHotelsCount} Hotel & Food Hubs</span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/80">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Real-Time Chimes & Toast Alerts</span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/80">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Instant Pre-Order & Table Reserve</span>
          </div>
        </div>

        {/* Call to action */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            id="demo-booking-btn"
            onClick={onQuickDemoBooking}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4" /> Test Real-Time Booking Alert
          </button>
        </div>

      </div>
    </div>
  );
};
