import React, { useState } from 'react';
import { Booking, OrderRating } from '../types';
import { bookingManager } from '../services/bookingManager';
import {
  X,
  Star,
  ThumbsUp,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Utensils,
  Bike,
  ShieldCheck,
  Send,
} from 'lucide-react';

interface RatingAndReviewProps {
  booking: Booking;
  onClose?: () => void;
  onSubmitted?: (updatedBooking: Booking) => void;
  isInline?: boolean;
}

export const RatingAndReview: React.FC<RatingAndReviewProps> = ({
  booking,
  onClose,
  onSubmitted,
  isInline = false,
}) => {
  const existingRating = booking.rating;

  const [overallRating, setOverallRating] = useState<number>(existingRating?.rating || 5);
  const [hoverOverall, setHoverOverall] = useState<number>(0);

  const [foodRating, setFoodRating] = useState<number>(existingRating?.foodRating || 5);
  const [hoverFood, setHoverFood] = useState<number>(0);

  const [deliveryRating, setDeliveryRating] = useState<number>(existingRating?.deliveryRating || 5);
  const [hoverDelivery, setHoverDelivery] = useState<number>(0);

  const [feedbackText, setFeedbackText] = useState<string>(existingRating?.feedback || '');
  const [selectedTags, setSelectedTags] = useState<string[]>(
    existingRating?.tags || ['Piping Hot Food', 'Super Fast Delivery', 'Sealed & Hygienic Packaging']
  );

  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  const availableTags = [
    'Piping Hot Food',
    'Super Fast Delivery',
    'Sealed & Hygienic Packaging',
    'Polite Delivery Partner',
    'Authentic Taste',
    'Generous Portions',
    'Great Value',
    'Followed Delivery Instructions',
  ];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const ratingData: Omit<OrderRating, 'createdAt'> = {
      rating: overallRating,
      foodRating,
      deliveryRating: booking.bookingType === 'delivery' ? deliveryRating : undefined,
      feedback: feedbackText.trim() || 'Great experience! Food was fresh and delivered promptly.',
      tags: selectedTags,
    };

    const updated = bookingManager.rateBooking(booking.id, ratingData);
    setSubmittedSuccess(true);

    setTimeout(() => {
      if (updated && onSubmitted) {
        onSubmitted(updated);
      }
      if (onClose) {
        onClose();
      }
    }, 1400);
  };

  const renderStarPicker = (
    value: number,
    hoverValue: number,
    onChange: (val: number) => void,
    onHover: (val: number) => void,
    sizeClass = 'w-7 h-7'
  ) => {
    return (
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= (hoverValue || value);
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              onMouseEnter={() => onHover(star)}
              onMouseLeave={() => onHover(0)}
              className="p-1 transform hover:scale-125 transition-transform focus:outline-none"
            >
              <Star
                className={`${sizeClass} ${
                  active
                    ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                    : 'text-slate-700 hover:text-slate-500'
                } transition-all`}
              />
            </button>
          );
        })}
      </div>
    );
  };

  const mainFormContent = (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 font-black text-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Star className="w-6 h-6 fill-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                {existingRating ? 'Edit Rating & Review' : 'Rate Your Hotel & Delivery Rider'}
              </h3>
              <span className="text-[10px] bg-amber-500/20 border border-amber-500/30 text-amber-300 font-extrabold px-2 py-0.5 rounded-full">
                {booking.id}
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate max-w-[280px]">
              {booking.hotelName} • Rider: {booking.deliveryExecutive?.name || 'Ramesh Kumar'}
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {submittedSuccess ? (
        <div className="p-10 text-center space-y-4 animate-scaleUp">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-2xl">
            <CheckCircle2 className="w-10 h-10 animate-bounce" />
          </div>
          <div>
            <h4 className="text-xl font-black text-white">Review Submitted Successfully!</h4>
            <p className="text-xs text-slate-300 mt-1">
              Your feedback for {booking.hotelName} and rider {booking.deliveryExecutive?.name || 'Ramesh Kumar'} has been saved.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            +25 Zesto Rewards Points Earned
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          
          {/* Overall Star Rating Box */}
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 text-center space-y-2 shadow-inner">
            <label className="text-xs font-black uppercase tracking-wider text-amber-400 block">
              Overall Order & Experience
            </label>

            <div className="flex justify-center py-1">
              {renderStarPicker(overallRating, hoverOverall, setOverallRating, setHoverOverall, 'w-8 h-8')}
            </div>

            <span className="text-xs font-bold text-slate-300 block">
              {overallRating === 5 && '😍 Exceptional! Loved everything!'}
              {overallRating === 4 && '😊 Great experience & delicious!'}
              {overallRating === 3 && '😐 Average experience.'}
              {overallRating === 2 && '🙁 Below expectations.'}
              {overallRating === 1 && '😤 Poor experience.'}
            </span>
          </div>

          {/* Sub Ratings for Hotel & Rider */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            
            {/* Hotel Food Rating */}
            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-white block">Hotel & Food Quality</span>
                  <span className="text-[10px] text-slate-400">{booking.hotelName}</span>
                </div>
              </div>
              <div className="pt-1">
                {renderStarPicker(foodRating, hoverFood, setFoodRating, setHoverFood, 'w-5 h-5')}
              </div>
            </div>

            {/* Rider Delivery Rating */}
            {booking.bookingType === 'delivery' && (
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Bike className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-white block">
                      Rider Delivery Speed
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {booking.deliveryExecutive?.name || 'Ramesh Kumar'}
                    </span>
                  </div>
                </div>
                <div className="pt-1">
                  {renderStarPicker(deliveryRating, hoverDelivery, setDeliveryRating, setHoverDelivery, 'w-5 h-5')}
                </div>
              </div>
            )}

          </div>

          {/* Quick Compliment Tags */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <ThumbsUp className="w-3.5 h-3.5 text-amber-400" />
              What stood out most?
            </label>

            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all border ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md scale-105'
                        : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}{tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Written Review Box */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                Written Review
              </label>
              <span className="text-[10px] text-slate-500 font-mono">
                {feedbackText.length}/300
              </span>
            </div>

            <textarea
              rows={3}
              maxLength={300}
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Tell us about the flavor, temperature, delivery executive courtesy, or overall service..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500/80 rounded-2xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50 resize-none transition-all"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm py-3.5 px-4 rounded-2xl shadow-xl border border-amber-400/40 flex items-center justify-center gap-2 transition-all transform active:scale-98"
            >
              <Send className="w-4 h-4 fill-slate-950 stroke-none" />
              <span>Submit Rating & Review</span>
            </button>
          </div>

        </form>
      )}

      {/* Footer */}
      <div className="bg-slate-950 p-3.5 border-t border-slate-800 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
        <span>Verified Post-Delivery Rating System • Zesto™</span>
      </div>
    </>
  );

  if (isInline) {
    return (
      <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {mainFormContent}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {mainFormContent}
      </div>
    </div>
  );
};
