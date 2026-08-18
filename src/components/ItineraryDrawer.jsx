import React from 'react';
import { X, Bookmark, Trash2, MapPin, Star, Navigation, Printer, DollarSign, Sparkles } from 'lucide-react';

export default function ItineraryDrawer({
  bookmarks,
  onClose,
  onRemoveBookmark,
  onSelectRestaurant
}) {
  const totalCostForTwo = bookmarks.reduce((sum, r) => sum + r.cost, 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div className="flex-1" onClick={onClose} />

      <div className="w-full max-w-md bg-[#0d121f] text-slate-100 h-full border-l border-slate-800 flex flex-col justify-between shadow-2xl">
        
        <div>
          {/* Header */}
          <div className="p-4 bg-[#0d121f]/90 backdrop-blur border-b border-slate-800 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-black flex items-center justify-center font-bold">
                <Bookmark className="w-4 h-4 fill-black" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm font-outfit">My Mumbai Culinary Tour</h3>
                <p className="text-[11px] text-slate-400">{bookmarks.length} saved places in itinerary</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Bookmarks List */}
          <div className="p-4 overflow-y-auto max-h-[calc(100vh-180px)] space-y-3">
            {bookmarks.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-amber-400 text-2xl">
                  📍
                </div>
                <h4 className="font-bold text-white text-base">Your Culinary Tour is Empty</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Click the bookmark icon on any restaurant card to save venues to your personalized Mumbai food itinerary.
                </p>
              </div>
            ) : (
              bookmarks.map((rest, idx) => (
                <div
                  key={rest.id}
                  className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center justify-between gap-3 hover:border-amber-500/40 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0" onClick={() => onSelectRestaurant(rest)}>
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <img src={rest.images[0]} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <h5 className="font-bold text-white text-xs truncate group-hover:text-amber-400 transition-colors">
                        {rest.name}
                      </h5>
                      <p className="text-[11px] text-slate-400 truncate">{rest.area}</p>
                      <span className="text-[10px] text-amber-400 font-semibold">₹{rest.cost} for two</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveBookmark(rest.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors shrink-0"
                    title="Remove from itinerary"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Summary */}
        {bookmarks.length > 0 && (
          <div className="p-4 bg-[#0d121f] border-t border-slate-800 space-y-3 sticky bottom-0 z-10">
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold">Est. Total Food Budget (for 2):</span>
              <span className="text-amber-400 font-extrabold text-sm">₹{totalCostForTwo.toLocaleString('en-IN')}</span>
            </div>

            <button
              onClick={handlePrint}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 transition-all"
            >
              <Printer className="w-4 h-4 fill-black" />
              <span>Print / Export Culinary Itinerary</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
