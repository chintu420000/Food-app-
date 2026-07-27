import React, { useState, useEffect } from 'react';
import { Bike, Navigation, Phone, CheckCircle2, MapPin, Banknote, QrCode, Clock, AlertCircle, RefreshCw, ChevronRight, UserCheck } from 'lucide-react';
import { multiAuthManager, RiderUser } from '../../services/multiAuthManager';
import { bookingManager } from '../../services/bookingManager';
import { Booking, BookingStatus } from '../../types';

interface RiderDashboardProps {
  onSwitchRiderModal: () => void;
  onOpenProfileSettings?: () => void;
}

export const RiderDashboard: React.FC<RiderDashboardProps> = ({ onSwitchRiderModal, onOpenProfileSettings }) => {
  const [currentRider, setCurrentRider] = useState<RiderUser | null>(multiAuthManager.getCurrentRider());
  const [allRiders, setAllRiders] = useState<RiderUser[]>(multiAuthManager.getRiders());
  const [bookings, setBookings] = useState<Booking[]>(bookingManager.getBookings());
  const [selectedFilter, setSelectedFilter] = useState<'assigned' | 'all'>('assigned');

  useEffect(() => {
    const unsubAuth = multiAuthManager.subscribe(() => {
      setCurrentRider(multiAuthManager.getCurrentRider());
      setAllRiders(multiAuthManager.getRiders());
    });
    const unsubBooking = bookingManager.subscribe(() => {
      setBookings(bookingManager.getBookings());
    });

    return () => {
      unsubAuth();
      unsubBooking();
    };
  }, []);

  if (!currentRider) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 text-center space-y-4">
        <div className="w-16 h-16 bg-purple-500/20 text-purple-400 rounded-3xl flex items-center justify-center mx-auto border border-purple-500/30">
          <Bike className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-white">Rider Portal Sign-In Required</h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Please log in or register with valid government identity proof (Aadhaar / PAN) to view assigned delivery orders.
        </p>
        <button
          onClick={onSwitchRiderModal}
          className="bg-purple-600 hover:bg-purple-500 text-white font-black text-sm px-6 py-3 rounded-2xl shadow-xl transition-all"
        >
          Open Rider Login / Register
        </button>
      </div>
    );
  }

  // Filter orders matching current rider or unassigned delivery orders
  const riderOrders = bookings.filter((b) => {
    if (b.bookingType !== 'delivery') return false;
    if (selectedFilter === 'assigned') {
      return (
        b.deliveryExecutive?.name?.toLowerCase().includes(currentRider.name.toLowerCase()) ||
        b.deliveryExecutive?.phone?.includes(currentRider.phone)
      );
    }
    return true;
  });

  const activeRiderDeliveries = riderOrders.filter((b) => b.status !== 'completed' && b.status !== 'cancelled');
  const completedDeliveries = riderOrders.filter((b) => b.status === 'completed');

  const handleStatusUpdate = (bookingId: string, newStatus: BookingStatus) => {
    bookingManager.updateBookingStatus(bookingId, newStatus);
  };

  const handleSwitchActiveRider = (riderId: string) => {
    multiAuthManager.setCurrentRiderById(riderId);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Rider Header Bar */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-purple-600/30 border-2 border-purple-500 flex items-center justify-center text-purple-300 font-black text-2xl shadow-lg">
              🛵
            </div>
            <span
              className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-slate-900 ${
                currentRider.isOnline ? 'bg-emerald-400' : 'bg-slate-500'
              }`}
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2.5 py-0.5 rounded-full">
                Active Delivery Boy
              </span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> ID Verified ({currentRider.aadhaarNumber || 'Aadhaar OK'})
              </span>
            </div>

            <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
              {currentRider.name}
              <span className="text-xs font-mono font-normal text-slate-400">({currentRider.phone})</span>
            </h1>

            <p className="text-xs text-slate-400">
              Vehicle: <strong className="text-purple-300">{currentRider.vehicleNumber}</strong> • Rating: ⭐ {currentRider.rating}
            </p>
          </div>
        </div>

        {/* Quick Rider Selector Dropdown & Status Toggle */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={currentRider.id}
            onChange={(e) => handleSwitchActiveRider(e.target.value)}
            className="bg-slate-950 border border-purple-500/40 text-xs font-bold text-purple-200 px-3 py-2 rounded-xl focus:outline-none"
          >
            {allRiders.map((r) => (
              <option key={r.id} value={r.id}>
                Switch Rider: {r.name} ({r.phone})
              </option>
            ))}
          </select>

          <button
            onClick={() => multiAuthManager.toggleRiderStatus(currentRider.id)}
            className={`text-xs font-extrabold px-3.5 py-2 rounded-xl border transition-all ${
              currentRider.isOnline
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            {currentRider.isOnline ? '🟢 Online (Duty)' : '🔴 Offline'}
          </button>

          {onOpenProfileSettings && (
            <button
              onClick={onOpenProfileSettings}
              className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-extrabold text-xs px-3.5 py-2 rounded-xl transition-all"
            >
              ⚙️ Rider Profile & KYC
            </button>
          )}

          <button
            onClick={onSwitchRiderModal}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-md transition-all"
          >
            Sign Out / Switch
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <p className="text-xs font-semibold text-slate-400">Active Deliveries</p>
          <p className="text-2xl font-black text-amber-400 mt-1">{activeRiderDeliveries.length}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <p className="text-xs font-semibold text-slate-400">Completed Deliveries</p>
          <p className="text-2xl font-black text-emerald-400 mt-1">{completedDeliveries.length}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <p className="text-xs font-semibold text-slate-400">Total Assigned Value</p>
          <p className="text-2xl font-black text-purple-300 mt-1">
            ₹{riderOrders.reduce((sum, o) => sum + o.totalAmount, 0)}
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <p className="text-xs font-semibold text-slate-400">Verified Identity</p>
          <p className="text-sm font-bold text-emerald-400 mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Aadhaar & PAN OK
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedFilter('assigned')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              selectedFilter === 'assigned'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            Assigned to {currentRider.name} ({activeRiderDeliveries.length})
          </button>
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
              selectedFilter === 'all'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            View All Delivery Orders ({bookings.filter((b) => b.bookingType === 'delivery').length})
          </button>
        </div>
      </div>

      {/* Rider Orders List */}
      <div className="space-y-4">
        {riderOrders.length === 0 ? (
          <div className="p-12 text-center bg-slate-900/50 border border-slate-800 rounded-3xl space-y-3">
            <Bike className="w-12 h-12 mx-auto text-slate-600" />
            <h3 className="text-base font-bold text-slate-300">No delivery orders currently assigned to {currentRider.name}</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Place a delivery order from the Customer App or assign an order from Admin Panel to see it show up live here!
            </p>
          </div>
        ) : (
          riderOrders.map((order) => {
            const isCOD = order.paymentMethod === 'cod';

            return (
              <div
                key={order.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4 hover:border-purple-500/40 transition-all"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-black text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
                      {order.id}
                    </span>
                    <div>
                      <h3 className="text-base font-black text-white">{order.hotelName}</h3>
                      <p className="text-xs text-slate-400">📍 {order.hotelAddress || 'Korutla Central'}</p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-black uppercase px-3 py-1 rounded-full border ${
                        order.status === 'completed'
                          ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                          : order.status === 'out_for_delivery' || order.status === 'approaching'
                          ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 animate-pulse'
                          : 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                      }`}
                    >
                      {order.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                </div>

                {/* Grid info: Customer details & Payment info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  
                  {/* Customer Info */}
                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      Customer Delivery Address
                    </p>
                    <p className="font-extrabold text-white text-sm">{order.guestName}</p>
                    <p className="text-slate-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-purple-400" />
                      <a href={`tel:${order.guestPhone}`} className="hover:underline text-purple-300 font-bold">
                        {order.guestPhone}
                      </a>
                    </p>
                    <p className="text-slate-400 flex items-start gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <span>{order.deliveryAddress || 'Korutla Main Town'}</span>
                    </p>
                  </div>

                  {/* Order Amount & Payment Type */}
                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      Payment & Order Value
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-black text-amber-400">₹{order.totalAmount}</span>
                      {isCOD ? (
                        <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                          <Banknote className="w-3.5 h-3.5 text-emerald-400" />
                          Collect Cash on Delivery
                        </span>
                      ) : (
                        <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                          <QrCode className="w-3.5 h-3.5 text-purple-400" />
                          Prepaid (PhonePe QR / UPI)
                        </span>
                      )}
                    </div>
                    
                    {/* Ordered Items summary */}
                    <p className="text-[11px] text-slate-400 mt-1">
                      Items ({order.selectedItems.length}):{' '}
                      {order.selectedItems.map((i) => `${i.item.name} (x${i.quantity})`).join(', ')}
                    </p>
                  </div>

                </div>

                {/* Workflow Buttons */}
                <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>ETA: {order.estimatedTime || '15 mins'}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => handleStatusUpdate(order.id, 'confirmed')}
                        className="bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-md transition-all"
                      >
                        1. Accept Order
                      </button>
                    )}

                    {(order.status === 'confirmed' || order.status === 'pending') && (
                      <button
                        onClick={() => handleStatusUpdate(order.id, 'preparing')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-md transition-all"
                      >
                        2. Arrived at Restaurant
                      </button>
                    )}

                    {(order.status === 'preparing' || order.status === 'ready') && (
                      <button
                        onClick={() => handleStatusUpdate(order.id, 'out_for_delivery')}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2 rounded-xl shadow-md transition-all flex items-center gap-1"
                      >
                        <Bike className="w-3.5 h-3.5" />
                        3. Pick Up Food & Start Delivery
                      </button>
                    )}

                    {order.status === 'out_for_delivery' && (
                      <button
                        onClick={() => handleStatusUpdate(order.id, 'approaching')}
                        className="bg-orange-500 hover:bg-orange-400 text-slate-950 font-black text-xs px-4 py-2 rounded-xl shadow-md transition-all"
                      >
                        4. Approaching Customer Spot
                      </button>
                    )}

                    {(order.status === 'out_for_delivery' || order.status === 'approaching') && (
                      <button
                        onClick={() => handleStatusUpdate(order.id, 'completed')}
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-4 py-2 rounded-xl shadow-md transition-all flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isCOD ? `Mark Delivered (Collect ₹${order.totalAmount})` : 'Mark Delivered'}
                      </button>
                    )}

                    {order.status === 'completed' && (
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Order Successfully Delivered
                      </span>
                    )}
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
