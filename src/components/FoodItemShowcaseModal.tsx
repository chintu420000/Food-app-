import React, { useState } from 'react';
import { MenuItem, Hotel, SelectedMenuItem } from '../types';
import {
  X,
  Star,
  Heart,
  Share2,
  Play,
  ShoppingBag,
  Zap,
  Check,
  ChevronRight,
  Flame,
  Clock,
  Sparkles,
  ShieldCheck,
  UtensilsCrossed,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  Video,
} from 'lucide-react';
import { getMenuItemGallery, getMenuItemImage } from '../utils/foodImages';
import { cartManager } from '../services/cartManager';
import { FlavorProfileGraph } from './zesto/FlavorProfileGraph';
import { LiveKitchenCamModal } from './zesto/LiveKitchenCamModal';

interface FoodItemShowcaseModalProps {
  item: MenuItem;
  categoryName?: string;
  hotel: Hotel;
  onClose: () => void;
  onProceedBooking: (hotel: Hotel, preSelectedItems: SelectedMenuItem[]) => void;
}

export const FoodItemShowcaseModal: React.FC<FoodItemShowcaseModalProps> = ({
  item,
  categoryName = 'Specialties',
  hotel,
  onClose,
  onProceedBooking,
}) => {
  // Gallery images list
  const galleryImages = getMenuItemGallery(item.name, categoryName, item.image);

  // States
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedPortion, setSelectedPortion] = useState('Half Plate (1-2 P)');
  const [selectedSpice, setSelectedSpice] = useState('Medium Spiced');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showLiveKitchenCam, setShowLiveKitchenCam] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Flavor Profile fallback from mockup
  const defaultFlavor = item.flavorProfile || {
    spicy: 75,
    umami: 90,
    sweet: 30,
    savory: 85,
    bitter: 15,
  };

  // Pricing calculations
  const originalPrice = Math.round(item.price * 1.35);
  const discountPercent = Math.round(((originalPrice - item.price) / originalPrice) * 100);

  // Addons catalog
  const addonsCatalog = [
    { id: 'cheese', name: 'Extra Butter & Cheese', price: 40 },
    { id: 'gravy', name: 'Special Chef Gravy', price: 50 },
    { id: 'raita', name: 'Cooling Mint Raita', price: 30 },
  ];

  const addonsTotal = selectedAddons.reduce((sum, addonId) => {
    const found = addonsCatalog.find((a) => a.id === addonId);
    return sum + (found ? found.price : 0);
  }, 0);

  const finalUnitPrice = item.price + addonsTotal;

  // Cart quantity check
  const currentCartQty = cartManager.getItemQuantity(item.id);

  const handleToggleAddon = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  const handleAddToCart = () => {
    cartManager.addItem(item, hotel, 1);
  };

  const handleBuyNow = () => {
    // If not in cart, add first
    if (currentCartQty === 0) {
      cartManager.addItem(item, hotel, 1);
    }
    const preselected: SelectedMenuItem[] = [
      {
        item: { ...item, price: finalUnitPrice },
        quantity: currentCartQty > 0 ? currentCartQty : 1,
      },
    ];
    onClose();
    onProceedBooking(hotel, preselected);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: item.name,
          text: `Check out ${item.name} at ${hotel.name}!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl relative text-slate-100">
        
        {/* Modal Top Floating Header Bar */}
        <div className="flex items-center justify-between p-4 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md shrink-0">
          {/* Breadcrumb Path */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 overflow-x-auto scrollbar-none font-medium">
            <span className="hover:text-amber-400 transition-colors cursor-pointer">Home</span>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            <span className="hover:text-amber-400 transition-colors cursor-pointer truncate max-w-[100px]">{hotel.category}</span>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            <span className="text-slate-200 font-bold truncate max-w-[120px]">{hotel.name}</span>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            <span className="text-amber-400 font-black truncate">{item.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2 rounded-full transition-all border border-slate-700 relative"
              title="Share item"
            >
              <Share2 className="w-4 h-4" />
              {copiedShare && (
                <span className="absolute -bottom-8 right-0 bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded shadow">
                  Copied!
                </span>
              )}
            </button>

            <button
              id="close-food-showcase-modal-btn"
              onClick={onClose}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white p-2 rounded-full transition-all border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          
          {/* LEFT COLUMN: Gallery & Video Teaser (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Main Image Showcase Stage */}
            <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 aspect-square sm:aspect-[4/3] group shadow-xl">
              <img
                src={galleryImages[activeImageIndex]}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Top Floating Badges */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-slate-950/80 backdrop-blur-md text-amber-400 font-black text-xs px-3 py-1 rounded-full border border-amber-500/40 shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {item.isPopular ? 'Bestseller' : 'Chef Special'}
                </span>

                <span
                  className={`text-xs font-black px-2.5 py-1 rounded-full border backdrop-blur-md ${
                    item.type === 'veg'
                      ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50'
                      : item.type === 'non-veg'
                      ? 'bg-rose-950/80 text-rose-400 border-rose-500/50'
                      : 'bg-amber-950/80 text-amber-400 border-amber-500/50'
                  }`}
                >
                  {item.type.toUpperCase()}
                </span>
              </div>

              {/* Wishlist Heart Button */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border transition-all ${
                  isWishlisted
                    ? 'bg-rose-500 text-white border-rose-400 shadow-lg scale-110'
                    : 'bg-slate-950/70 text-slate-300 border-slate-700 hover:text-rose-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>

              {/* Bottom Image Caption Badge */}
              <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-xl p-2.5 flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold text-slate-200">
                  Angle {activeImageIndex + 1} of {galleryImages.length}
                </span>
                <span className="text-[11px] text-amber-400 font-bold">
                  Authentic Recipe • Freshly Cooked
                </span>
              </div>
            </div>

            {/* Gallery Thumbnail Selector Row (Horizontal Scroll) */}
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Dish Angles & Preparation Gallery
              </p>
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-amber-500 ring-4 ring-amber-500/20 scale-105 shadow-lg'
                        : 'border-slate-800 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" />
                    {activeImageIndex === idx && (
                      <div className="absolute inset-0 bg-amber-500/10 flex items-center justify-center">
                        <Check className="w-4 h-4 text-amber-400 bg-slate-950/80 rounded-full p-0.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Kitchen Cam Button & Flavor Graph */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setShowLiveKitchenCam(true)}
                className="w-full bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-extrabold text-xs py-3 px-4 rounded-2xl shadow-lg border border-rose-400/40 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Video className="w-4 h-4 text-white animate-pulse" />
                  <span className="text-sm">Live Kitchen Camera Stream</span>
                </div>
                <span className="text-[10px] uppercase font-black bg-black/30 px-2.5 py-1 rounded-lg border border-white/20 group-hover:scale-105 transition-transform">
                  Watch Prep Live
                </span>
              </button>

              <FlavorProfileGraph
                profile={defaultFlavor}
                matchScore={item.matchScore || 94}
                macroLock={item.macroLock || 'Keto-friendly (Low Sodium)'}
              />
            </div>

          </div>

          {/* RIGHT COLUMN: Product Details, Customizers & Pricing (6 cols) */}
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-between">
            
            <div className="space-y-5">
              
              {/* Hotel & Title Header */}
              <div>
                <p className="text-xs font-black text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  {hotel.name}
                </p>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
                  {item.name}
                </h1>

                {/* Rating & Review Counter */}
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1 bg-emerald-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-md">
                    <Star className="w-3.5 h-3.5 fill-white stroke-none" />
                    <span>4.6</span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">
                    2,450+ Orders & Reviews
                  </span>
                </div>
              </div>

              {/* Price & Discount Section (Matching Reference Screenshot ↓88% style) */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-emerald-400 font-black text-2xl sm:text-3xl flex items-center gap-1">
                    ↓{discountPercent}% OFF
                  </span>
                  <span className="text-slate-500 line-through font-bold text-lg">
                    ₹{originalPrice}
                  </span>
                  <span className="text-3xl sm:text-4xl font-black text-white">
                    ₹{finalUnitPrice}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  +₹15 Freshness & Hygiene Guarantee Fee • All taxes included
                </p>
              </div>

              {/* Offer Badge (WOW DEAL style in reference screenshot) */}
              <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-slate-900 border border-amber-500/40 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xs shrink-0 shadow">
                    <Tag className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-amber-300 uppercase">
                      Apply WOW Food Offer
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Extra 15% discount on checkout for pre-orders!
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold bg-amber-500 text-slate-950 px-2.5 py-1 rounded-lg shrink-0">
                  AUTO APPLIED
                </span>
              </div>

              {/* Variant / Portion Selector (Matching swatch style pills in screenshot) */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-300 uppercase tracking-wider block">
                  Select Portion Size:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Single Bowl (1 P)',
                    'Half Plate (1-2 P)',
                    'Full Feast (2-3 P)',
                  ].map((portion) => (
                    <button
                      key={portion}
                      onClick={() => setSelectedPortion(portion)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all text-center ${
                        selectedPortion === portion
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md ring-2 ring-amber-500/30'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {portion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spice Preference Selector */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-300 uppercase tracking-wider block">
                  Spice Level Preference:
                </label>
                <div className="flex gap-2">
                  {['Mild Creamy', 'Medium Spiced', 'Extra Hot Fire'].map((spice) => (
                    <button
                      key={spice}
                      onClick={() => setSelectedSpice(spice)}
                      className={`flex-1 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all flex items-center justify-center gap-1 ${
                        selectedSpice === spice
                          ? 'bg-slate-950 text-amber-400 border-amber-500 shadow-md ring-1 ring-amber-500/50'
                          : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-800'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5 text-rose-500" />
                      {spice}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Add-ons Checkboxes */}
              <div className="space-y-2 pt-1">
                <label className="text-xs font-black text-slate-300 uppercase tracking-wider block">
                  Optional Custom Add-ons:
                </label>
                <div className="space-y-2">
                  {addonsCatalog.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => handleToggleAddon(addon.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between text-xs ${
                          isChecked
                            ? 'bg-amber-500/10 border-amber-500 text-amber-300 font-bold'
                            : 'bg-slate-800/50 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded border flex items-center justify-center ${
                              isChecked
                                ? 'bg-amber-500 border-amber-400 text-slate-950'
                                : 'border-slate-600'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span>{addon.name}</span>
                        </div>
                        <span className="font-extrabold text-amber-400">+₹{addon.price}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Item Description & Chef Notes */}
              <div className="bg-slate-950/50 border border-slate-800/80 rounded-2xl p-4 text-xs text-slate-300 space-y-2">
                <p className="font-bold text-slate-200">Dish Description & Chef's Note:</p>
                <p className="text-slate-400 leading-relaxed">
                  {item.description ||
                    `${item.name} cooked to perfection using traditional slow-cooking methods with aromatic Indian spices, farm-fresh ingredients, and ghee garnish.`}
                </p>
                <div className="flex items-center gap-4 pt-1 text-[11px] text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> Prep: 20 mins
                  </span>
                  <span>•</span>
                  <span>Calories: ~480 kcal</span>
                </div>
              </div>

            </div>

            {/* Bottom Sticky Action Buttons (Add to Cart & Buy/Book Now) */}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
              
              {/* Add to Cart button */}
              <div className="flex-1">
                {currentCartQty > 0 ? (
                  <div className="flex items-center justify-between bg-slate-950 border border-amber-500 rounded-2xl p-1.5">
                    <button
                      onClick={() => cartManager.updateQuantity(item.id, -1)}
                      className="p-2 text-slate-300 hover:text-white"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-black text-sm text-amber-400">
                      {currentCartQty} in Cart
                    </span>
                    <button
                      onClick={() => cartManager.addItem(item, hotel, 1)}
                      className="p-2 text-slate-300 hover:text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/50 font-black text-sm py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart (₹{finalUnitPrice})
                  </button>
                )}
              </div>

              {/* Buy / Instant Pre-order Button */}
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm py-3.5 rounded-2xl shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 fill-slate-950" />
                Book Table / Buy Now
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Live Kitchen Camera Modal */}
      {showLiveKitchenCam && (
        <LiveKitchenCamModal
          restaurantName={hotel.name}
          dishName={item.name}
          onClose={() => setShowLiveKitchenCam(false)}
        />
      )}

      {/* Video Preview Lightbox Popup */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full text-center space-y-4">
            <h3 className="text-lg font-black text-white">Live Kitchen Sizzle - {item.name}</h3>
            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-950 relative border border-slate-800 flex items-center justify-center">
              <img
                src={galleryImages[0]}
                alt="Cooking"
                className="w-full h-full object-cover animate-pulse"
              />
              <div className="absolute inset-0 bg-slate-950/60 flex flex-col items-center justify-center p-4">
                <Flame className="w-12 h-12 text-amber-500 animate-bounce mb-2" />
                <p className="font-extrabold text-sm text-amber-300">Fresh Dum Cooking in Progress</p>
                <p className="text-xs text-slate-400 mt-1">Prepared hot upon your order request</p>
              </div>
            </div>
            <button
              onClick={() => setShowVideoModal(false)}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl border border-slate-700"
            >
              Close Video Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
