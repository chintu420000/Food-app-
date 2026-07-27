import { Booking, BookingStatus, AppNotification, OrderRating } from '../types';
import { playNotificationSound } from './soundService';

const BOOKINGS_KEY = 'hotel_app_bookings_v1';
const NOTIFICATIONS_KEY = 'hotel_app_notifications_v1';
const SOUND_SETTING_KEY = 'hotel_app_sound_enabled_v1';

export class BookingManager {
  private bookings: Booking[] = [];
  private notifications: AppNotification[] = [];
  private listeners: (() => void)[] = [];
  private soundEnabled: boolean = true;
  private autoAdvanceTimer: number | null = null;

  constructor() {
    this.loadFromStorage();
    if (typeof window !== 'undefined') {
      const savedSound = localStorage.getItem(SOUND_SETTING_KEY);
      this.soundEnabled = savedSound !== null ? JSON.parse(savedSound) : true;
    }
    this.startAutoAdvanceLoop();
  }

  private loadFromStorage() {
    if (typeof window === 'undefined') return;
    try {
      const bData = localStorage.getItem(BOOKINGS_KEY);
      if (bData) {
        this.bookings = JSON.parse(bData);
      }
      const nData = localStorage.getItem(NOTIFICATIONS_KEY);
      if (nData) {
        this.notifications = JSON.parse(nData);
      }
    } catch (err) {
      console.error('Failed loading from localStorage', err);
    }
  }

  private saveToStorage() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(this.bookings));
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(this.notifications));
    } catch (err) {
      console.error('Failed saving to localStorage', err);
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(l => l());
  }

  public getBookings(): Booking[] {
    return [...this.bookings].sort((a, b) => b.createdAt - a.createdAt);
  }

  public getNotifications(): AppNotification[] {
    return [...this.notifications].sort((a, b) => b.timestamp - a.timestamp);
  }

  public isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem(SOUND_SETTING_KEY, JSON.stringify(enabled));
    }
    this.notifyListeners();
  }

  public createBooking(bookingData: Omit<Booking, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Booking {
    const isDelivery = bookingData.bookingType === 'delivery';

    const defaultExecutive = isDelivery
      ? {
          name: 'Ramesh Kumar',
          phone: '+91 98765 12345',
          photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          rating: 4.9,
          vehicleNumber: 'TS 09 EX 4218',
          vehicleModel: 'Hero Splendor Plus',
          totalDeliveries: '1,480+',
          currentProgressPercent: 10,
          nearestPointReached: false,
          etaMinutes: 20,
          distanceKm: 3.5,
        }
      : undefined;

    const newBooking: Booking = {
      ...bookingData,
      id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
      status: 'pending',
      paymentUpiId: bookingData.paymentUpiId || '6309556331@ybl',
      paymentStatus: 'verified',
      deliveryExecutive: defaultExecutive,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      autoAdvance: true,
    };

    this.bookings.unshift(newBooking);

    // Add initial notification
    this.addNotification({
      bookingId: newBooking.id,
      hotelName: newBooking.hotelName,
      title: isDelivery ? '🛵 Delivery Order Placed!' : 'Booking Request Received',
      message: isDelivery
        ? `Your delivery order at ${newBooking.hotelName} (₹${newBooking.totalAmount}) has been submitted with UPI payment to 6309556331@ybl. Restaurant is reviewing.`
        : `Your ${newBooking.bookingType === 'table' ? 'table reservation' : 'order'} at ${newBooking.hotelName} has been submitted. Waiting for hotel confirmation.`,
      status: 'pending',
    });

    this.saveToStorage();
    this.notifyListeners();
    return newBooking;
  }

  public updateBookingStatus(bookingId: string, newStatus: BookingStatus, customMessage?: string) {
    const bookingIndex = this.bookings.findIndex((b) => b.id === bookingId);
    if (bookingIndex === -1) return;

    const booking = this.bookings[bookingIndex];
    if (booking.status === newStatus || booking.status === 'cancelled' || booking.status === 'completed') return;

    booking.status = newStatus;
    booking.updatedAt = Date.now();

    if (newStatus === 'confirmed' && !booking.tableNumber && booking.bookingType !== 'delivery') {
      booking.tableNumber = 'Table #' + (Math.floor(Math.random() * 18) + 1);
      booking.estimatedTime = '15 - 20 mins';
    } else if (newStatus === 'preparing') {
      booking.estimatedTime = '10 mins';
      if (booking.deliveryExecutive) {
        booking.deliveryExecutive.currentProgressPercent = 25;
        booking.deliveryExecutive.etaMinutes = 15;
      }
    } else if (newStatus === 'ready') {
      booking.estimatedTime = 'Ready for Pickup';
      if (booking.deliveryExecutive) {
        booking.deliveryExecutive.currentProgressPercent = 45;
        booking.deliveryExecutive.etaMinutes = 10;
      }
    } else if (newStatus === 'out_for_delivery') {
      booking.estimatedTime = 'On the Way (6 mins)';
      if (booking.deliveryExecutive) {
        booking.deliveryExecutive.currentProgressPercent = 65;
        booking.deliveryExecutive.etaMinutes = 6;
        booking.deliveryExecutive.distanceKm = 1.2;
      }
    } else if (newStatus === 'approaching') {
      booking.estimatedTime = '2 mins away';
      if (booking.deliveryExecutive) {
        booking.deliveryExecutive.currentProgressPercent = 90;
        booking.deliveryExecutive.nearestPointReached = true;
        booking.deliveryExecutive.etaMinutes = 2;
        booking.deliveryExecutive.distanceKm = 0.3;
      }
    } else if (newStatus === 'completed') {
      booking.estimatedTime = 'Delivered';
      if (booking.deliveryExecutive) {
        booking.deliveryExecutive.currentProgressPercent = 100;
        booking.deliveryExecutive.etaMinutes = 0;
        booking.deliveryExecutive.distanceKm = 0;
      }
    }

    // Build user notification text
    let title = '';
    let message = customMessage || '';

    switch (newStatus) {
      case 'confirmed':
        title = '🎉 Order Confirmed!';
        message = message || `Great news! ${booking.hotelName} confirmed your ${booking.bookingType === 'delivery' ? 'delivery order' : 'booking'}.`;
        break;
      case 'preparing':
        title = '👩‍🍳 Kitchen Preparing Food';
        message = message || `${booking.hotelName} is preparing fresh food for your order.`;
        break;
      case 'ready':
        title = '📦 Order Picked Up!';
        message = message || `Delivery Executive ${booking.deliveryExecutive?.name || 'Ramesh'} has picked up your food from ${booking.hotelName}.`;
        break;
      case 'out_for_delivery':
        title = '🛵 Out for Delivery!';
        message = message || `Your food is on the way! Track live location of ${booking.deliveryExecutive?.name || 'Delivery Boy'} (${booking.deliveryExecutive?.phone || ''}).`;
        break;
      case 'approaching':
        title = '🚨 Delivery Partner Approaching Nearest Point!';
        message =
          message ||
          `Alert: Your delivery partner ${booking.deliveryExecutive?.name || 'Ramesh'} (+91 6309556331) is 2 minutes away at your nearest landmark. Please keep your phone handy!`;
        break;
      case 'completed':
        title = '✨ Order Delivered!';
        message = message || `Thank you for ordering from ${booking.hotelName}. Enjoy your meal!`;
        break;
      case 'cancelled':
        title = '❌ Order Cancelled';
        message = message || `Your order at ${booking.hotelName} has been cancelled.`;
        break;
    }

    this.addNotification({
      bookingId: booking.id,
      hotelName: booking.hotelName,
      title,
      message,
      status: newStatus,
    });

    this.saveToStorage();
    this.notifyListeners();
  }

  private addNotification(payload: { bookingId: string; hotelName: string; title: string; message: string; status: BookingStatus }) {
    const notification: AppNotification = {
      id: 'NT-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      bookingId: payload.bookingId,
      hotelName: payload.hotelName,
      title: payload.title,
      message: payload.message,
      status: payload.status,
      timestamp: Date.now(),
      read: false
    };

    this.notifications.unshift(notification);

    // Play Sound
    if (this.soundEnabled) {
      playNotificationSound();
    }

    // Trigger Browser Notification if permission granted
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(`${payload.hotelName}: ${payload.title}`, {
          body: payload.message,
          icon: '/favicon.ico'
        });
      } catch (err) {
        console.warn('Native notification failed', err);
      }
    }
  }

  public markNotificationAsRead(id: string) {
    const n = this.notifications.find(item => item.id === id);
    if (n) {
      n.read = true;
      this.saveToStorage();
      this.notifyListeners();
    }
  }

  public markAllNotificationsAsRead() {
    this.notifications.forEach(n => (n.read = true));
    this.saveToStorage();
    this.notifyListeners();
  }

  public clearAllNotifications() {
    this.notifications = [];
    this.saveToStorage();
    this.notifyListeners();
  }

  public toggleAutoAdvance(bookingId: string) {
    const b = this.bookings.find(item => item.id === bookingId);
    if (b) {
      b.autoAdvance = !b.autoAdvance;
      this.saveToStorage();
      this.notifyListeners();
    }
  }

  private startAutoAdvanceLoop() {
    if (typeof window === 'undefined') return;

    if (this.autoAdvanceTimer) {
      window.clearInterval(this.autoAdvanceTimer);
    }

    this.autoAdvanceTimer = window.setInterval(() => {
      const now = Date.now();
      let changed = false;

      this.bookings.forEach(booking => {
        if (!booking.autoAdvance || booking.status === 'completed' || booking.status === 'cancelled') return;

        const elapsed = (now - booking.updatedAt) / 1000;
        const isDelivery = booking.bookingType === 'delivery';

        if (booking.status === 'pending' && elapsed >= 5) {
          this.updateBookingStatus(booking.id, 'confirmed');
          changed = true;
        } else if (booking.status === 'confirmed' && elapsed >= 8) {
          this.updateBookingStatus(booking.id, 'preparing');
          changed = true;
        } else if (booking.status === 'preparing' && elapsed >= 10) {
          if (isDelivery) {
            this.updateBookingStatus(booking.id, 'ready');
          } else {
            this.updateBookingStatus(booking.id, 'ready');
          }
          changed = true;
        } else if (booking.status === 'ready' && elapsed >= 8) {
          if (isDelivery) {
            this.updateBookingStatus(booking.id, 'out_for_delivery');
          } else {
            this.updateBookingStatus(booking.id, 'completed');
          }
          changed = true;
        } else if (booking.status === 'out_for_delivery' && elapsed >= 12) {
          this.updateBookingStatus(booking.id, 'approaching');
          changed = true;
        } else if (booking.status === 'approaching' && elapsed >= 15) {
          this.updateBookingStatus(booking.id, 'completed');
          changed = true;
        }

        // Incrementally update live progress for map animation
        if (booking.deliveryExecutive && (booking.status === 'out_for_delivery' || booking.status === 'approaching')) {
          if (booking.status === 'out_for_delivery') {
            const stepProgress = Math.min(85, 45 + Math.floor(elapsed * 3));
            if (booking.deliveryExecutive.currentProgressPercent !== stepProgress) {
              booking.deliveryExecutive.currentProgressPercent = stepProgress;
              booking.deliveryExecutive.distanceKm = Math.max(0.4, Number((1.5 - (elapsed * 0.1)).toFixed(1)));
              changed = true;
            }
          } else if (booking.status === 'approaching') {
            const stepProgress = Math.min(98, 85 + Math.floor(elapsed * 1.5));
            if (booking.deliveryExecutive.currentProgressPercent !== stepProgress) {
              booking.deliveryExecutive.currentProgressPercent = stepProgress;
              booking.deliveryExecutive.distanceKm = Math.max(0.1, Number((0.4 - (elapsed * 0.02)).toFixed(1)));
              changed = true;
            }
          }
        }
      });

      if (changed) {
        this.notifyListeners();
      }
    }, 2000);
  }

  public rateBooking(bookingId: string, rating: Omit<OrderRating, 'createdAt'>): Booking | null {
    const booking = this.bookings.find((b) => b.id === bookingId);
    if (!booking) return null;

    const fullRating: OrderRating = {
      ...rating,
      createdAt: Date.now(),
    };

    booking.rating = fullRating;
    booking.updatedAt = Date.now();

    this.saveToStorage();
    this.notifyListeners();
    return booking;
  }

  public requestBrowserNotificationPermission(): Promise<NotificationPermission> {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.requestPermission();
    }
    return Promise.resolve('denied');
  }
}

export const bookingManager = new BookingManager();
