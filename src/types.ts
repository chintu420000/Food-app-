export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'out_for_delivery'
  | 'approaching'
  | 'completed'
  | 'cancelled';

export type BookingType = 'delivery' | 'table' | 'takeaway' | 'preorder';

export type PaymentMethod = 'upi_qr' | 'upi_id' | 'cod';

export interface DeliveryExecutive {
  name: string;
  phone: string;
  photo: string;
  rating: number;
  vehicleNumber: string;
  vehicleModel: string;
  totalDeliveries: string;
  currentProgressPercent: number; // 0 - 100
  nearestPointReached: boolean;
  etaMinutes: number;
  distanceKm: number;
}

export interface FlavorProfile {
  spicy: number;   // 0-100
  umami: number;   // 0-100
  sweet: number;   // 0-100
  savory: number;  // 0-100
  bitter: number;  // 0-100
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  type: 'veg' | 'non-veg' | 'egg';
  portionInfo?: string;
  description?: string;
  isPopular?: boolean;
  image?: string;
  matchScore?: number;            // e.g. 94%
  macroLock?: string;             // e.g. "Keto-friendly (Low Sodium)"
  flavorProfile?: FlavorProfile;  // Spicy, Umami, Sweet, Savory, Bitter
  hasLiveKitchenCam?: boolean;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export interface Hotel {
  id: string;
  name: string;
  category: string;
  rating: number;
  totalReviews: number;
  address: string;
  phone: string;
  timings: string;
  priceRange: '₹' | '₹₹' | '₹₹₹';
  isVeg: boolean;
  isNonVeg: boolean;
  tag: string;
  image: string;
  coverImage: string;
  description: string;
  features: string[];
  menuCategories: MenuCategory[];
  offerText?: string;
  deliveryTime?: string;
  locationArea?: string;
  isAd?: boolean;
}

export interface SelectedMenuItem {
  item: MenuItem;
  quantity: number;
}

export interface CartItem {
  item: MenuItem;
  hotelId: string;
  hotelName: string;
  hotelImage: string;
  quantity: number;
}

export interface OrderRating {
  rating: number; // 1 to 5 stars
  foodRating?: number; // 1 to 5 stars
  deliveryRating?: number; // 1 to 5 stars
  feedback: string;
  tags?: string[];
  createdAt: number;
}

export interface Booking {
  id: string;
  hotelId: string;
  hotelName: string;
  hotelImage: string;
  hotelPhone: string;
  hotelAddress: string;
  guestName: string;
  guestPhone: string;
  guestsCount: number;
  bookingType: BookingType;
  deliveryAddress?: string;
  paymentMethod?: PaymentMethod;
  paymentUpiId?: string;
  paymentStatus?: 'pending' | 'paid' | 'verified';
  deliveryExecutive?: DeliveryExecutive;
  bookingDate: string;
  bookingTime: string;
  specialRequests?: string;
  selectedItems: SelectedMenuItem[];
  totalAmount: number;
  status: BookingStatus;
  tableNumber?: string;
  estimatedTime?: string;
  createdAt: number;
  updatedAt: number;
  autoAdvance?: boolean;
  rating?: OrderRating;
}

export interface AppNotification {
  id: string;
  bookingId: string;
  hotelName: string;
  title: string;
  message: string;
  status: BookingStatus;
  timestamp: number;
  read: boolean;
}
