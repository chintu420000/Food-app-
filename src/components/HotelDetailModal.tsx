import React, { useState, useEffect } from 'react';
import { Hotel, MenuItem, SelectedMenuItem } from '../types';
import { X, Star, MapPin, Clock, Phone, Search, Plus, Minus, CalendarCheck, Utensils, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { getMenuItemImage } from '../utils/foodImages';
import { cartManager } from '../services/cartManager';

interface HotelDetailModalProps {
  hotel: Hotel;
  onClose: () => void;
  onProceedBooking: (hotel: Hotel, preSelectedItems: SelectedMenuItem[]) => void;
  onFoodClick?: (item: MenuItem, categoryName?: string) => void;
}

export const HotelDetailModal: React.FC<HotelDetailModalProps> = ({
  hotel,
  onClose,
  onProceedBooking,
  onFoodClick,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [menuSearch, setMenuSearch] = useState<string>('');
  const [cartState, setCartState] = useState(cartManager.getItems());

  useEffect(() => {
    const unsub = cartManager.subscribe(() => {
      setCartState(cartManager.getItems());
    });
    return () => unsub();
  }, []);

  // Item quantity helper
  const getItemQuantity = (itemId: string) => {
    return cartManager.getItemQuantity(itemId);
  };

  const updateQuantity = (item: MenuItem, delta: number) => {
    if (delta > 0) {
      cartManager.addItem(item, hotel, 1);
    } else {
      cartManager.updateQuantity(item.id, -1);
    }
  };

  // Compute selected items for this hotel
  const hotelCartItems = cartState.filter(i => i.hotelId === hotel.id);
  const totalItemCount = hotelCartItems.reduce((sum, i) => sum + i.quantity, 0);
  const totalPreOrderAmount = hotelCartItems.reduce((sum, i) => sum + (i.item.price * i.quantity), 0);

  // Filter Categories
  const categoryNames = ['All', ...hotel.menuCategories.map(c => c.name)];

  // Filter Items
  const filteredCategories = hotel.menuCategories.map(cat => {
    if (selectedCategory !== 'All' && cat.name !== selectedCategory) {
      return null;
    }
    const matchedItems = cat.items.filter(item =>
      item.name.toLowerCase().includes(menuSearch.toLowerCase())
    );
    if (matchedItems.length === 0) return null;
    return {
      ...cat,
      items: matchedItems
    };
  }).filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative text-slate-100">
        
        {/* Close Button */}
        <button
          id="close-detail-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-slate-950/80 hover:bg-slate-900 border border-slate-700 text-slate-300 hover:text-white p-2 rounded-full transition-all shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Cover */}
        <div className="relative h-56 sm:h-64 shrink-0 bg-slate-800">
          <img
            src={hotel.coverImage || hotel.image}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          {/* Hotel Badges */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-black bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-md uppercase">
                  {hotel.category}
                </span>
                <span className="text-xs text-amber-300 font-semibold bg-slate-950/80 border border-amber-500/30 px-2 py-0.5 rounded-md">
                  {hotel.tag}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {hotel.name}
              </h1>
            </div>

            <div className="flex items-center gap-2 bg-slate-950/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 shrink-0">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-bold text-sm text-white">{hotel.rating}</span>
              <span className="text-xs text-slate-400">({hotel.totalReviews} reviews)</span>
            </div>
          </div>
        </div>

        {/* Info Bar */}
        <div className="p-4 sm:p-5 bg-slate-900 border-b border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-200">Location Address</p>
              <p className="text-slate-400 truncate">{hotel.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-200">Operating Hours</p>
              <p className="text-slate-400">{hotel.timings}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-200">Contact Number</p>
              <p className="text-slate-400">{hotel.phone}</p>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
            <h2 className="text-lg font-black flex items-center gap-2 text-white">
              <Utensils className="w-5 h-5 text-amber-400" /> Full Menu & Prices
            </h2>

            {/* Menu Search */}
            <div className="relative w-full sm:w-64">
              <input
                id="search-hotel-menu-input"
                type="text"
                placeholder="Search dishes or items..."
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-amber-500 placeholder:text-slate-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categoryNames.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Categorized Menu Items with Image, Side Price & Cart Add Button */}
          <div className="space-y-6">
            {filteredCategories.length === 0 ? (
              <div className="p-8 text-center text-slate-500 bg-slate-800/30 rounded-2xl border border-slate-800">
                <p className="text-sm font-medium">No dishes match "{menuSearch}"</p>
              </div>
            ) : (
              filteredCategories.map(cat => cat && (
                <div key={cat.name} className="space-y-3">
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-1.5 flex items-center justify-between">
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-slate-500 font-normal">
                      {cat.items.length} items
                    </span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cat.items.map(item => {
                      const qty = getItemQuantity(item.id);
                      const itemImg = getMenuItemImage(item.name, cat.name, item.image);

                      return (
                        <div
                          key={item.id}
                          className="bg-slate-800/60 border border-slate-800 hover:border-slate-700 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all hover:shadow-lg group/dish"
                        >
                          {/* Item Left: Details & Side Price */}
                          <div
                            className="min-w-0 flex-1 space-y-1 cursor-pointer"
                            onClick={() => onFoodClick && onFoodClick(item, cat.name)}
                          >
                            <div className="flex items-center gap-2">
                              {/* Dietary Indicator */}
                              <span
                                className={`w-3 h-3 rounded-full shrink-0 flex items-center justify-center border ${
                                  item.type === 'veg'
                                    ? 'border-emerald-500 bg-emerald-950/40'
                                    : item.type === 'non-veg'
                                    ? 'border-rose-500 bg-rose-950/40'
                                    : 'border-amber-500 bg-amber-950/40'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    item.type === 'veg'
                                      ? 'bg-emerald-500'
                                      : item.type === 'non-veg'
                                      ? 'bg-rose-500'
                                      : 'bg-amber-500'
                                  }`}
                                />
                              </span>

                              <span className="font-extrabold text-sm text-slate-100 group-hover/dish:text-amber-400 transition-colors truncate">
                                {item.name}
                              </span>

                              {item.isPopular && (
                                <span className="text-[9px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.2 rounded shrink-0">
                                  Bestseller
                                </span>
                              )}
                            </div>

                            {/* Side Price Tag */}
                            <div className="flex items-center gap-2 pt-0.5">
                              <span className="text-sm font-black text-amber-400">
                                ₹{item.price}
                              </span>
                              {item.portionInfo && (
                                <span className="text-[10px] text-slate-400 font-medium bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                                  {item.portionInfo}
                                </span>
                              )}
                            </div>

                            {item.description && (
                              <p className="text-[11px] text-slate-400 line-clamp-2">
                                {item.description}
                              </p>
                            )}
                          </div>

                          {/* Item Right: Display Image & Swiggy-Style Overlaid ADD Button */}
                          <div className="relative shrink-0 flex flex-col items-center">
                            <div
                              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 shadow-md cursor-pointer group-hover/dish:border-amber-500/50"
                              onClick={() => onFoodClick && onFoodClick(item, cat.name)}
                            >
                              <img
                                src={itemImg}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover/dish:scale-110 transition-transform duration-300"
                              />
                            </div>

                            {/* Swiggy Style ADD / Quantity Counter Button */}
                            <div className="-mt-3 z-10">
                              {qty > 0 ? (
                                <div className="flex items-center bg-slate-950 border border-amber-500 text-amber-400 rounded-xl shadow-lg px-1 py-0.5">
                                  <button
                                    onClick={() => updateQuantity(item, -1)}
                                    className="p-1 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="px-2 text-xs font-black text-amber-400">
                                    {qty}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item, 1)}
                                    className="p-1 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => updateQuantity(item, 1)}
                                  className="bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-black text-xs px-4 py-1.5 rounded-xl border border-amber-500/60 shadow-lg transition-all flex items-center gap-1 uppercase tracking-wide"
                                >
                                  ADD
                                </button>
                              )}
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

        {/* Bottom Cart Bar */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-400 block">
              {totalItemCount > 0
                ? `${totalItemCount} item(s) in cart from ${hotel.name}`
                : 'Select dishes to pre-order or proceed directly to table booking'}
            </span>
            {totalPreOrderAmount > 0 && (
              <p className="text-base font-black text-amber-400">
                Cart Total: ₹{totalPreOrderAmount}
              </p>
            )}
          </div>

          <button
            id="proceed-to-booking-btn"
            onClick={() => {
              const selected: SelectedMenuItem[] = hotelCartItems.map(c => ({
                item: c.item,
                quantity: c.quantity
              }));
              onProceedBooking(hotel, selected);
            }}
            className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm px-6 py-3 rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
          >
            <CalendarCheck className="w-4 h-4" />
            Proceed to Table Booking / Pre-order ({totalItemCount})
          </button>
        </div>

      </div>
    </div>
  );
};
