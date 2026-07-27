import React, { useEffect } from 'react';
import { AppNotification } from '../types';
import { bookingManager } from '../services/bookingManager';
import { Bell, CheckCheck, Trash2, Clock, CheckCircle2, ChefHat, Sparkles, AlertCircle, XCircle } from 'lucide-react';

interface NotificationCenterProps {
  notifications: AppNotification[];
  onClose: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  notifications,
  onClose,
}) => {
  useEffect(() => {
    // Click outside to close
    const handleOutsideClick = (e: MouseEvent) => {
      const el = document.getElementById('notification-dropdown-panel');
      const btn = document.getElementById('notification-bell-btn');
      if (el && !el.contains(e.target as Node) && btn && !btn.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [onClose]);

  const requestPermission = async () => {
    const res = await bookingManager.requestBrowserNotificationPermission();
    if (res === 'granted') {
      alert('Browser notifications enabled! You will get popups for real-time status changes even if tab is in background.');
    } else {
      alert('Notification permission status: ' + res);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'preparing':
        return <ChefHat className="w-4 h-4 text-amber-400" />;
      case 'ready':
        return <Sparkles className="w-4 h-4 text-sky-400" />;
      case 'completed':
        return <CheckCheck className="w-4 h-4 text-purple-400" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-rose-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const formatTime = (ts: number) => {
    const date = new Date(ts);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div
      id="notification-dropdown-panel"
      className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden text-slate-200 animate-in fade-in slide-in-from-top-2 duration-150"
    >
      {/* Header */}
      <div className="p-4 bg-slate-800/80 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-400" />
          <h3 className="font-bold text-sm text-slate-100">Booking Status Alerts</h3>
          <span className="text-[10px] bg-slate-700 text-amber-400 font-semibold px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>
        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <button
              id="mark-all-read-btn"
              onClick={() => bookingManager.markAllNotificationsAsRead()}
              className="text-xs text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1"
              title="Mark all read"
            >
              <CheckCheck className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            id="clear-all-notifs-btn"
            onClick={() => bookingManager.clearAllNotifications()}
            className="text-xs text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1"
            title="Clear notifications"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Browser Permission Banner */}
      <div className="px-4 py-2 bg-slate-800/40 border-b border-slate-800/60 flex items-center justify-between text-xs">
        <span className="text-slate-400 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Enable desktop popups?
        </span>
        <button
          id="enable-browser-notif-btn"
          onClick={requestPermission}
          className="text-amber-400 font-semibold hover:underline"
        >
          Enable
        </button>
      </div>

      {/* Notification List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/50">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-30 text-slate-400" />
            <p className="text-xs font-medium">No booking status updates yet.</p>
            <p className="text-[11px] text-slate-600 mt-1">Book a hotel table or food pre-order to test real-time updates.</p>
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => bookingManager.markNotificationAsRead(n.id)}
              className={`p-3.5 transition-colors cursor-pointer hover:bg-slate-800/50 flex gap-3 ${
                !n.read ? 'bg-slate-800/30' : 'bg-transparent'
              }`}
            >
              <div className="mt-0.5 shrink-0 p-1.5 rounded-lg bg-slate-800 border border-slate-700/80">
                {getStatusIcon(n.status)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-semibold text-xs text-amber-300 truncate">{n.hotelName}</span>
                  <span className="text-[10px] text-slate-500 shrink-0">{formatTime(n.timestamp)}</span>
                </div>
                <p className="font-medium text-xs text-slate-100 mb-0.5">{n.title}</p>
                <p className="text-xs text-slate-400 leading-snug">{n.message}</p>
              </div>
              {!n.read && (
                <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0 self-center"></span>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-slate-900 border-t border-slate-800 text-center text-[11px] text-slate-500">
        Updates automatically push in real-time with sound chimes
      </div>
    </div>
  );
};
