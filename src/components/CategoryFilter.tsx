import React from 'react';
import { Filter, Leaf, Flame, Star } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  dietaryFilter: 'all' | 'veg' | 'non-veg';
  onDietaryChange: (diet: 'all' | 'veg' | 'non-veg') => void;
  minRating: number;
  onRatingChange: (rating: number) => void;
}

export const CATEGORIES = [
  'All Hotels & Eats',
  'Full-Service Restaurant',
  'Mandi & Multi-Cuisine',
  'Mughlai & Biryani',
  'Dhaba & Highway Specialty',
  'Bakery, Pizzas & Desserts',
  'Juices, Shakes & Desserts',
  'South Indian & Tiffins',
  'Speciality Pickles & Gourmet',
  'Fast Food & Indo-Chinese',
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  dietaryFilter,
  onDietaryChange,
  minRating,
  onRatingChange,
}) => {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 md:p-5 mb-8 backdrop-blur-md shadow-sm">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        
        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1.5 mr-1">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Filter:
          </span>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 border ${
                  active
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md shadow-amber-500/20'
                    : 'bg-slate-800/80 text-slate-300 border-slate-700/80 hover:bg-slate-700/80 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Secondary Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0 justify-between lg:justify-end border-t border-slate-800 lg:border-t-0 pt-3 lg:pt-0">
          
          {/* Veg / Non Veg Segment */}
          <div className="flex items-center bg-slate-800/80 border border-slate-700/80 p-1 rounded-xl">
            <button
              onClick={() => onDietaryChange('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                dietaryFilter === 'all'
                  ? 'bg-slate-700 text-slate-100 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => onDietaryChange('veg')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                dietaryFilter === 'veg'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-emerald-400'
              }`}
            >
              <Leaf className="w-3 h-3 text-emerald-400" /> Pure Veg
            </button>
            <button
              onClick={() => onDietaryChange('non-veg')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                dietaryFilter === 'non-veg'
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  : 'text-slate-400 hover:text-rose-400'
              }`}
            >
              <Flame className="w-3 h-3 text-rose-400" /> Non-Veg
            </button>
          </div>

          {/* Rating filter */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/80 px-3 py-1.5 rounded-xl text-xs">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <select
              value={minRating}
              onChange={(e) => onRatingChange(Number(e.target.value))}
              className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value={0} className="bg-slate-900">All Ratings</option>
              <option value={4.0} className="bg-slate-900">4.0+ Stars</option>
              <option value={4.5} className="bg-slate-900">4.5+ Stars</option>
              <option value={4.7} className="bg-slate-900">4.7+ Top Rated</option>
            </select>
          </div>

        </div>

      </div>
    </div>
  );
};
