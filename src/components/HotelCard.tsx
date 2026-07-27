import React from 'react';
import { Hotel, MenuItem } from '../types';
import { Star, MapPin, Clock, CalendarCheck, UtensilsCrossed, Plus, Minus, Check } from 'lucide-react';
import { getMenuItemImage } from '../utils/foodImages';
import { cartManager } from '../services/cartManager';

interface HotelCardProps {
  hotel: Hotel;
  onSelect: (hotel: Hotel) => void;
  onBook: (hotel: Hotel) => void;
  onFoodClick?: (item: MenuItem, hotel: Hotel) => void;
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, onSelect, onBook, onFoodClick }) => {
  // Extract top popular items or first few items for preview
  const popularItems = hotel.menuCategories
    .flatMap(c => c.items)
    .filter(i => i.isPopular || i.price < 300)
    .slice(0, 3);

  // Compute offer text fallback if not set
  const offer = hotel.offerText || `ITEMS AT ₹${popularItems[0]?.price || 99}`;
  const deliveryTime = hotel.deliveryTime || '30-35 mins';
  const locationArea = hotel.locationArea || hotel.address.split(',')[0];

  return (
    <div className="group bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between">
      
      {/* Hero Image Section matching Swiggy/Zomato style in screenshot */}
      <div
        className="relative h-48 sm:h-52 overflow-hidden bg-slate-800 cursor-pointer"
        onClick={() => onSelect(hotel)}
      >
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Dark Gradient Overlay for Offer Text at Bottom of Image */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black via-black/70 to-transparent flex items-end p-3">
          <span className="text-white font-black text-lg sm:text-xl tracking-tight drop-shadow-md">
            {offer}
          </span>
        </div>

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {hotel.isAd && (
            <span className="bg-slate-950/80 backdrop-blur-md text-slate-300 font-bold text-[10px] px-2 py-0.5 rounded border border-slate-700 uppercase">
              Ad
            </span>
          )}
          <span className="bg-slate-950/80 backdrop-blur-md text-amber-400 font-bold text-xs px-2.5 py-1 rounded-lg border border-amber-500/30">
            {hotel.tag}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <span className="bg-slate-950/80 backdrop-blur-md text-slate-200 text-xs font-semibold px-2 py-1 rounded-lg border border-slate-700">
            {hotel.priceRange}
          </span>
        </div>
      </div>

      {/* Hotel Details Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        
        <div className="cursor-pointer" onClick={() => onSelect(hotel)}>
          {/* Hotel Name */}
          <h3 className="text-lg font-black text-white group-hover:text-amber-400 transition-colors tracking-tight line-clamp-1">
            {hotel.name}
          </h3>

          {/* Rating & Delivery Time Row */}
          <div className="flex items-center gap-2 mt-1 text-xs text-slate-300 font-bold">
            <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-0.5 rounded-full">
              <Star className="w-3 h-3 fill-white stroke-none" />
              <span>{hotel.rating}</span>
            </div>
            <span className="text-slate-500">•</span>
            <span className="text-slate-200">{deliveryTime}</span>
          </div>

          {/* Cuisine Categories */}
          <p className="text-xs text-slate-400 mt-1 line-clamp-1 font-medium">
            {hotel.category} • {hotel.menuCategories.map(c => c.name).slice(0, 3).join(', ')}
          </p>

          {/* Location Area */}
          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 font-normal">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span className="truncate">{locationArea}</span>
          </p>
        </div>

        {/* Every Item Preview Row with Dish Image, Side Price, and ADD Cart button */}
        {popularItems.length > 0 && (
          <div className="mt-1 pt-3 border-t border-slate-800 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400/90 flex items-center gap-1">
              <UtensilsCrossed className="w-3 h-3" /> Featured Dishes & Pricing:
            </p>

            <div className="space-y-2">
              {popularItems.map((item) => {
                const itemImg = getMenuItemImage(item.name, '', item.image);
                const qty = cartManager.getItemQuantity(item.id);

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-slate-800/60 border border-slate-800 rounded-xl p-2 gap-2 hover:bg-slate-800/90 transition-colors cursor-pointer group/item"
                    onClick={() => onFoodClick ? onFoodClick(item, hotel) : onSelect(hotel)}
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={itemImg}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-700 group-hover/item:scale-105 transition-transform"
                    />

                    {/* Item Info & Side Price */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            item.type === 'veg'
                              ? 'bg-emerald-500'
                              : item.type === 'non-veg'
                              ? 'bg-rose-500'
                              : 'bg-amber-500'
                          }`}
                        />
                        <span className="text-xs font-semibold text-slate-200 group-hover/item:text-amber-400 transition-colors truncate">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-xs font-black text-amber-400 block mt-0.5">
                        ₹{item.price}
                      </span>
                    </div>

                    {/* Quick Add Cart Control */}
                    <div className="shrink-0">
                      {qty > 0 ? (
                        <div className="flex items-center bg-slate-950 border border-amber-500/50 rounded-lg p-0.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              cartManager.updateQuantity(item.id, -1);
                            }}
                            className="p-1 text-slate-300 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-1.5 text-xs font-black text-amber-400">
                            {qty}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              cartManager.updateQuantity(item.id, 1);
                            }}
                            className="p-1 text-slate-300 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            cartManager.addItem(item, hotel, 1);
                          }}
                          className="bg-slate-900 border border-amber-500/40 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold text-xs px-2.5 py-1 rounded-lg transition-all flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> ADD
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-2 flex items-center gap-2">
          <button
            id={`view-details-${hotel.id}`}
            onClick={() => onSelect(hotel)}
            className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 px-3 rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-1.5"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
            Full Menu
          </button>
          
          <button
            id={`book-now-${hotel.id}`}
            onClick={() => onBook(hotel)}
            className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs py-2.5 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            Book Table
          </button>
        </div>

      </div>
    </div>
  );
};
