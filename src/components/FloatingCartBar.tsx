import React, { useState, useEffect } from 'react';
import { cartManager } from '../services/cartManager';
import { CartItem, Hotel, SelectedMenuItem } from '../types';
import { ShoppingBag, ArrowRight, Trash2, Plus, Minus, X, Utensils, CalendarCheck } from 'lucide-react';
import { HOTELS_DATA } from '../data/hotelsData';

interface FloatingCartBarProps {
  onOpenBookingModal: (hotel: Hotel, preSelectedItems: SelectedMenuItem[]) => void;
}

export const FloatingCartBar: React.FC<FloatingCartBarProps> = ({ onOpenBookingModal }) => {
  const [items, setItems] = useState<CartItem[]>(cartManager.getItems());
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);

  useEffect(() => {
    const unsub = cartManager.subscribe(() => {
      setItems(cartManager.getItems());
    });
    return () => unsub();
  }, []);

  const totalCount = cartManager.getTotalItemsCount();
  const totalPrice = cartManager.getTotalPrice();

  if (totalCount === 0) return null;

  // Primary hotel from cart items
  const primaryHotelId = items[0]?.hotelId;
  const primaryHotel = HOTELS_DATA.find(h => h.id === primaryHotelId) || HOTELS_DATA[0];

  const handleCheckout = () => {
    const preSelected: SelectedMenuItem[] = items.map(i => ({
      item: i.item,
      quantity: i.quantity
    }));
    setIsOpenDrawer(false);
    onOpenBookingModal(primaryHotel, preSelected);
  };

  return (
    <>
      {/* Floating Bottom Bar */}
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-40 animate-in slide-in-from-bottom duration-300">
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/90 border border-amber-500/50 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl flex items-center justify-between gap-3 text-white">
          
          {/* Cart Icon & Info */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setIsOpenDrawer(true)}>
            <div className="relative bg-amber-500 text-slate-950 p-2.5 rounded-xl shadow-md shrink-0">
              <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900">
                {totalCount}
              </span>
            </div>

            <div>
              <p className="text-xs font-black text-amber-300 uppercase tracking-wider">
                {totalCount} {totalCount === 1 ? 'Item' : 'Items'} Added
              </p>
              <p className="text-base font-extrabold text-white">
                ₹{totalPrice}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-2">
            <button
              id="view-cart-drawer-btn"
              onClick={() => setIsOpenDrawer(true)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0"
            >
              <span>View Cart</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* Cart Drawer Modal */}
      {isOpenDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex justify-end animate-in fade-in duration-200">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-5 text-slate-100">
            
            {/* Drawer Header */}
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                  <h2 className="text-lg font-black text-white">Your Food Cart</h2>
                </div>
                <button
                  onClick={() => setIsOpenDrawer(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white p-2 rounded-full transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Selected Hotel Banner */}
              <div className="mt-4 p-3 bg-slate-800/60 border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                    Ordering From:
                  </span>
                  <p className="text-xs font-extrabold text-white">{primaryHotel.name}</p>
                </div>
                <button
                  onClick={() => cartManager.clearCart()}
                  className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Clear
                </button>
              </div>
            </div>

            {/* Cart Items List with Images, Side Price & Controls */}
            <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1">
              {items.map((cartItem) => (
                <div
                  key={cartItem.item.id}
                  className="bg-slate-800/40 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-3"
                >
                  {/* Item Image */}
                  <img
                    src={cartItem.item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80'}
                    alt={cartItem.item.name}
                    className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-700"
                  />

                  {/* Title & Side Price */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-white truncate">{cartItem.item.name}</p>
                    <p className="text-xs font-black text-amber-400">₹{cartItem.item.price}</p>
                  </div>

                  {/* Quantity Counter */}
                  <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg p-0.5 shrink-0">
                    <button
                      onClick={() => cartManager.updateQuantity(cartItem.item.id, -1)}
                      className="p-1 text-slate-300 hover:text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-black text-amber-400">
                      {cartItem.quantity}
                    </span>
                    <button
                      onClick={() => cartManager.updateQuantity(cartItem.item.id, 1)}
                      className="p-1 text-slate-300 hover:text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Drawer Footer & Checkout */}
            <div className="border-t border-slate-800 pt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400 font-semibold">Subtotal</span>
                <span className="text-amber-400 font-black text-base">₹{totalPrice}</span>
              </div>

              <button
                id="cart-checkout-proceed-btn"
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm py-3.5 rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                Proceed to Booking / Pre-order
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
