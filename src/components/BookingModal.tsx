import React, { useState, useEffect } from 'react';
import { Hotel, SelectedMenuItem, BookingType, PaymentMethod } from '../types';
import { bookingManager } from '../services/bookingManager';
import { authManager } from '../services/authManager';
import { locationManager } from '../services/locationManager';
import { PaymentModal } from './PaymentModal';
import {
  X,
  Calendar,
  Clock,
  Users,
  User,
  Phone,
  MessageSquare,
  Utensils,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  LogIn,
  Bike,
  MapPin,
  QrCode,
  Smartphone,
  CreditCard,
} from 'lucide-react';

interface BookingModalProps {
  hotel: Hotel;
  preSelectedItems: SelectedMenuItem[];
  onClose: () => void;
  onBookingSuccess: () => void;
  onOpenAuth?: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  hotel,
  preSelectedItems,
  onClose,
  onBookingSuccess,
  onOpenAuth,
}) => {
  const currentUser = authManager.getUser();

  const [bookingType, setBookingType] = useState<BookingType>(
    preSelectedItems.length > 0 ? 'delivery' : 'table'
  );
  const [guestName, setGuestName] = useState(currentUser?.name || '');
  const [guestPhone, setGuestPhone] = useState(currentUser?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(
    `Main Street, ${locationManager.getFormattedLocation()}`
  );
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [bookingDate, setBookingDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [bookingTime, setBookingTime] = useState<string>('19:30');
  const [specialRequests, setSpecialRequests] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('upi_qr');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (currentUser) {
      if (!guestName) setGuestName(currentUser.name);
      if (!guestPhone) setGuestPhone(currentUser.phone);
    }
  }, [currentUser]);

  const totalFoodAmount = preSelectedItems.reduce(
    (sum, item) => sum + item.item.price * item.quantity,
    0
  );

  const finalPayable = totalFoodAmount > 0 ? totalFoodAmount : 500; // minimum reservation deposit if no preselected item

  const executeOrderCreation = (pMethod: PaymentMethod = selectedPaymentMethod) => {
    setIsSubmitting(true);

    setTimeout(() => {
      bookingManager.createBooking({
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelImage: hotel.image,
        hotelPhone: hotel.phone,
        hotelAddress: hotel.address,
        guestName,
        guestPhone,
        guestsCount,
        bookingType,
        deliveryAddress: bookingType === 'delivery' ? deliveryAddress : undefined,
        paymentMethod: pMethod,
        paymentUpiId: '6309556331@ybl',
        bookingDate,
        bookingTime,
        specialRequests,
        selectedItems: preSelectedItems,
        totalAmount: finalPayable,
      });

      setIsSubmitting(false);
      setShowPaymentModal(false);
      onBookingSuccess();
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) {
      alert('Please fill in your name and phone number.');
      return;
    }
    if (bookingType === 'delivery' && !deliveryAddress.trim()) {
      alert('Please provide a delivery address.');
      return;
    }

    // Open PhonePe QR / UPI payment popup first for online payment
    setShowPaymentModal(true);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative text-slate-100 my-auto">
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                  Instant Live Tracking
                </span>
              </div>
              <h2 className="text-xl font-black text-white mt-1">
                {bookingType === 'delivery' ? 'Food Delivery Order' : `Book at ${hotel.name}`}
              </h2>
            </div>
            <button
              id="close-booking-modal-btn"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
            {/* Booking Type Segment */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Select Order & Booking Mode
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setBookingType('delivery')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    bookingType === 'delivery'
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Bike className="w-4 h-4 mb-1 text-amber-400" />
                  <p className="text-xs font-bold">Food Delivery</p>
                  <p className="text-[10px] text-slate-400">Live GPS tracking</p>
                </button>

                <button
                  type="button"
                  onClick={() => setBookingType('preorder')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    bookingType === 'preorder'
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Utensils className="w-4 h-4 mb-1 text-amber-400" />
                  <p className="text-xs font-semibold">Pre-order & Dine</p>
                  <p className="text-[10px] text-slate-400">Table + Food</p>
                </button>

                <button
                  type="button"
                  onClick={() => setBookingType('table')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    bookingType === 'table'
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Users className="w-4 h-4 mb-1 text-amber-400" />
                  <p className="text-xs font-semibold">Table Book</p>
                  <p className="text-[10px] text-slate-400">Dine-in table</p>
                </button>

                <button
                  type="button"
                  onClick={() => setBookingType('takeaway')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    bookingType === 'takeaway'
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Sparkles className="w-4 h-4 mb-1 text-amber-400" />
                  <p className="text-xs font-semibold">Takeaway</p>
                  <p className="text-[10px] text-slate-400">Packed pickup</p>
                </button>
              </div>
            </div>

            {/* Swiggy/Zomato Account Header Section */}
            {currentUser && currentUser.isLoggedIn ? (
              <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-sm border border-amber-400">
                    {currentUser.name[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-white flex items-center gap-1.5">
                      Logged in as {currentUser.name}
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </p>
                    <p className="text-[11px] text-amber-400 font-mono">{currentUser.phone}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  Verified
                </span>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-slate-900 border border-amber-500/30 rounded-2xl p-3.5 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-black text-amber-300 uppercase">Account Verification</p>
                  <p className="text-[11px] text-slate-300">
                    To confirm order & receive live updates, log in with OTP
                  </p>
                </div>
                {onOpenAuth && (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3 py-1.5 rounded-xl transition-all shrink-0 flex items-center gap-1"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Login / OTP</span>
                  </button>
                )}
              </div>
            )}

            {/* Guest Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Your Full Name *
                </label>
                <div className="relative">
                  <input
                    id="booking-guest-name-input"
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-100 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-500"
                  />
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Mobile Phone *
                </label>
                <div className="relative">
                  <input
                    id="booking-guest-phone-input"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-100 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-500"
                  />
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Delivery Address field if Delivery mode */}
            {bookingType === 'delivery' && (
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1 uppercase tracking-wider">
                  Delivery Address & Landmark *
                </label>
                <div className="relative">
                  <input
                    id="booking-delivery-address-input"
                    type="text"
                    required
                    placeholder="House/Flat No, Apartment, Street, Landmark..."
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full bg-slate-800 border-2 border-amber-500/50 text-xs text-slate-100 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-400 font-medium"
                  />
                  <MapPin className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            )}

            {/* Date, Time, Guests */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Date</label>
                <div className="relative">
                  <input
                    id="booking-date-input"
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-100 rounded-xl pl-8 pr-2 py-2 focus:outline-none focus:border-amber-500"
                  />
                  <Calendar className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Time</label>
                <div className="relative">
                  <input
                    id="booking-time-input"
                    type="time"
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-100 rounded-xl pl-8 pr-2 py-2 focus:outline-none focus:border-amber-500"
                  />
                  <Clock className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Guests</label>
                <div className="relative">
                  <select
                    id="booking-guests-select"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-100 rounded-xl pl-8 pr-2 py-2 focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((n) => (
                      <option key={n} value={n} className="bg-slate-900">
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                  <Users className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Pre-Selected Food Items Summary */}
            {preSelectedItems.length > 0 && (
              <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-amber-300 uppercase tracking-wider border-b border-slate-700 pb-2">
                  <span>Ordered Food Menu Items</span>
                  <span>Total: ₹{totalFoodAmount}</span>
                </div>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {preSelectedItems.map(({ item, quantity }) => (
                    <div key={item.id} className="flex justify-between text-xs text-slate-300">
                      <span>
                        {quantity}x {item.name}
                      </span>
                      <span className="font-semibold text-amber-400">₹{item.price * quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Payment Method Banner */}
            <div className="bg-slate-950 border border-purple-500/40 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                    Payment Options (Online UPI & COD)
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  6309556331@ybl
                </span>
              </div>

              <p className="text-[11px] text-slate-300">
                Merchant: <strong>VIJAY BEJJARAPU</strong> • Options: PhonePe QR Code, Direct UPI ID, or <strong>Cash on Delivery (COD)</strong>.
              </p>
            </div>

            {/* Special Requests */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Special Delivery Notes (Optional)
              </label>
              <div className="relative">
                <input
                  id="booking-special-requests-input"
                  type="text"
                  placeholder="e.g. Call before arrival, Leave at gate..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-100 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-500"
                />
                <MessageSquare className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Real-time Notice */}
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Live Delivery Tracking & Executive Alert:</strong> You will see live location tracking of delivery partner Ramesh Kumar (+91 98765 12345) and get an urgent notification before he reaches your nearest point!
              </span>
            </div>

            {/* Submit Button */}
            <button
              id="submit-booking-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm py-3.5 px-4 rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Proceed to Payment Selection (₹{finalPayable})
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Online Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          totalAmount={finalPayable}
          hotelName={hotel.name}
          onPaymentComplete={(method) => {
            setSelectedPaymentMethod(method);
            executeOrderCreation(method);
          }}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </>
  );
};

