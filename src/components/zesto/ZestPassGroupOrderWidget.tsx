import React, { useState } from 'react';
import { Users, Tag, CheckCircle2, Zap, Building, Sparkles, ArrowRight } from 'lucide-react';

interface ZestPassGroupOrderWidgetProps {
  buildingName?: string;
  onJoinGroupOrder?: () => void;
}

export const ZestPassGroupOrderWidget: React.FC<ZestPassGroupOrderWidgetProps> = ({
  buildingName = 'Metpally Enclave / Market Building',
  onJoinGroupOrder,
}) => {
  const [joined, setJoined] = useState(false);
  const [activeUsers, setActiveUsers] = useState(4);

  const handleToggle = () => {
    if (!joined) {
      setJoined(true);
      setActiveUsers((prev) => prev + 1);
      if (onJoinGroupOrder) onJoinGroupOrder();
    } else {
      setJoined(false);
      setActiveUsers((prev) => prev - 1);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-lime-950/40 border border-lime-500/30 p-4 shadow-xl transition-all hover:border-lime-500/50">
      
      {/* Background Accent Glow */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-lime-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        {/* Left Section */}
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-lime-500/20 text-lime-400 border border-lime-500/40 flex items-center justify-center shrink-0 shadow-inner">
            <Zap className="w-6 h-6 fill-lime-400/20 animate-pulse" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider bg-lime-500 text-slate-950 px-2 py-0.5 rounded-full">
                Zest-Pass Active
              </span>
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-lime-400" />
                {buildingName}
              </span>
            </div>

            <h3 className="text-sm sm:text-base font-black text-white tracking-tight">
              Neighborhood Group Order
            </h3>

            <p className="text-xs text-slate-300">
              <span className="font-extrabold text-lime-400">{activeUsers} neighbors</span> in your building ordering from this hub • <span className="font-extrabold text-amber-300">20% Discount Activated</span>
            </p>
          </div>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={handleToggle}
          className={`px-4 py-2.5 rounded-xl font-black text-xs transition-all flex items-center gap-2 shrink-0 shadow-lg ${
            joined
              ? 'bg-emerald-500 text-slate-950 border border-emerald-400'
              : 'bg-lime-500 hover:bg-lime-400 text-slate-950'
          }`}
        >
          {joined ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Group Discount Applied (20% Off)</span>
            </>
          ) : (
            <>
              <Users className="w-4 h-4" />
              <span>Join Building Group Order</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>

      </div>
    </div>
  );
};
