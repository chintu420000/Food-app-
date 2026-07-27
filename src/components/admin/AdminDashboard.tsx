import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldAlert,
  Users,
  Bike,
  Utensils,
  ShoppingBag,
  TrendingUp,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Phone,
  MapPin,
  Banknote,
  QrCode,
  Edit,
  UserPlus,
  BarChart2,
  FileText,
  DollarSign,
  Plus
} from 'lucide-react';
import { multiAuthManager, CustomerUser, RiderUser } from '../../services/multiAuthManager';
import { bookingManager } from '../../services/bookingManager';
import { HOTELS_DATA } from '../../data/hotelsData';
import { Booking, BookingStatus, Hotel } from '../../types';

interface AdminDashboardProps {
  onOpenAdminAuth: () => void;
}

type AdminTab = 'overview' | 'orders' | 'riders' | 'users' | 'restaurants' | 'reports';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onOpenAdminAuth }) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(multiAuthManager.isAdminLoggedIn());
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  const [customers, setCustomers] = useState<CustomerUser[]>(multiAuthManager.getCustomers());
  const [riders, setRiders] = useState<RiderUser[]>(multiAuthManager.getRiders());
  const [bookings, setBookings] = useState<Booking[]>(bookingManager.getBookings());
  const [hotels, setHotels] = useState<Hotel[]>(HOTELS_DATA);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [orderPaymentFilter, setOrderPaymentFilter] = useState<string>('all');

  // Selected Rider to assign
  const [assignRiderModalOrder, setAssignRiderModalOrder] = useState<Booking | null>(null);

  useEffect(() => {
    const unsubAuth = multiAuthManager.subscribe(() => {
      setIsAdmin(multiAuthManager.isAdminLoggedIn());
      setCustomers(multiAuthManager.getCustomers());
      setRiders(multiAuthManager.getRiders());
    });
    const unsubBooking = bookingManager.subscribe(() => {
      setBookings(bookingManager.getBookings());
    });

    return () => {
      unsubAuth();
      unsubBooking();
    };
  }, []);

  if (!isAdmin) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center space-y-5">
        <div className="w-20 h-20 bg-rose-500/20 text-rose-400 rounded-3xl flex items-center justify-center mx-auto border border-rose-500/30 shadow-2xl">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-white">Admin Authentication Required</h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Normal users and riders cannot access the Master Control Panel. Please log in with system administrator credentials.
        </p>
        <button
          onClick={onOpenAdminAuth}
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm px-8 py-3.5 rounded-2xl shadow-xl transition-all"
        >
          Open Admin Login Panel
        </button>
      </div>
    );
  }

  // Financial Stats Calculation
  const totalRevenue = bookings.reduce((sum, b) => (b.status !== 'cancelled' ? sum + b.totalAmount : sum), 0);
  const codRevenue = bookings.reduce(
    (sum, b) => (b.status !== 'cancelled' && b.paymentMethod === 'cod' ? sum + b.totalAmount : sum),
    0
  );
  const upiRevenue = bookings.reduce(
    (sum, b) => (b.status !== 'cancelled' && b.paymentMethod !== 'cod' ? sum + b.totalAmount : sum),
    0
  );

  // Filtered Orders
  const filteredBookings = bookings.filter((b) => {
    if (orderStatusFilter !== 'all' && b.status !== orderStatusFilter) return false;
    if (orderPaymentFilter !== 'all') {
      if (orderPaymentFilter === 'cod' && b.paymentMethod !== 'cod') return false;
      if (orderPaymentFilter === 'upi' && b.paymentMethod === 'cod') return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = b.id.toLowerCase().includes(q);
      const matchHotel = b.hotelName.toLowerCase().includes(q);
      const matchGuest = b.guestName.toLowerCase().includes(q);
      const matchPhone = b.guestPhone.includes(q);
      if (!matchId && !matchHotel && !matchGuest && !matchPhone) return false;
    }
    return true;
  });

  const handleAssignRider = (orderId: string, rider: RiderUser) => {
    const bIndex = bookings.findIndex((item) => item.id === orderId);
    if (bIndex !== -1) {
      const order = bookings[bIndex];
      order.deliveryExecutive = {
        name: rider.name,
        phone: `+91 ${rider.phone}`,
        photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(rider.name)}`,
        rating: rider.rating,
        vehicleNumber: rider.vehicleNumber,
        vehicleModel: rider.vehicleModel,
        totalDeliveries: `${rider.totalDeliveries}+`,
        currentProgressPercent: 20,
        nearestPointReached: false,
        etaMinutes: 18,
        distanceKm: 2.8,
      };
      if (order.status === 'pending') {
        order.status = 'confirmed';
      }
      bookingManager.updateBookingStatus(orderId, order.status, `Rider ${rider.name} assigned to order.`);
      setAssignRiderModalOrder(null);
    }
  };

  const handleLogoutAdmin = () => {
    multiAuthManager.logoutAdmin();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Admin Top Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-black text-2xl shadow-inner">
            🛡️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full">
                Master Admin Panel
              </span>
              <span className="text-xs font-mono font-bold text-amber-300">
                admin@foodhub.com
              </span>
            </div>
            <h1 className="text-2xl font-black text-white mt-1">
              Food Delivery Application Control Center
            </h1>
          </div>
        </div>

        <button
          onClick={handleLogoutAdmin}
          className="bg-rose-600/30 hover:bg-rose-600 border border-rose-500/40 text-rose-200 hover:text-white font-extrabold text-xs px-4 py-2.5 rounded-2xl transition-all"
        >
          Exit Admin Dashboard
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {[
          { id: 'overview', label: '📊 Overview & Analytics', icon: TrendingUp },
          { id: 'orders', label: `📦 Orders (${bookings.length})`, icon: ShoppingBag },
          { id: 'riders', label: `🛵 Manage Riders (${riders.length})`, icon: Bike },
          { id: 'users', label: `👥 Users (${customers.length})`, icon: Users },
          { id: 'restaurants', label: `🏪 Restaurants (${hotels.length})`, icon: Utensils },
          { id: 'reports', label: '📑 Financial Reports', icon: FileText },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as AdminTab)}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Orders Placed</p>
              <p className="text-3xl font-black text-white">{bookings.length}</p>
              <p className="text-[11px] text-emerald-400 font-semibold">Live System Activity</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Sales Volume</p>
              <p className="text-3xl font-black text-amber-400">₹{totalRevenue}</p>
              <p className="text-[11px] text-slate-400">COD: ₹{codRevenue} • UPI QR: ₹{upiRevenue}</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Riders Fleet</p>
              <p className="text-3xl font-black text-purple-400">{riders.length}</p>
              <p className="text-[11px] text-emerald-400 font-semibold">Vijay, Sanjay, Ravi Teja Ready</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Restaurants</p>
              <p className="text-3xl font-black text-teal-400">{hotels.length}</p>
              <p className="text-[11px] text-slate-400">Haryana Jalebi, Delhi Wala, Bombay Brunch, etc.</p>
            </div>
          </div>

          {/* Quick Recent Orders Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                Recent Orders Stream
              </h3>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs font-bold text-amber-400 hover:underline"
              >
                View All Orders →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-black border-b border-slate-800">
                  <tr>
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Restaurant</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3">Assigned Rider</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {bookings.slice(0, 5).map((b) => (
                    <tr key={b.id} className="hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-amber-300">{b.id}</td>
                      <td className="p-3 font-extrabold text-white">{b.hotelName}</td>
                      <td className="p-3">{b.guestName} ({b.guestPhone})</td>
                      <td className="p-3 font-black text-white">₹{b.totalAmount}</td>
                      <td className="p-3">
                        {b.paymentMethod === 'cod' ? (
                          <span className="bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded text-[10px]">
                            COD (Cash)
                          </span>
                        ) : (
                          <span className="bg-purple-500/20 text-purple-300 font-bold px-2 py-0.5 rounded text-[10px]">
                            PhonePe QR
                          </span>
                        )}
                      </td>
                      <td className="p-3">
                        {b.deliveryExecutive ? (
                          <span className="font-bold text-purple-300">🛵 {b.deliveryExecutive.name}</span>
                        ) : (
                          <span className="text-slate-500 italic">Unassigned</span>
                        )}
                      </td>
                      <td className="p-3">
                        <span className="font-extrabold uppercase text-[10px] bg-slate-950 border border-slate-700 px-2 py-1 rounded-full text-amber-300">
                          {b.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          
          {/* Filters Bar */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Order ID, Customer Name, or Phone..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 px-3 py-2 rounded-xl focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="preparing">Preparing</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="completed">Completed</option>
              </select>

              <select
                value={orderPaymentFilter}
                onChange={(e) => setOrderPaymentFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 px-3 py-2 rounded-xl focus:outline-none"
              >
                <option value="all">All Payment Types</option>
                <option value="cod">Cash on Delivery (COD)</option>
                <option value="upi">PhonePe QR / UPI</option>
              </select>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-black border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">Order ID</th>
                    <th className="p-3.5">Restaurant</th>
                    <th className="p-3.5">Customer & Delivery Location</th>
                    <th className="p-3.5">Items & Amount</th>
                    <th className="p-3.5">Payment Method</th>
                    <th className="p-3.5">Assigned Delivery Rider</th>
                    <th className="p-3.5">Status & Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-500">
                        No orders match the selected filters.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-800/50">
                        <td className="p-3.5 font-mono font-bold text-amber-400">{b.id}</td>
                        <td className="p-3.5">
                          <p className="font-extrabold text-white">{b.hotelName}</p>
                          <p className="text-[10px] text-slate-400">{b.hotelAddress}</p>
                        </td>
                        <td className="p-3.5">
                          <p className="font-bold text-white">{b.guestName}</p>
                          <p className="text-purple-300 font-mono">📞 {b.guestPhone}</p>
                          <p className="text-[10px] text-slate-400 truncate max-w-[180px]">{b.deliveryAddress}</p>
                        </td>
                        <td className="p-3.5">
                          <p className="font-black text-amber-300 text-sm">₹{b.totalAmount}</p>
                          <p className="text-[10px] text-slate-400">{b.selectedItems.length} item(s)</p>
                        </td>
                        <td className="p-3.5">
                          {b.paymentMethod === 'cod' ? (
                            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold px-2.5 py-1 rounded-xl text-[10px] flex items-center gap-1 w-fit">
                              <Banknote className="w-3 h-3 text-emerald-400" /> COD
                            </span>
                          ) : (
                            <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold px-2.5 py-1 rounded-xl text-[10px] flex items-center gap-1 w-fit">
                              <QrCode className="w-3 h-3 text-purple-400" /> UPI QR
                            </span>
                          )}
                        </td>
                        <td className="p-3.5">
                          {b.deliveryExecutive ? (
                            <div className="space-y-1">
                              <p className="font-extrabold text-purple-300 flex items-center gap-1">
                                🛵 {b.deliveryExecutive.name}
                              </p>
                              <p className="text-[10px] text-slate-400">{b.deliveryExecutive.phone}</p>
                              <button
                                onClick={() => setAssignRiderModalOrder(b)}
                                className="text-[10px] text-amber-400 hover:underline font-bold"
                              >
                                Reassign Rider
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setAssignRiderModalOrder(b)}
                              className="bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-[10px] px-3 py-1.5 rounded-lg shadow transition-all flex items-center gap-1"
                            >
                              <Bike className="w-3 h-3" /> Assign Rider
                            </button>
                          )}
                        </td>
                        <td className="p-3.5 space-y-1">
                          <span className="inline-block font-black uppercase text-[10px] bg-slate-950 border border-slate-700 px-2.5 py-1 rounded-full text-amber-300">
                            {b.status.replace(/_/g, ' ')}
                          </span>
                          <select
                            value={b.status}
                            onChange={(e) => bookingManager.updateBookingStatus(b.id, e.target.value as BookingStatus)}
                            className="bg-slate-950 border border-slate-800 text-[10px] font-bold text-slate-300 px-2 py-1 rounded focus:outline-none block w-full mt-1"
                          >
                            <option value="pending">pending</option>
                            <option value="confirmed">confirmed</option>
                            <option value="preparing">preparing</option>
                            <option value="out_for_delivery">out_for_delivery</option>
                            <option value="completed">completed</option>
                            <option value="cancelled">cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: MANAGE RIDERS */}
      {activeTab === 'riders' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-3xl">
            <div>
              <h3 className="text-base font-black text-white">Registered Delivery Boys Fleet</h3>
              <p className="text-xs text-slate-400">Identity verification and active delivery status monitoring</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {riders.map((r) => (
              <div
                key={r.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3 relative overflow-hidden shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-purple-600/30 border border-purple-500/40 text-purple-300 flex items-center justify-center font-black text-xl">
                      🛵
                    </div>
                    <div>
                      <h4 className="font-extrabold text-white text-base">{r.name}</h4>
                      <p className="text-xs text-purple-300 font-mono">📞 {r.phone}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                      r.isOnline
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    {r.isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>

                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-1 text-xs">
                  <p className="text-slate-300">
                    Vehicle: <strong className="text-white">{r.vehicleNumber}</strong> ({r.vehicleModel})
                  </p>
                  <p className="text-slate-300">
                    Aadhaar No: <strong className="text-amber-300">{r.aadhaarNumber}</strong>
                  </p>
                  <p className="text-slate-300">
                    PAN No: <strong className="text-amber-300">{r.panNumber}</strong>
                  </p>
                  <div className="pt-1 flex items-center gap-1.5 text-[11px] text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Identity Verified ({r.idDocumentName || 'Aadhaar OK'})
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80">
                  <span className="text-slate-400">Total Deliveries: <strong className="text-white">{r.totalDeliveries}</strong></span>
                  <span className="text-amber-400 font-bold">⭐ {r.rating} / 5.0</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: MANAGE USERS */}
      {activeTab === 'users' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-400" />
            Registered Customers Database ({customers.length})
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-black border-b border-slate-800">
                <tr>
                  <th className="p-3">Customer Name</th>
                  <th className="p-3">Phone Number</th>
                  <th className="p-3">Email Address</th>
                  <th className="p-3">Delivery Address</th>
                  <th className="p-3">Registered On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-800/50">
                    <td className="p-3 font-extrabold text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                        {c.name.charAt(0)}
                      </div>
                      {c.name}
                    </td>
                    <td className="p-3 font-mono text-purple-300">📞 {c.phone}</td>
                    <td className="p-3 text-slate-400">{c.email}</td>
                    <td className="p-3 text-slate-300">{c.address || 'Korutla Main Town'}</td>
                    <td className="p-3 text-slate-500">{new Date(c.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: RESTAURANTS */}
      {activeTab === 'restaurants' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-3xl">
            <div>
              <h3 className="text-base font-black text-white">Active Partner Restaurants ({hotels.length})</h3>
              <p className="text-xs text-slate-400">Korutla Food Partner Network & Menu Management</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hotels.map((h) => (
              <div key={h.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex gap-4 shadow-xl">
                <img src={h.image} alt={h.name} className="w-24 h-24 rounded-2xl object-cover shrink-0" />
                <div className="space-y-1 text-xs">
                  <h4 className="font-extrabold text-white text-base">{h.name}</h4>
                  <p className="text-amber-400 font-bold">{h.category}</p>
                  <p className="text-slate-400">📍 {h.address}</p>
                  <p className="text-slate-400">📞 {h.phone}</p>
                  <p className="text-purple-300 font-bold">
                    Menu Categories: {h.menuCategories.length} ({h.menuCategories.reduce((sum, c) => sum + c.items.length, 0)} total items)
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: REPORTS & ANALYTICS */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              Comprehensive Financial & Delivery Metrics Report
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <p className="text-slate-400 font-bold">Cash on Delivery (COD) Revenue</p>
                <p className="text-2xl font-black text-emerald-400 mt-1">₹{codRevenue}</p>
                <p className="text-[10px] text-slate-500">Collected in cash by riders</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <p className="text-slate-400 font-bold">Online PhonePe QR / UPI Revenue</p>
                <p className="text-2xl font-black text-purple-400 mt-1">₹{upiRevenue}</p>
                <p className="text-[10px] text-slate-500">Instant merchant settlement</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                <p className="text-slate-400 font-bold">Total Platform Gross Revenue</p>
                <p className="text-2xl font-black text-amber-400 mt-1">₹{totalRevenue}</p>
                <p className="text-[10px] text-slate-500">All non-cancelled orders</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assign Rider Modal */}
      {assignRiderModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-purple-500/40 text-white rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-black text-base text-white">
                Assign Rider to Order <span className="text-amber-400">{assignRiderModalOrder.id}</span>
              </h3>
              <button
                onClick={() => setAssignRiderModalOrder(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Select a verified delivery partner to assign to deliver food from{' '}
              <strong>{assignRiderModalOrder.hotelName}</strong>:
            </p>

            <div className="space-y-2">
              {riders.map((r) => (
                <button
                  key={r.id}
                  onClick={() => handleAssignRider(assignRiderModalOrder.id, r)}
                  className="w-full p-3 bg-slate-950 hover:bg-purple-950/40 border border-slate-800 hover:border-purple-500/50 rounded-2xl text-left text-xs transition-all flex items-center justify-between"
                >
                  <div>
                    <p className="font-extrabold text-amber-300 text-sm">{r.name}</p>
                    <p className="text-slate-400">📞 {r.phone} • {r.vehicleNumber}</p>
                  </div>
                  <span className="text-[10px] bg-purple-600 text-white font-black px-2.5 py-1 rounded-xl">
                    Assign
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
