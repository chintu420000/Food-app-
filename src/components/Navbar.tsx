import React, { useState, useEffect } from 'react';
import { Utensils, Bell, Volume2, VolumeX, Calendar, User, LogOut, ShieldCheck, Bike, ShieldAlert, ShoppingBag, Settings } from 'lucide-react';
import { bookingManager } from '../services/bookingManager';
import { multiAuthManager, UserRole } from '../services/multiAuthManager';
import { AppNotification } from '../types';
import { NotificationCenter } from './NotificationCenter';
import { LocationSearchBar } from './LocationSearchBar';

interface NavbarProps {
  onOpenActiveBookings: () => void;
  activeBookingsCount: number;
  onSearchChange: (q: string) => void;
  searchQuery: string;
  onOpenUserAuth: () => void;
  onOpenRiderAuth: () => void;
  onOpenAdminAuth: () => void;
  onOpenProfileSettings: () => void;
  activePortal: UserRole;
  onPortalChange: (portal: UserRole) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenActiveBookings,
  activeBookingsCount,
  onSearchChange,
  searchQuery,
  onOpenUserAuth,
  onOpenRiderAuth,
  onOpenAdminAuth,
  onOpenProfileSettings,
  activePortal,
  onPortalChange,
}) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    const update = () => {
      setNotifications(bookingManager.getNotifications());
      setSoundEnabled(bookingManager.isSoundEnabled());
    };

    update();
    const unsubscribeBooking = bookingManager.subscribe(update);
    return () => unsubscribeBooking();
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const currentCust = multiAuthManager.getCurrentCustomer();
  const currentRider = multiAuthManager.getCurrentRider();
  const isAdmin = multiAuthManager.isAdminLoggedIn();

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
      
      {/* Top Portal Selector Bar */}
      <div className="bg-slate-950 border-b border-slate-800/80 px-4 py-1.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 hidden sm:inline">
            App Modules:
          </span>

          {/* Module 1: Customer */}
          <button
            onClick={() => onPortalChange('USER')}
            className={`px-3 py-1 rounded-lg font-black text-[11px] transition-all flex items-center gap-1.5 ${
              activePortal === 'USER'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Customer Portal</span>
          </button>

          {/* Module 2: Rider */}
          <button
            onClick={() => onPortalChange('RIDER')}
            className={`px-3 py-1 rounded-lg font-black text-[11px] transition-all flex items-center gap-1.5 ${
              activePortal === 'RIDER'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Bike className="w-3.5 h-3.5 text-yellow-300" />
            <span>Rider Portal</span>
          </button>

          {/* Module 3: Admin */}
          <button
            onClick={() => onPortalChange('ADMIN')}
            className={`px-3 py-1 rounded-lg font-black text-[11px] transition-all flex items-center gap-1.5 ${
              activePortal === 'ADMIN'
                ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-300" />
            <span>Admin Control Panel</span>
          </button>
        </div>

        {/* Auth status indicator on right of top bar */}
        <div className="hidden md:flex items-center gap-3 text-[11px] text-slate-400">
          {activePortal === 'USER' && (
            <button onClick={onOpenUserAuth} className="hover:text-amber-400 font-bold flex items-center gap-1">
              👤 Customer: <span className="text-amber-300">{currentCust?.name || 'Guest'}</span> (Login/Register)
            </button>
          )}

          {activePortal === 'RIDER' && (
            <button onClick={onOpenRiderAuth} className="hover:text-purple-300 font-bold flex items-center gap-1">
              🛵 Rider: <span className="text-purple-300">{currentRider?.name || 'Sign In Rider'}</span> (Aadhaar KYC)
            </button>
          )}

          {activePortal === 'ADMIN' && (
            <button onClick={onOpenAdminAuth} className="hover:text-amber-300 font-bold flex items-center gap-1">
              🛡️ Admin: <span className="text-amber-300">{isAdmin ? 'Authenticated' : 'Sign In Required'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Navbar Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 flex items-center justify-center shadow-md shadow-orange-500/20 text-slate-950 font-black text-xl tracking-tighter">
              Z
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                  ZESTO
                </span>
                <span className="text-xs font-bold text-amber-400 select-none">™</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Fresh & Fast
                </span>
              </div>
              <p className="text-[11px] text-amber-300/80 font-medium hidden sm:block">
                Fresh Food, Fast Delivery • Taste Delivered
              </p>
            </div>
          </div>

          {/* Location & Search Bar (Customer mode - Desktop) */}
          {activePortal === 'USER' && (
            <div className="flex-1 max-w-xl hidden md:block">
              <LocationSearchBar
                searchQuery={searchQuery}
                onSearchChange={onSearchChange}
              />
            </div>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Sound Toggle */}
            <button
              id="sound-toggle-btn"
              onClick={() => bookingManager.setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Disable Notification Audio Chimes" : "Enable Notification Audio Chimes"}
              className={`p-2 rounded-xl border transition-all ${
                soundEnabled
                  ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                  : 'bg-slate-800/50 border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>

            {/* Profile Settings Button */}
            <button
              id="profile-settings-btn"
              onClick={onOpenProfileSettings}
              title="Profile Settings & Saved Addresses"
              className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-amber-400 hover:bg-slate-700 transition-all flex items-center gap-1.5"
            >
              <Settings className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-extrabold hidden lg:inline">Profile</span>
            </button>

            {/* Active Bookings / Orders Tracker Button */}
            <button
              id="active-bookings-btn"
              onClick={onOpenActiveBookings}
              className="flex items-center gap-2 bg-gradient-to-r from-slate-800 to-slate-800/90 hover:from-slate-700 hover:to-slate-800 text-slate-200 border border-slate-700 px-3 py-2 rounded-xl transition-all shadow-sm relative group"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold hidden sm:inline">Track Orders</span>
              {activeBookingsCount > 0 && (
                <span className="bg-amber-500 text-slate-950 font-bold text-xs px-2 py-0.5 rounded-full animate-pulse">
                  {activeBookingsCount}
                </span>
              )}
            </button>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                id="notification-bell-btn"
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 rounded-xl border transition-all relative ${
                  unreadCount > 0
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white font-extrabold text-[10px] flex items-center justify-center border-2 border-slate-900 shadow-md">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <NotificationCenter
                  notifications={notifications}
                  onClose={() => setShowNotifications(false)}
                />
              )}
            </div>

            {/* Role Login trigger */}
            {activePortal === 'USER' && (
              <button
                onClick={onOpenUserAuth}
                className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs px-3.5 py-2 rounded-xl shadow-md transition-all"
              >
                <User className="w-4 h-4 fill-slate-950 stroke-none" />
                <span>{currentCust ? currentCust.name.split(' ')[0] : 'User Login'}</span>
              </button>
            )}

            {activePortal === 'RIDER' && (
              <button
                onClick={onOpenRiderAuth}
                className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs px-3.5 py-2 rounded-xl shadow-md transition-all"
              >
                <Bike className="w-4 h-4" />
                <span>{currentRider ? currentRider.name.split(' ')[0] : 'Rider Login'}</span>
              </button>
            )}

            {activePortal === 'ADMIN' && (
              <button
                onClick={onOpenAdminAuth}
                className="flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-amber-600 text-white font-black text-xs px-3.5 py-2 rounded-xl shadow-md transition-all"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>{isAdmin ? 'Admin OK' : 'Admin Login'}</span>
              </button>
            )}

          </div>
        </div>

        {/* Mobile Location & Search Bar */}
        {activePortal === 'USER' && (
          <div className="pb-3 md:hidden">
            <LocationSearchBar
              searchQuery={searchQuery}
              onSearchChange={onSearchChange}
              isMobileLayout={true}
            />
          </div>
        )}

      </div>
    </header>
  );
};
