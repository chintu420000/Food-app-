import React, { useState, useEffect } from 'react';
import { AppNotification } from '../types';
import { bookingManager } from '../services/bookingManager';
import { Bell, CheckCircle2, ChefHat, Sparkles, CheckCheck, XCircle, X } from 'lucide-react';

export const ToastNotifications: React.FC = () => {
  const [activeToast, setActiveToast] = useState<AppNotification | null>(null);

  useEffect(() => {
    let lastNotifId = '';
    
    // Check for new notifications
    const update = () => {
      const all = bookingManager.getNotifications();
      if (all.length > 0) {
        const latest = all[0];
        if (latest.id !== lastNotifId && !latest.read && (Date.now() - latest.timestamp < 10000)) {
          lastNotifId = latest.id;
          setActiveToast(latest);

          // Auto dismiss after 6s
          const timer = setTimeout(() => {
            setActiveToast(null);
          }, 6000);
          return () => clearTimeout(timer);
        }
      }
    };

    update();
    const unsubscribe = bookingManager.subscribe(update);
    return () => unsubscribe();
  }, []);

  if (!activeToast) return null;

  const getIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case 'preparing':
        return <ChefHat className="w-5 h-5 text-amber-400" />;
      case 'ready':
        return <Sparkles className="w-5 h-5 text-sky-400 animate-bounce" />;
      case 'completed':
        return <CheckCheck className="w-5 h-5 text-purple-400" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-rose-400" />;
      default:
        return <Bell className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="fixed top-20 right-4 sm:right-6 z-50 max-w-sm w-full animate-in slide-in-from-right-8 fade-in duration-300">
      <div className="bg-slate-900/95 backdrop-blur-md border-2 border-amber-500/40 p-4 rounded-2xl shadow-2xl shadow-amber-500/10 text-slate-100 flex items-start gap-3 relative">
        <div className="p-2 rounded-xl bg-slate-800 border border-slate-700/80 shrink-0 mt-0.5">
          {getIcon(activeToast.status)}
        </div>
        <div className="flex-1 pr-4">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-bold text-amber-400 tracking-wide uppercase">{activeToast.hotelName}</span>
            <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">Just Now</span>
          </div>
          <h4 className="font-bold text-sm text-slate-100 mb-1">{activeToast.title}</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{activeToast.message}</p>
        </div>
        <button
          onClick={() => setActiveToast(null)}
          className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-800 absolute top-2 right-2"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
