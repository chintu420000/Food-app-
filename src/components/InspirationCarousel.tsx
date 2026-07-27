import React from 'react';
import { ChevronRight } from 'lucide-react';

interface InspirationCarouselProps {
  onSelectCategory: (category: string) => void;
  onSelectBrand?: (brandName: string) => void;
}

export const FIRST_ORDER_ITEMS = [
  {
    name: 'Biryani',
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=80',
    categoryMatch: 'Mughlai & Biryani',
  },
  {
    name: 'Pizza',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&auto=format&fit=crop&q=80',
    categoryMatch: 'Bakery, Pizzas & Desserts',
  },
  {
    name: 'Chicken',
    img: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=300&auto=format&fit=crop&q=80',
    categoryMatch: 'Fast Food & Indo-Chinese',
  },
  {
    name: 'Burger',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&auto=format&fit=crop&q=80',
    categoryMatch: 'Fast Food & Indo-Chinese',
  },
  {
    name: 'Shawarma',
    img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=300&auto=format&fit=crop&q=80',
    categoryMatch: 'Mandi & Multi-Cuisine',
  },
  {
    name: 'Cake & Tea',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&auto=format&fit=crop&q=80',
    categoryMatch: 'Bakery, Pizzas & Desserts',
  },
];

export const TOP_BRANDS = [
  {
    name: 'Diamond Hotel',
    time: '25 min',
    logoBg: 'from-amber-600 to-orange-600',
    textColor: 'text-amber-100 font-extrabold',
    logoText: 'Diamond',
  },
  {
    name: 'Amogham Restaurant',
    time: '30 min',
    logoBg: 'from-emerald-700 to-teal-800',
    textColor: 'text-emerald-100 font-extrabold',
    logoText: 'Amogham',
  },
  {
    name: 'Bawarchi Restaurant',
    time: '20 min',
    logoBg: 'from-rose-600 to-amber-700',
    textColor: 'text-white font-black',
    logoText: 'Bawarchi',
  },
  {
    name: 'Zaiqa Hotel',
    time: '25 min',
    logoBg: 'from-purple-700 to-indigo-800',
    textColor: 'text-purple-100 font-bold',
    logoText: 'Zaiqa',
  },
  {
    name: 'Taaza Flavours',
    time: '28 min',
    logoBg: 'from-orange-600 to-amber-500',
    textColor: 'text-slate-950 font-black',
    logoText: 'Taaza',
  },
  {
    name: 'R.B Restaurant',
    time: '32 min',
    logoBg: 'from-red-800 to-rose-900',
    textColor: 'text-amber-300 font-extrabold',
    logoText: 'R.B',
  },
  {
    name: 'Cakes n Bakes',
    time: '20 min',
    logoBg: 'from-pink-500 to-rose-600',
    textColor: 'text-white font-black',
    logoText: 'Cakes n Bakes',
  },
  {
    name: 'Wafflin',
    time: '18 min',
    logoBg: 'from-amber-800 to-yellow-600',
    textColor: 'text-amber-100 font-black',
    logoText: 'Wafflin',
  },
];

export const InspirationCarousel: React.FC<InspirationCarouselProps> = ({
  onSelectCategory,
  onSelectBrand,
}) => {
  return (
    <div className="space-y-8 mb-8">
      
      {/* 1. Inspiration for your first order */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-black text-white tracking-tight">
            Inspiration for your first order
          </h3>
        </div>

        <div className="flex items-center gap-6 overflow-x-auto pb-4 scrollbar-none">
          {FIRST_ORDER_ITEMS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onSelectCategory(item.categoryMatch)}
              className="group flex flex-col items-center shrink-0 cursor-pointer focus:outline-none"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-slate-800 group-hover:border-amber-500 shadow-md group-hover:scale-105 transition-all duration-300">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:rotate-2 transition-transform duration-300"
                />
              </div>
              <span className="mt-2.5 text-xs sm:text-sm font-bold text-slate-300 group-hover:text-amber-400 transition-colors">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Top brands for you */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-black text-white tracking-tight">
            Top brands for you
          </h3>
        </div>

        <div className="flex items-center gap-6 overflow-x-auto pb-4 scrollbar-none">
          {TOP_BRANDS.map((brand, idx) => (
            <button
              key={idx}
              onClick={() => onSelectBrand && onSelectBrand(brand.name)}
              className="group flex flex-col items-center shrink-0 cursor-pointer focus:outline-none"
            >
              <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br ${brand.logoBg} p-1 border-2 border-slate-800 group-hover:border-amber-400 shadow-lg group-hover:scale-105 transition-all duration-300 flex items-center justify-center text-center`}>
                <span className={`text-xs sm:text-sm tracking-tight px-2 leading-tight ${brand.textColor}`}>
                  {brand.logoText}
                </span>
              </div>
              <span className="mt-2.5 text-xs sm:text-sm font-bold text-slate-200 group-hover:text-amber-400 transition-colors">
                {brand.name}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                {brand.time}
              </span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
