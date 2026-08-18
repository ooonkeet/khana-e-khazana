import React, { useState } from 'react';
import { X, Star, MapPin, Phone, CreditCard, Clock, Sun, Wine, Wifi, Car, Truck, Bookmark, Navigation, Share2, Compass, CheckCircle2, UtensilsCrossed, Award, ExternalLink } from 'lucide-react';
import { CITY_CONFIG } from './CityMap';

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
}

export default function RestaurantDetailDrawer({
  restaurant,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onCenterMap
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!restaurant) return null;

  const cityConf = CITY_CONFIG[restaurant.city] || CITY_CONFIG.Mumbai;
  const landmarks = cityConf.landmarks || [];

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${restaurant.latitude},${restaurant.longitude}`;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      
      <div className="flex-1" onClick={onClose} />

      <div className="w-full max-w-lg bg-[#0d121f] text-slate-100 h-full overflow-y-auto shadow-2xl border-l border-slate-800 flex flex-col justify-between">
        
        <div>
          {/* Header Bar */}
          <div className="sticky top-0 z-20 bg-[#0d121f]/90 backdrop-blur-md p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold px-2.5 py-1 rounded-full">
                {restaurant.region}
              </span>
              <span className="text-xs text-slate-400 font-semibold">{restaurant.area}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Share venue"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Hero Photos Carousel */}
          <div className="relative h-64 w-full bg-slate-950">
            <img
              src={restaurant.images[activeImageIndex]}
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d121f] via-transparent to-black/40" />

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-1.5">
                {restaurant.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-10 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-amber-400 scale-105' : 'border-slate-700 opacity-60'
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <span className="bg-amber-500 text-black font-extrabold text-sm px-3 py-1 rounded-lg flex items-center gap-1 shadow-lg">
                <Star className="w-4 h-4 fill-black text-black" />
                {restaurant.rating} / 5.0
              </span>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-5 space-y-6">
            
            {/* Title & Basic Info */}
            <div>
              <h2 className="text-2xl font-extrabold text-white font-outfit leading-snug">{restaurant.name}</h2>
              
              <div className="flex items-center gap-2 text-slate-400 text-xs mt-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{restaurant.address}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="bg-amber-500/20 text-amber-300 font-extrabold text-sm px-3 py-1 rounded-lg border border-amber-500/30">
                  ₹{restaurant.cost.toLocaleString('en-IN')} for two ({restaurant.price_tier})
                </span>
                
                {restaurant.cuisines.map((c) => (
                  <span key={c} className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-md font-medium">
                    {c}
                  </span>
                ))}
              </div>

              {restaurant.swiggy_url && (
                <div className="mt-3">
                  <a
                    href={restaurant.swiggy_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-orange-500/20 text-orange-400 border border-orange-500/40 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-orange-500/30 transition-colors"
                  >
                    <span>Order on Swiggy</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Known For & Popular Dishes */}
            {(restaurant.known_for || restaurant.popular_dishes) && (
              <div className="bg-amber-500/10 p-4 rounded-xl border border-amber-500/20 space-y-2">
                {restaurant.known_for && (
                  <div className="flex items-start gap-2 text-xs">
                    <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-400 font-bold block">Known For:</strong>
                      <span className="text-slate-300">{restaurant.known_for}</span>
                    </div>
                  </div>
                )}
                {restaurant.popular_dishes && (
                  <div className="flex items-start gap-2 text-xs pt-1 border-t border-amber-500/10">
                    <UtensilsCrossed className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-400 font-bold block">Popular Dishes:</strong>
                      <span className="text-slate-300">{restaurant.popular_dishes}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Amenities Grid */}
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Venue Features</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-xs">
                <div className={`flex items-center gap-2 ${restaurant.rooftop ? 'text-amber-400 font-semibold' : 'text-slate-500 opacity-50'}`}>
                  <Sun className="w-4 h-4" /> Rooftop View
                </div>
                <div className={`flex items-center gap-2 ${restaurant.wifi ? 'text-amber-400 font-semibold' : 'text-slate-500 opacity-50'}`}>
                  <Wifi className="w-4 h-4" /> Free WiFi
                </div>
                <div className={`flex items-center gap-2 ${restaurant.alcohol ? 'text-amber-400 font-semibold' : 'text-slate-500 opacity-50'}`}>
                  <Wine className="w-4 h-4" /> Bar & Alcohol
                </div>
                <div className={`flex items-center gap-2 ${restaurant.valetparking ? 'text-amber-400 font-semibold' : 'text-slate-500 opacity-50'}`}>
                  <Car className="w-4 h-4" /> Valet Parking
                </div>
                <div className={`flex items-center gap-2 ${restaurant.homedelivery ? 'text-amber-400 font-semibold' : 'text-slate-500 opacity-50'}`}>
                  <Truck className="w-4 h-4" /> Home Delivery
                </div>
              </div>
            </div>

            {/* Opening Timings Schedule */}
            {restaurant.timings && restaurant.timings.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Opening Timings</span>
                </h4>
                <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800 space-y-1.5 text-xs">
                  {restaurant.timings.map((t, idx) => (
                    <div key={idx} className="flex items-center justify-between text-slate-300 py-0.5 border-b border-slate-800/50 last:border-none">
                      <span className="font-bold text-amber-400 w-16">{t.day}</span>
                      <span className="text-slate-300 font-medium">{t.timing}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact & Phone Numbers */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Contact Phone</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {restaurant.phones.map((phone, idx) => (
                  <a
                    key={idx}
                    href={`tel:${phone}`}
                    className="bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Payment Modes */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-amber-400" />
                <span>Accepted Payments</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {restaurant.payments.map((pay, idx) => (
                  <span key={idx} className="bg-slate-900 text-slate-300 text-xs px-2.5 py-1 rounded-md border border-slate-800">
                    💳 {pay}
                  </span>
                ))}
              </div>
            </div>

            {/* Proximity Landmarks */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Proximity to {restaurant.city} Landmarks</span>
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {landmarks.map((lm) => {
                  const dist = calculateDistance(restaurant.latitude, restaurant.longitude, lm.lat, lm.lng);
                  return (
                    <div key={lm.name} className="bg-slate-900/60 p-2 rounded-lg border border-slate-800 flex items-center justify-between">
                      <span className="text-slate-400 font-medium truncate">{lm.name}</span>
                      <span className="text-amber-400 font-bold ml-1">{dist} km</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Customer Reviews */}
            {restaurant.reviews && restaurant.reviews.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">User Reviews</h4>
                <div className="space-y-2">
                  {restaurant.reviews.slice(0, 4).map((rev, idx) => (
                    <div key={idx} className="bg-slate-900/40 p-3 rounded-lg border border-slate-800/80 text-xs text-slate-300">
                      <span className="text-amber-400 font-bold mr-1">"</span>
                      {rev}
                      <span className="text-amber-400 font-bold ml-1">"</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="p-4 bg-[#0d121f] border-t border-slate-800 space-y-2 sticky bottom-0 z-20">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onCenterMap(restaurant);
                onClose();
              }}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
            >
              <Navigation className="w-4 h-4 text-amber-400" />
              <span>Center on Map</span>
            </button>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20 transition-transform active:scale-95"
            >
              <Navigation className="w-4 h-4 fill-black" />
              <span>Google Maps Route</span>
            </a>
          </div>

          <button
            onClick={() => onToggleBookmark(restaurant)}
            className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            <span>{isBookmarked ? 'Saved in Tour Plan' : 'Add to Tour Plan'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
