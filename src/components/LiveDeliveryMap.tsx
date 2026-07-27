import React from 'react';
import { Booking } from '../types';
import { Navigation, Phone, Star, ShieldCheck, MapPin, Bike, BellRing, Sparkles, CheckCircle2 } from 'lucide-react';

interface LiveDeliveryMapProps {
  booking: Booking;
}

export const LiveDeliveryMap: React.FC<LiveDeliveryMapProps> = ({ booking }) => {
  const executive = booking.deliveryExecutive || {
    name: 'Ramesh Kumar',
    phone: '+91 98765 12345',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 4.9,
    vehicleNumber: 'TS 09 EX 4218',
    vehicleModel: 'Hero Splendor Plus',
    totalDeliveries: '1,480+',
    currentProgressPercent: 75,
    nearestPointReached: true,
    etaMinutes: 2,
    distanceKm: 0.3,
  };

  const isApproaching = booking.status === 'approaching' || executive.currentProgressPercent >= 75;
  const isDelivered = booking.status === 'completed';

  // Compute bike marker offset along map SVG path based on currentProgressPercent (0 to 100)
  const progress = Math.min(100, Math.max(0, executive.currentProgressPercent || 30));

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl space-y-4 text-slate-100">
      
      {/* Nearest Point High Visibility Urgent Notification Alert */}
      {isApproaching && !isDelivered && (
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 p-3.5 text-slate-950 font-black text-xs flex items-center justify-between gap-3 shadow-lg animate-pulse">
          <div className="flex items-center gap-2.5">
            <div className="bg-slate-950 text-amber-400 p-2 rounded-xl shrink-0">
              <BellRing className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <p className="text-xs uppercase font-extrabold tracking-wider text-slate-950">
                🚨 ARRIVING AT NEAREST POINT!
              </p>
              <p className="text-xs text-slate-950 font-bold">
                {executive.name} ({executive.phone}) is ~{executive.distanceKm || 0.3} km away near your landmark.
              </p>
            </div>
          </div>
          <a
            href={`tel:${executive.phone}`}
            className="bg-slate-950 hover:bg-slate-900 text-white font-black text-xs px-3.5 py-2 rounded-xl shadow-md shrink-0 flex items-center gap-1.5 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>Call Executive</span>
          </a>
        </div>
      )}

      {/* Simulated Live GPS Map Canvas Header */}
      <div className="relative w-full h-56 sm:h-64 bg-slate-900 overflow-hidden border-b border-slate-800">
        
        {/* Dark Grid Lines representing Streets */}
        <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#475569" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Main Highway & Curved Delivery Route */}
          <path
            d="M 40 180 Q 180 80 320 180 T 560 120"
            fill="none"
            stroke="#334155"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 40 180 Q 180 80 320 180 T 560 120"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="4"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
        </svg>

        {/* Live Distance & ETA Pill Overlay */}
        <div className="absolute top-3 left-3 z-10 bg-slate-950/90 border border-slate-700/80 rounded-2xl px-3.5 py-2 backdrop-blur-md shadow-xl flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Live Location Update
            </p>
            <p className="text-xs font-black text-amber-300">
              {isDelivered
                ? 'Delivered'
                : `${executive.distanceKm || '0.5'} km away • ETA ${executive.etaMinutes || '2'} mins`}
            </p>
          </div>
        </div>

        {/* Live Navigation Badge */}
        <div className="absolute top-3 right-3 z-10 bg-amber-500 text-slate-950 font-black text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
          <Navigation className="w-3.5 h-3.5 fill-slate-950" />
          <span>GPS Live</span>
        </div>

        {/* Start Point: Restaurant Icon Pin */}
        <div className="absolute left-8 bottom-12 z-10 flex flex-col items-center">
          <div className="bg-slate-900 text-amber-400 border-2 border-amber-500 p-2 rounded-2xl shadow-xl flex items-center justify-center">
            <span className="text-xs font-black">🏨</span>
          </div>
          <span className="text-[10px] font-bold text-amber-300 bg-slate-950/80 px-2 py-0.5 rounded-md mt-1 border border-slate-800">
            {booking.hotelName}
          </span>
        </div>

        {/* End Point: Customer Destination House Pin */}
        <div className="absolute right-8 top-12 z-10 flex flex-col items-center">
          <div className="bg-emerald-500 text-slate-950 border-2 border-emerald-300 p-2 rounded-2xl shadow-xl flex items-center justify-center">
            <MapPin className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-bold text-emerald-300 bg-slate-950/80 px-2 py-0.5 rounded-md mt-1 border border-slate-800">
            Delivery Point
          </span>
        </div>

        {/* Moving Bike Marker along percentage progress */}
        <div
          className="absolute z-20 transition-all duration-1000 ease-linear flex flex-col items-center"
          style={{
            left: `calc(${15 + progress * 0.65}%)`,
            top: `calc(${65 - Math.sin((progress / 100) * Math.PI) * 35}%)`,
          }}
        >
          {/* Animated Delivery Executive Bike Pin */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-2 border-white shadow-2xl flex items-center justify-center font-black animate-bounce">
              <Bike className="w-5 h-5" />
            </div>
            {/* Pulsing Location Halo */}
            <span className="absolute -inset-2 rounded-full bg-amber-400/30 animate-ping pointer-events-none" />
          </div>
          <span className="text-[10px] font-extrabold text-white bg-slate-900 border border-amber-500/50 px-2 py-0.5 rounded-md mt-1 shadow-lg whitespace-nowrap">
            🛵 {executive.name}
          </span>
        </div>

      </div>

      {/* Delivery Boy Information Card */}
      <div className="p-4 sm:p-5 space-y-4">
        
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={executive.photo}
              alt={executive.name}
              className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500 shadow-md shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-white">{executive.name}</h3>
                <span className="bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {executive.rating}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Delivery Partner • <strong className="text-slate-300">{executive.totalDeliveries} orders delivered</strong>
              </p>
              <p className="text-[11px] text-amber-400/90 font-mono font-semibold mt-1">
                Vehicle: {executive.vehicleModel} ({executive.vehicleNumber})
              </p>
            </div>
          </div>

          {/* Direct Call Button */}
          <a
            href={`tel:${executive.phone}`}
            className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span>Call {executive.phone}</span>
          </a>
        </div>

        {/* Delivery Address Details */}
        {booking.deliveryAddress && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex items-start gap-2 text-xs">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-400 font-bold block">Delivery Address:</span>
              <p className="text-slate-200 font-medium">{booking.deliveryAddress}</p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
