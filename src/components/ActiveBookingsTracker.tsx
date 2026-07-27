import React, { useState, useEffect } from 'react';
import { Booking, BookingStatus } from '../types';
import { bookingManager } from '../services/bookingManager';
import { LiveDeliveryMap } from './LiveDeliveryMap';
import { RatingAndReview } from './RatingAndReview';
import {
  Clock,
  CheckCircle2,
  ChefHat,
  Sparkles,
  CheckCheck,
  XCircle,
  ArrowRight,
  Play,
  Pause,
  Phone,
  MapPin,
  X,
  Utensils,
  Bike,
  Navigation,
  QrCode,
  Banknote,
  Star,
  MessageSquare,
  ThumbsUp,
} from 'lucide-react';

interface ActiveBookingsTrackerProps {
  onClose?: () => void;
  isModal?: boolean;
}

export const ActiveBookingsTracker: React.FC<ActiveBookingsTrackerProps> = ({
  onClose,
  isModal = false,
}) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBookingForRating, setSelectedBookingForRating] = useState<Booking | null>(null);

  useEffect(() => {
    const update = () => {
      setBookings(bookingManager.getBookings());
    };
    update();
    const unsubscribe = bookingManager.subscribe(update);
    return () => unsubscribe();
  }, []);

  const activeBookings = bookings.filter(
    (b) => b.status !== 'completed' && b.status !== 'cancelled'
  );

  const pastBookings = bookings.filter(
    (b) => b.status === 'completed' || b.status === 'cancelled'
  );

  const DINE_STEPS: { status: BookingStatus; label: string; icon: React.ReactNode }[] = [
    { status: 'pending', label: 'Received', icon: <Clock className="w-3.5 h-3.5" /> },
    { status: 'confirmed', label: 'Confirmed', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { status: 'preparing', label: 'Preparing', icon: <ChefHat className="w-3.5 h-3.5" /> },
    { status: 'ready', label: 'Ready & Reserved', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { status: 'completed', label: 'Completed', icon: <CheckCheck className="w-3.5 h-3.5" /> },
  ];

  const DELIVERY_STEPS: { status: BookingStatus; label: string; icon: React.ReactNode }[] = [
    { status: 'pending', label: 'Placed', icon: <Clock className="w-3.5 h-3.5" /> },
    { status: 'confirmed', label: 'Accepted', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { status: 'preparing', label: 'Kitchen', icon: <ChefHat className="w-3.5 h-3.5" /> },
    { status: 'out_for_delivery', label: 'On Way', icon: <Bike className="w-3.5 h-3.5" /> },
    { status: 'approaching', label: 'Near You', icon: <Navigation className="w-3.5 h-3.5" /> },
    { status: 'completed', label: 'Delivered', icon: <CheckCheck className="w-3.5 h-3.5" /> },
  ];

  const getStepIndex = (status: BookingStatus, isDelivery: boolean) => {
    if (isDelivery) {
      switch (status) {
        case 'pending': return 0;
        case 'confirmed': return 1;
        case 'preparing': return 2;
        case 'ready':
        case 'out_for_delivery': return 3;
        case 'approaching': return 4;
        case 'completed': return 5;
        default: return -1;
      }
    }
    switch (status) {
      case 'pending': return 0;
      case 'confirmed': return 1;
      case 'preparing': return 2;
      case 'ready': return 3;
      case 'completed': return 4;
      default: return -1;
    }
  };

  const advanceNextStatus = (booking: Booking) => {
    const isDelivery = booking.bookingType === 'delivery';
    const steps = isDelivery ? DELIVERY_STEPS : DINE_STEPS;
    const idx = getStepIndex(booking.status, isDelivery);
    if (idx >= 0 && idx < steps.length - 1) {
      const nextStatus = steps[idx + 1].status;
      bookingManager.updateBookingStatus(booking.id, nextStatus);
    }
  };

  const cancelBooking = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking/order?')) {
      bookingManager.updateBookingStatus(bookingId, 'cancelled');
    }
  };

  const content = (
    <div className="space-y-6 text-slate-100">
      {/* Top Banner / Title */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <h2 className="text-lg font-bold text-white">Live Booking & Order GPS Tracker</h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time delivery boy info & location updates with audio notifications
          </p>
        </div>
        {isModal && onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Active Bookings List */}
      <div className="space-y-4">
        {activeBookings.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/60 border border-slate-800 rounded-2xl text-slate-400">
            <Utensils className="w-10 h-10 mx-auto mb-2 opacity-30 text-amber-400" />
            <p className="font-semibold text-sm text-slate-200">No active orders or bookings right now</p>
            <p className="text-xs text-slate-500 mt-1">
              Place a Food Delivery order or Table reservation to experience real-time GPS tracking & delivery executive notifications.
            </p>
          </div>
        ) : (
          activeBookings.map((b) => {
            const isDelivery = b.bookingType === 'delivery';
            const steps = isDelivery ? DELIVERY_STEPS : DINE_STEPS;
            const currentIdx = getStepIndex(b.status, isDelivery);

            return (
              <div
                key={b.id}
                className="bg-slate-900/90 border-2 border-amber-500/30 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4 relative overflow-hidden"
              >
                {/* Top Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={b.hotelImage}
                      alt={b.hotelName}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-700 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-base text-amber-300">{b.hotelName}</span>
                        <span className="text-[10px] font-bold bg-slate-800 border border-slate-700 text-slate-300 px-2 py-0.5 rounded-md">
                          {b.id}
                        </span>
                        {isDelivery && (
                          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Bike className="w-3 h-3" /> Food Delivery
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">
                        {b.guestName} • {b.bookingDate} @ {b.bookingTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    {b.paymentMethod === 'cod' ? (
                      <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                        <Banknote className="w-3 h-3 text-emerald-400" />
                        Cash on Delivery
                      </span>
                    ) : (
                      <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                        <QrCode className="w-3 h-3 text-purple-400" />
                        UPI: 6309556331@ybl
                      </span>
                    )}
                    <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-xl border border-slate-700">
                      ETA: <strong className="text-amber-400">{b.estimatedTime || '12 mins'}</strong>
                    </span>
                  </div>
                </div>

                {/* Live GPS Delivery Map Component for Food Delivery orders */}
                {isDelivery && <LiveDeliveryMap booking={b} />}

                {/* Progress Stepper Bar */}
                <div className="bg-slate-950/80 border border-slate-800/80 p-3.5 rounded-2xl space-y-3">
                  <div className={`grid grid-cols-${steps.length} gap-1 relative`}>
                    {steps.map((step, idx) => {
                      const isDone = currentIdx >= idx;
                      const isCurrent = currentIdx === idx;
                      return (
                        <div key={step.status + idx} className="flex flex-col items-center text-center">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                              isCurrent
                                ? 'bg-amber-500 text-slate-950 ring-4 ring-amber-500/20 font-bold scale-110'
                                : isDone
                                ? 'bg-emerald-500 text-slate-950 font-bold'
                                : 'bg-slate-800 text-slate-500'
                            }`}
                          >
                            {step.icon}
                          </div>
                          <span
                            className={`text-[10px] font-semibold mt-1.5 leading-tight ${
                              isCurrent
                                ? 'text-amber-400 font-extrabold'
                                : isDone
                                ? 'text-emerald-400'
                                : 'text-slate-500'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Pre-ordered items summary if any */}
                {b.selectedItems && b.selectedItems.length > 0 && (
                  <div className="bg-slate-800/40 border border-slate-800 p-3 rounded-xl text-xs space-y-1">
                    <span className="font-bold text-slate-300 block mb-1">
                      Ordered Menu Items (Paid Total: ₹{b.totalAmount}):
                    </span>
                    <p className="text-slate-400 truncate">
                      {b.selectedItems.map((i) => `${i.quantity}x ${i.item.name}`).join(', ')}
                    </p>
                  </div>
                )}

                {/* Real-time simulation control bar */}
                <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => bookingManager.toggleAutoAdvance(b.id)}
                      className={`px-2.5 py-1 rounded-lg border font-semibold flex items-center gap-1 transition-all ${
                        b.autoAdvance
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                      title="Toggle auto-advancing live simulation timer"
                    >
                      {b.autoAdvance ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      {b.autoAdvance ? 'Auto Live GPS ON' : 'Paused GPS'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      onClick={() => cancelBooking(b.id)}
                      className="text-rose-400 hover:text-rose-300 px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 font-medium"
                    >
                      Cancel Order
                    </button>

                    {currentIdx < steps.length - 1 && (
                      <button
                        onClick={() => advanceNextStatus(b)}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-3 py-1 rounded-lg shadow-sm flex items-center gap-1 transition-all"
                      >
                        Simulate Next GPS Step <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Past Completed / Cancelled History */}
      {pastBookings.length > 0 && (
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Order & Booking History ({pastBookings.length})
          </h3>
          <div className="space-y-3">
            {pastBookings.map((b) => (
              <div
                key={b.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300 space-y-3 shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-white text-sm">{b.hotelName}</span>
                      <span className="text-[10px] font-bold bg-slate-800 border border-slate-700 text-slate-400 px-2 py-0.5 rounded-md">
                        {b.id}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {b.bookingDate} @ {b.bookingTime} • {b.guestName} • Total ₹{b.totalAmount}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {b.status === 'completed' ? (
                      <>
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-extrabold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1">
                          <CheckCheck className="w-3 h-3" /> Delivered
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedBookingForRating(b)}
                          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-xl shadow-md transition-all flex items-center gap-1"
                        >
                          <Star className="w-3.5 h-3.5 fill-slate-950" />
                          {b.rating ? 'Edit Review' : 'Rate Order'}
                        </button>
                      </>
                    ) : (
                      <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold text-[10px] px-2.5 py-1 rounded-full">
                        Cancelled
                      </span>
                    )}
                  </div>
                </div>

                {/* Selected items summary */}
                {b.selectedItems && b.selectedItems.length > 0 && (
                  <p className="text-[11px] text-slate-400 truncate bg-slate-950/50 p-2 rounded-xl border border-slate-800/60">
                    <span className="font-bold text-slate-300">Items: </span>
                    {b.selectedItems.map((i) => `${i.quantity}x ${i.item.name}`).join(', ')}
                  </p>
                )}

                {/* Submitted Rating Display */}
                {b.rating && (
                  <div className="bg-slate-950/90 border border-amber-500/30 p-3 rounded-xl space-y-1.5 shadow-inner">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= b.rating!.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-700'
                            }`}
                          />
                        ))}
                        <span className="text-xs font-black text-amber-300 ml-1.5">
                          {b.rating.rating}.0 / 5.0
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500">
                        {new Date(b.rating.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-xs text-slate-200 font-medium italic">
                      "{b.rating.feedback}"
                    </p>

                    {b.rating.tags && b.rating.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {b.rating.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full"
                          >
                            ✓ {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              </div>
            ))}
          </div>
        </div>
      )}

      {/* Post-Delivery Unrated Order Prompt Banner */}
      {pastBookings.some((b) => b.status === 'completed' && !b.rating) && (
        <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border-2 border-amber-500/50 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg animate-pulse">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-slate-950" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                Post-Delivery Review Pending
              </span>
              <p className="text-sm font-extrabold text-white">
                How was your recent order from {pastBookings.find((b) => b.status === 'completed' && !b.rating)?.hotelName}?
              </p>
              <p className="text-xs text-slate-300">
                Rate your food quality & delivery executive speed to earn reward points.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const unrated = pastBookings.find((b) => b.status === 'completed' && !b.rating);
              if (unrated) setSelectedBookingForRating(unrated);
            }}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all shrink-0 flex items-center gap-1.5"
          >
            <Star className="w-4 h-4 fill-slate-950" />
            <span>Rate Hotel & Rider</span>
          </button>
        </div>
      )}

      {/* Post-Delivery Rating Modal Popup */}
      {selectedBookingForRating && (
        <RatingAndReview
          booking={selectedBookingForRating}
          onClose={() => setSelectedBookingForRating(null)}
          onSubmitted={() => setBookings(bookingManager.getBookings())}
        />
      )}
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl max-h-[88vh] overflow-y-auto p-5 sm:p-6 shadow-2xl relative">
          {content}
        </div>
      </div>
    );
  }

  return content;
};

