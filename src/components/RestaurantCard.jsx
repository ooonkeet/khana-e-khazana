import React, { useState } from 'react';
import { Star, MapPin, Bookmark, ChevronLeft, ChevronRight, Sun, Wine, Wifi, Car, Truck, Phone, Navigation } from 'lucide-react';

export default function RestaurantCard({
  restaurant,
  onSelect,
  isBookmarked,
  onToggleBookmark,
  isSelectedOnMap
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = (restaurant && Array.isArray(restaurant.images) && restaurant.images.length > 0)
    ? restaurant.images
    : ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80'];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={() => onSelect(restaurant)}
      className={`glass-panel glass-panel-hover rounded-2xl overflow-hidden cursor-pointer transition-all flex flex-col group relative ${
        isSelectedOnMap ? 'ring-2 ring-amber-500 shadow-xl shadow-amber-500/10' : ''
      }`}
    >
      {/* Image Carousel Container */}
      <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
        <img
          src={images[currentImageIndex] || images[0]}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80';
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#131927] via-transparent to-black/30" />

        {/* Carousel Nav Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 backdrop-blur text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 backdrop-blur text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            {/* Dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    currentImageIndex === idx ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5">
            <span className="bg-amber-500 text-black font-extrabold text-xs px-2 py-0.5 rounded-md flex items-center gap-1 shadow">
              <Star className="w-3 h-3 fill-black text-black" />
              {restaurant.rating}
            </span>
            {restaurant.rooftop && (
              <span className="bg-amber-950/80 backdrop-blur text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md border border-amber-500/40 flex items-center gap-1">
                <Sun className="w-3 h-3" /> Rooftop
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(restaurant);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur transition-all ${
              isBookmarked
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                : 'bg-black/40 text-slate-300 hover:text-white hover:bg-black/70'
            }`}
            title={isBookmarked ? 'Remove from tour' : 'Add to tour'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-black' : ''}`} />
          </button>
        </div>

        {/* Price Tag Pill */}
        <div className="absolute bottom-2.5 right-2.5 z-10">
          <span className="bg-slate-950/90 text-amber-400 border border-amber-500/30 text-xs font-bold px-2 py-0.5 rounded-md">
            ₹{restaurant.cost.toLocaleString('en-IN')} for 2
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-white text-base leading-tight group-hover:text-amber-400 transition-colors line-clamp-1">
              {restaurant.name}
            </h3>
          </div>

          {/* Location Area */}
          <div className="flex items-center gap-1 text-slate-400 text-xs mt-1">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate font-medium">{restaurant.area}</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-500 text-[11px] shrink-0">{restaurant.region}</span>
          </div>

          {/* Cuisines Pills */}
          <div className="flex flex-wrap gap-1 mt-2.5">
            {restaurant.cuisines.slice(0, 3).map((c) => (
              <span
                key={c}
                className="bg-slate-800/80 text-slate-300 text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-700/50"
              >
                {c}
              </span>
            ))}
            {restaurant.cuisines.length > 3 && (
              <span className="text-slate-500 text-[10px] px-1 py-0.5">+{restaurant.cuisines.length - 3}</span>
            )}
          </div>
        </div>

        {/* Bottom Feature Badges & Phone Preview */}
        <div className="pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            {restaurant.wifi && <Wifi className="w-3.5 h-3.5 text-slate-400" title="WiFi Available" />}
            {restaurant.alcohol && <Wine className="w-3.5 h-3.5 text-slate-400" title="Alcohol Available" />}
            {restaurant.valetparking && <Car className="w-3.5 h-3.5 text-slate-400" title="Valet Parking" />}
            {restaurant.homedelivery && <Truck className="w-3.5 h-3.5 text-slate-400" title="Home Delivery" />}
          </div>

          <span className="text-amber-400/90 text-[11px] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
            Details & Map →
          </span>
        </div>

      </div>
    </div>
  );
}
