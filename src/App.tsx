import React, { useState, useEffect, useMemo } from 'react';
import { HOTELS_DATA } from './data/hotelsData';
import { Hotel, MenuItem, SelectedMenuItem, Booking } from './types';
import { bookingManager } from './services/bookingManager';
import { multiAuthManager, UserRole } from './services/multiAuthManager';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryFilter } from './components/CategoryFilter';
import { HotelCard } from './components/HotelCard';
import { HotelDetailModal } from './components/HotelDetailModal';
import { BookingModal } from './components/BookingModal';
import { ActiveBookingsTracker } from './components/ActiveBookingsTracker';
import { ToastNotifications } from './components/ToastNotifications';
import { FloatingCartBar } from './components/FloatingCartBar';
import { FoodItemShowcaseModal } from './components/FoodItemShowcaseModal';
import { InspirationCarousel } from './components/InspirationCarousel';
import { RiderDashboard } from './components/rider/RiderDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UserAuthModal } from './components/auth/UserAuthModal';
import { RiderAuthModal } from './components/auth/RiderAuthModal';
import { AdminAuthModal } from './components/auth/AdminAuthModal';
import { ProfileSettingsModal } from './components/profile/ProfileSettingsModal';
import { ZestPassGroupOrderWidget } from './components/zesto/ZestPassGroupOrderWidget';
import { ZestEngineModal } from './components/zesto/ZestEngineModal';
import { locationManager } from './services/locationManager';
import { FlavorProfile } from './types';
import { Utensils, SearchX, Sparkles, CheckCircle2, MapPin, Brain } from 'lucide-react';

export default function App() {
  const [activePortal, setActivePortal] = useState<UserRole>(multiAuthManager.getActivePortal());
  const [presentLoc, setPresentLoc] = useState(locationManager.getFormattedLocation());

  // Zest-Engine Flavor Profile & Macro Lock State
  const [userFlavorProfile, setUserFlavorProfile] = useState<FlavorProfile>({
    spicy: 75,
    umami: 90,
    sweet: 30,
    savory: 85,
    bitter: 15,
  });
  const [userMacroLock, setUserMacroLock] = useState('Keto-friendly (Low Sodium)');
  const [showZestEngine, setShowZestEngine] = useState(false);

  // Search & Filters for Customer View
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Hotels & Eats');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [minRating, setMinRating] = useState(0);

  // Auth & Settings Modals state
  const [showUserAuth, setShowUserAuth] = useState(false);
  const [showRiderAuth, setShowRiderAuth] = useState(false);
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);

  // Selected Hotel for Detail Modal
  const [activeHotelDetail, setActiveHotelDetail] = useState<Hotel | null>(null);

  // Selected Food Item for Advanced Showcase Modal
  const [showcaseItem, setShowcaseItem] = useState<{
    item: MenuItem;
    hotel: Hotel;
    categoryName?: string;
  } | null>(null);

  // Selected Hotel for Booking Modal
  const [bookingHotel, setBookingHotel] = useState<{
    hotel: Hotel;
    preSelectedItems: SelectedMenuItem[];
  } | null>(null);

  // Show Active Bookings Modal
  const [showActiveBookingsModal, setShowActiveBookingsModal] = useState(false);

  // Active bookings count state
  const [activeBookingsCount, setActiveBookingsCount] = useState(0);

  useEffect(() => {
    const updateBookings = () => {
      const active = bookingManager
        .getBookings()
        .filter((b) => b.status !== 'completed' && b.status !== 'cancelled');
      setActiveBookingsCount(active.length);
    };

    const updateAuth = () => {
      setActivePortal(multiAuthManager.getActivePortal());
    };

    const updateLocation = () => {
      setPresentLoc(locationManager.getFormattedLocation());
    };

    updateBookings();
    updateAuth();
    updateLocation();

    const unsubscribeBooking = bookingManager.subscribe(updateBookings);
    const unsubscribeAuth = multiAuthManager.subscribe(updateAuth);
    const unsubscribeLocation = locationManager.subscribe(updateLocation);

    return () => {
      unsubscribeBooking();
      unsubscribeAuth();
      unsubscribeLocation();
    };
  }, []);

  const handlePortalChange = (portal: UserRole) => {
    multiAuthManager.setActivePortal(portal);
    setActivePortal(portal);
  };

  // Filter Hotels Logic
  const filteredHotels = useMemo(() => {
    return HOTELS_DATA.filter((hotel) => {
      // Category filter
      if (selectedCategory !== 'All Hotels & Eats' && hotel.category !== selectedCategory) {
        return false;
      }

      // Dietary filter
      if (dietaryFilter === 'veg' && !hotel.isVeg) return false;
      if (dietaryFilter === 'non-veg' && !hotel.isNonVeg) return false;

      // Rating filter
      if (hotel.rating < minRating) return false;

      // Search query filter (matches hotel name, category, address, or any menu item name)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesHotel =
          hotel.name.toLowerCase().includes(q) ||
          hotel.category.toLowerCase().includes(q) ||
          hotel.address.toLowerCase().includes(q) ||
          hotel.tag.toLowerCase().includes(q);

        const matchesMenu = hotel.menuCategories.some((cat) =>
          cat.items.some((item) => item.name.toLowerCase().includes(q))
        );

        if (!matchesHotel && !matchesMenu) return false;
      }

      return true;
    });
  }, [selectedCategory, dietaryFilter, minRating, searchQuery]);

  // Quick Demo Booking helper
  const handleQuickDemoBooking = () => {
    const demoHotel = HOTELS_DATA[0]; // Diamond Hotel
    const sampleItem = demoHotel.menuCategories[0].items[0]; // Chicken Biryani
    bookingManager.createBooking({
      hotelId: demoHotel.id,
      hotelName: demoHotel.name,
      hotelImage: demoHotel.image,
      hotelPhone: demoHotel.phone,
      hotelAddress: demoHotel.address,
      guestName: 'Demo Customer',
      guestPhone: '9876543210',
      guestsCount: 2,
      bookingType: 'delivery',
      deliveryAddress: 'Main Road, Korutla',
      paymentMethod: 'cod',
      bookingDate: new Date().toISOString().split('T')[0],
      bookingTime: '20:00',
      specialRequests: 'Extra Spicy Biryani',
      selectedItems: [{ item: sampleItem, quantity: 2 }],
      totalAmount: sampleItem.price * 2,
    });
    setShowActiveBookingsModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Real-time Toast Alerts Popup */}
      <ToastNotifications />

      {/* Navigation Header */}
      <Navbar
        onOpenActiveBookings={() => setShowActiveBookingsModal(true)}
        activeBookingsCount={activeBookingsCount}
        onSearchChange={setSearchQuery}
        searchQuery={searchQuery}
        onOpenUserAuth={() => setShowUserAuth(true)}
        onOpenRiderAuth={() => setShowRiderAuth(true)}
        onOpenAdminAuth={() => setShowAdminAuth(true)}
        onOpenProfileSettings={() => setShowProfileSettings(true)}
        activePortal={activePortal}
        onPortalChange={handlePortalChange}
      />

      {/* Main Content Area based on Active Portal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* MODULE 1: CUSTOMER VIEW */}
        {activePortal === 'USER' && (
          <>
            {/* Hero Section */}
            <HeroBanner
              onQuickDemoBooking={handleQuickDemoBooking}
              totalHotelsCount={HOTELS_DATA.length}
            />

            {/* Inspiration & Top Brands Carousels */}
            <InspirationCarousel
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              onSelectBrand={(brandName) => setSearchQuery(brandName)}
            />

            {/* Filter Controls */}
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              dietaryFilter={dietaryFilter}
              onDietaryChange={setDietaryFilter}
              minRating={minRating}
              onRatingChange={setMinRating}
            />

            {/* Active Bookings Bar Banner if any active bookings */}
            {activeBookingsCount > 0 && (
              <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-slate-900 border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <div>
                    <p className="font-extrabold text-sm text-amber-300">
                      You have {activeBookingsCount} Active Delivery Order(s) in Progress!
                    </p>
                    <p className="text-xs text-slate-300">
                      Track live delivery rider location, status updates & nearest point ETA.
                    </p>
                  </div>
                </div>
                <button
                  id="view-active-tracker-banner-btn"
                  onClick={() => setShowActiveBookingsModal(true)}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl transition-all shadow-md shrink-0"
                >
                  Open Live Tracker
                </button>
              </div>
            )}

            {/* Zest-Pass Neighborhood Group Order Widget */}
            <div className="mb-6">
              <ZestPassGroupOrderWidget buildingName={`${presentLoc.split(',')[0]} Main Building`} />
            </div>

            {/* Zest-Engine AI Preference Calibration Ribbon */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-lime-950/50 border border-lime-500/30 rounded-2xl p-4 mb-6 flex flex-wrap items-center justify-between gap-3 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-lime-500/20 text-lime-400 border border-lime-500/40 flex items-center justify-center font-bold shrink-0">
                  <Brain className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-white uppercase tracking-wider">
                      Zest-Engine AI Matching Active
                    </span>
                    <span className="text-[10px] bg-lime-500 text-slate-950 font-extrabold px-2 py-0.5 rounded-full">
                      Macro-Lock: {userMacroLock}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Spicy: {userFlavorProfile.spicy}% • Umami: {userFlavorProfile.umami}% • Sweet: {userFlavorProfile.sweet}% • Savory: {userFlavorProfile.savory}%
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowZestEngine(true)}
                className="bg-lime-500 hover:bg-lime-400 text-slate-950 font-black text-xs px-4 py-2 rounded-xl transition-all shadow-md shrink-0 flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Calibrate Taste Profile
              </button>
            </div>

            {/* Present Location Info Ribbon */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3.5 mb-6 flex flex-wrap items-center justify-between gap-3 shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  <MapPin className="w-4 h-4 fill-rose-500/20" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-white">Present Location:</span>
                    <span className="text-xs font-extrabold text-amber-300">{presentLoc}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Hotels & food hubs serving and delivering live in this location.
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Express Delivery Active
              </span>
            </div>

            {/* Hotel Grid Title */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                <Utensils className="w-6 h-6 text-amber-400" />
                Featured Restaurants & Sweets
                <span className="text-xs font-semibold text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
                  {filteredHotels.length} places
                </span>
              </h2>
            </div>

            {/* Hotel Cards Grid */}
            {filteredHotels.length === 0 ? (
              <div className="p-12 text-center bg-slate-900/50 border border-slate-800 rounded-3xl space-y-3">
                <SearchX className="w-12 h-12 mx-auto text-slate-600" />
                <h3 className="text-lg font-bold text-slate-300">No hotels or dishes match your filter</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try adjusting your search query or category filters to find available places.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Hotels & Eats');
                    setDietaryFilter('all');
                    setMinRating(0);
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs px-4 py-2 rounded-xl border border-slate-700 transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredHotels.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    onSelect={(h) => setActiveHotelDetail(h)}
                    onBook={(h) => setBookingHotel({ hotel: h, preSelectedItems: [] })}
                    onFoodClick={(item, h) => setShowcaseItem({ item, hotel: h })}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* MODULE 2: RIDER DASHBOARD */}
        {activePortal === 'RIDER' && (
          <RiderDashboard
            onSwitchRiderModal={() => setShowRiderAuth(true)}
            onOpenProfileSettings={() => setShowProfileSettings(true)}
          />
        )}

        {/* MODULE 3: ADMIN DASHBOARD */}
        {activePortal === 'ADMIN' && (
          <AdminDashboard onOpenAdminAuth={() => setShowAdminAuth(true)} />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-16 bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-10 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Brand Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg">
                Z
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-xl text-white tracking-tight">ZESTO</span>
                  <span className="text-xs font-bold text-amber-400">™</span>
                </div>
                <p className="text-xs text-amber-300/80 font-medium">
                  Zest + Food + Speed
                </p>
              </div>
            </div>

            {/* Tagline Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-amber-300 font-semibold text-[11px]">
                Fresh Food, Fast Delivery
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-[11px]">
                Taste Delivered
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-[11px]">
                Your Food. Your Way.
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-[11px]">
                Cravings, Delivered.
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-[11px]">
                Eat Happy.
              </span>
            </div>
          </div>

          {/* Legal Distinction: Copyright vs Trademark */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-white text-xs">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-[11px]">
                  ©
                </span>
                <span>Copyright Protection (© 2026 Zesto Express)</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Copyright protects original creative works including software source code, website design, UI layout, audio chimes, and written content. All rights reserved.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-white text-xs">
                <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-black text-[11px]">
                  ™
                </span>
                <span>Trademark Rights (™ Zesto & Slogans)</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Trademark protects brand identity assets including the brand name "Zesto", "ZETO", logos, slogans, and commercial identifiers to identify source and prevent market confusion.
              </p>
            </div>
          </div>

          {/* Footer Bottom Note */}
          <div className="text-center text-slate-500 text-[11px] space-y-1">
            <p>© 2026 Zesto™ Express. All rights reserved. Built with speed, precision, and flavor.</p>
            <p>Customer App • Rider Fleet Logistics • Master Admin Control Panel</p>
          </div>

        </div>
      </footer>

      {/* Customer Detail Modal (Menu) */}
      {activeHotelDetail && (
        <HotelDetailModal
          hotel={activeHotelDetail}
          onClose={() => setActiveHotelDetail(null)}
          onProceedBooking={(hotel, items) => {
            setActiveHotelDetail(null);
            setBookingHotel({ hotel, preSelectedItems: items });
          }}
          onFoodClick={(item, categoryName) => {
            setShowcaseItem({
              item,
              hotel: activeHotelDetail,
              categoryName,
            });
          }}
        />
      )}

      {/* Food Item Showcase Modal */}
      {showcaseItem && (
        <FoodItemShowcaseModal
          item={showcaseItem.item}
          categoryName={showcaseItem.categoryName}
          hotel={showcaseItem.hotel}
          onClose={() => setShowcaseItem(null)}
          onProceedBooking={(hotel, preselected) => {
            setShowcaseItem(null);
            setActiveHotelDetail(null);
            setBookingHotel({ hotel, preSelectedItems: preselected });
          }}
        />
      )}

      {/* Booking Form Modal */}
      {bookingHotel && (
        <BookingModal
          hotel={bookingHotel.hotel}
          preSelectedItems={bookingHotel.preSelectedItems}
          onClose={() => setBookingHotel(null)}
          onBookingSuccess={() => {
            setBookingHotel(null);
            setShowActiveBookingsModal(true);
          }}
          onOpenAuth={() => setShowUserAuth(true)}
        />
      )}

      {/* User Customer Registration/Login Modal */}
      {showUserAuth && (
        <UserAuthModal onClose={() => setShowUserAuth(false)} />
      )}

      {/* Zest-Engine Modal */}
      {showZestEngine && (
        <ZestEngineModal
          onClose={() => setShowZestEngine(false)}
          currentProfile={userFlavorProfile}
          currentMacroLock={userMacroLock}
          onSave={(newProf, newMacro) => {
            setUserFlavorProfile(newProf);
            setUserMacroLock(newMacro);
          }}
        />
      )}

      {/* Profile Settings Modal (For Customers & Riders) */}
      {showProfileSettings && (
        <ProfileSettingsModal
          onClose={() => setShowProfileSettings(false)}
          initialRole={activePortal}
        />
      )}

      {/* Rider Registration/Login Modal */}
      {showRiderAuth && (
        <RiderAuthModal onClose={() => setShowRiderAuth(false)} />
      )}

      {/* Admin Security Login Modal */}
      {showAdminAuth && (
        <AdminAuthModal onClose={() => setShowAdminAuth(false)} />
      )}

      {/* Active Bookings Tracker Modal */}
      {showActiveBookingsModal && (
        <ActiveBookingsTracker
          isModal={true}
          onClose={() => setShowActiveBookingsModal(false)}
        />
      )}

      {/* Floating Bottom Cart Bar (Only in Customer mode) */}
      {activePortal === 'USER' && (
        <FloatingCartBar
          onOpenBookingModal={(hotel, items) => {
            setBookingHotel({ hotel, preSelectedItems: items });
          }}
        />
      )}

    </div>
  );
}
