import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import FilterSidebar from './components/FilterSidebar';
import RestaurantCard from './components/RestaurantCard';
import CityMap from './components/CityMap';
import RestaurantDetailDrawer from './components/RestaurantDetailDrawer';
import AiAssistantModal from './components/AiAssistantModal';
import ItineraryDrawer from './components/ItineraryDrawer';
import LandingHeroModal from './components/LandingHeroModal';
import { SlidersHorizontal, MapPin, Sparkles, Frown, Loader2 } from 'lucide-react';

// Vite Dynamic Imports for all city JSON datasets (Lazy loaded on demand!)
const cityDataLoaders = import.meta.glob('./data/*_restaurants.json');

export default function App() {
  const [selectedCity, setSelectedCity] = useState('Kolkata');
  const [showLandingScreen, setShowLandingScreen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeView, setActiveView] = useState('split');
  
  const [rawData, setRawData] = useState([]);
  const [isLoadingCity, setIsLoadingCity] = useState(true);

  // Dynamically load selected city's JSON on-demand
  useEffect(() => {
    let isCancelled = false;
    setIsLoadingCity(true);

    const norm = selectedCity.toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = `./data/${norm}_restaurants.json`;
    const loader = cityDataLoaders[path] || cityDataLoaders['./data/kolkata_restaurants.json'];

    if (loader) {
      loader()
        .then((module) => {
          if (!isCancelled) {
            setRawData(module.default || module);
            setIsLoadingCity(false);
          }
        })
        .catch((err) => {
          console.error(`Error loading dataset for ${selectedCity}:`, err);
          if (!isCancelled) setIsLoadingCity(false);
        });
    } else {
      setIsLoadingCity(false);
    }

    return () => {
      isCancelled = true;
    };
  }, [selectedCity]);

  // Filter States
  const getDefaultRegion = (city) => {
    if (city === 'Delhi') return 'All Delhi NCR';
    return `All ${city}`;
  };

  const [selectedRegion, setSelectedRegion] = useState(getDefaultRegion('Kolkata'));
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [selectedPriceTier, setSelectedPriceTier] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('rating_desc');

  // Modals & Selection
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showBookmarksModal, setShowBookmarksModal] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Handle City Switch
  const handleCityChange = (city) => {
    setSelectedCity(city);
    setSelectedRegion(getDefaultRegion(city));
    setSelectedArea('');
    setSelectedCuisines([]);
    setSelectedFeatures([]);
    setSelectedPriceTier('');
    setMinRating(0);
    setSelectedRestaurant(null);
    setSelectedLandmark(null);
  };

  // Toggle helpers
  const toggleCuisine = (cuisine) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const toggleFeature = (featureKey) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureKey) ? prev.filter((f) => f !== featureKey) : [...prev, featureKey]
    );
  };

  const toggleBookmark = (restaurant) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === restaurant.id);
      if (exists) return prev.filter((b) => b.id !== restaurant.id);
      return [...prev, restaurant];
    });
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedRegion(getDefaultRegion(selectedCity));
    setSelectedArea('');
    setSelectedCuisines([]);
    setSelectedFeatures([]);
    setSelectedPriceTier('');
    setMinRating(0);
    setSortBy('rating_desc');
  };

  // Filter & Sort Logic
  const filteredRestaurants = useMemo(() => {
    let result = rawData;

    // Search Keyword
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter((r) =>
        r.name.toLowerCase().includes(q) ||
        r.area.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q) ||
        r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
        (r.known_for && r.known_for.toLowerCase().includes(q)) ||
        (r.popular_dishes && r.popular_dishes.toLowerCase().includes(q))
      );
    }

    // Region Filter
    if (selectedRegion && !selectedRegion.startsWith('All ')) {
      result = result.filter((r) => r.region === selectedRegion);
    }

    // Area Filter
    if (selectedArea) {
      result = result.filter((r) => r.area.toLowerCase().includes(selectedArea.toLowerCase()));
    }

    // Cuisines Filter
    if (selectedCuisines.length > 0) {
      result = result.filter((r) =>
        selectedCuisines.some((c) => r.cuisines.includes(c))
      );
    }

    // Features Filter
    if (selectedFeatures.length > 0) {
      result = result.filter((r) =>
        selectedFeatures.every((f) => Boolean(r[f]))
      );
    }

    // Price Tier
    if (selectedPriceTier) {
      result = result.filter((r) => r.price_tier === selectedPriceTier);
    }

    // Rating
    if (minRating > 0) {
      result = result.filter((r) => r.rating >= minRating);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      if (sortBy === 'rating_desc') return b.rating - a.rating;
      if (sortBy === 'cost_asc') return a.cost - b.cost;
      if (sortBy === 'cost_desc') return b.cost - a.cost;
      if (sortBy === 'name_asc') return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [rawData, searchTerm, selectedRegion, selectedArea, selectedCuisines, selectedFeatures, selectedPriceTier, minRating, sortBy]);

  return (
    <div className="min-h-screen bg-[#090C15] text-slate-100 flex flex-col font-sans">
      
      {/* Top Navigation */}
      <Navbar
        selectedCity={selectedCity}
        setSelectedCity={handleCityChange}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeView={activeView}
        setActiveView={setActiveView}
        bookmarksCount={bookmarks.length}
        onOpenBookmarks={() => setShowBookmarksModal(true)}
        onOpenAiAssistant={() => setShowAiModal(true)}
        onOpenLandingModal={() => setShowLandingScreen(true)}
        totalResults={filteredRestaurants.length}
        showMobileFilters={showMobileFilters}
        setShowMobileFilters={setShowMobileFilters}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 flex overflow-hidden relative">
        
        {/* Filter Sidebar */}
        <div
          className={`lg:w-80 shrink-0 h-[calc(100vh-65px)] z-30 transition-all ${
            showMobileFilters
              ? 'fixed inset-y-0 left-0 w-80 bg-[#0d121f] pt-16 shadow-2xl block'
              : 'hidden lg:block'
          }`}
        >
          <FilterSidebar
            selectedCity={selectedCity}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            selectedArea={selectedArea}
            setSelectedArea={setSelectedArea}
            selectedCuisines={selectedCuisines}
            toggleCuisine={toggleCuisine}
            selectedFeatures={selectedFeatures}
            toggleFeature={toggleFeature}
            selectedPriceTier={selectedPriceTier}
            setSelectedPriceTier={setSelectedPriceTier}
            minRating={minRating}
            setMinRating={setMinRating}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onResetFilters={handleResetFilters}
            totalResults={filteredRestaurants.length}
            rawData={rawData}
          />
        </div>

        {/* Content View Container */}
        <div className="flex-1 h-[calc(100vh-65px)] overflow-hidden flex flex-col md:flex-row">
          
          {/* List View Container */}
          {(activeView === 'split' || activeView === 'list') && (
            <div
              className={`h-full overflow-y-auto p-4 space-y-4 ${
                activeView === 'split' ? 'w-full md:w-1/2 lg:w-[45%]' : 'w-full'
              }`}
            >
              {/* Active Filter Badges Bar */}
              <div className="flex items-center justify-between pb-1 text-xs text-slate-400">
                <span>Showing <strong className="text-amber-400">{filteredRestaurants.length}</strong> venues in {selectedCity === 'Delhi' ? 'Delhi NCR' : selectedCity}</span>
                {(selectedCuisines.length > 0 || selectedFeatures.length > 0 || selectedArea || minRating > 0) && (
                  <button onClick={handleResetFilters} className="text-amber-400 font-semibold hover:underline">
                    Clear Active Filters
                  </button>
                )}
              </div>

              {/* Cards Grid */}
              {filteredRestaurants.length === 0 ? (
                <div className="text-center py-20 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-3">
                  <Frown className="w-12 h-12 text-slate-500 mx-auto" />
                  <h3 className="font-bold text-white text-lg">No {selectedCity} Venues Found</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Try tweaking your search term, clearing cuisine tags, or resetting the price filter.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="bg-amber-500 text-black font-bold px-4 py-2 rounded-xl text-xs"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredRestaurants.slice(0, 100).map((restaurant) => (
                    <RestaurantCard
                      key={restaurant.id}
                      restaurant={restaurant}
                      onSelect={(r) => setSelectedRestaurant(r)}
                      isBookmarked={bookmarks.some((b) => b.id === restaurant.id)}
                      onToggleBookmark={toggleBookmark}
                      isSelectedOnMap={selectedRestaurant?.id === restaurant.id}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Interactive Map View Container */}
          {(activeView === 'split' || activeView === 'map') && (
            <div
              className={`h-full ${
                activeView === 'split' ? 'hidden md:block md:w-1/2 lg:w-[55%]' : 'w-full'
              }`}
            >
              <CityMap
                selectedCity={selectedCity}
                restaurants={filteredRestaurants}
                selectedRestaurant={selectedRestaurant}
                onSelectRestaurant={(r) => setSelectedRestaurant(r)}
                selectedLandmark={selectedLandmark}
                setSelectedLandmark={setSelectedLandmark}
              />
            </div>
          )}

        </div>

      </main>

      {/* Landing Onboarding Hero Modal */}
      {showLandingScreen && (
        <LandingHeroModal
          selectedCity={selectedCity}
          onSelectCity={handleCityChange}
          onStartExploring={() => setShowLandingScreen(false)}
        />
      )}

      {/* Detail Drawer Modal */}
      {selectedRestaurant && (
        <RestaurantDetailDrawer
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
          isBookmarked={bookmarks.some((b) => b.id === selectedRestaurant.id)}
          onToggleBookmark={toggleBookmark}
          onCenterMap={(r) => {
            setSelectedRestaurant(r);
            setActiveView('split');
          }}
        />
      )}

      {/* AI Assistant Modal */}
      {showAiModal && (
        <AiAssistantModal
          selectedCity={selectedCity}
          allRestaurants={rawData}
          onClose={() => setShowAiModal(false)}
          onSelectRestaurant={(r) => {
            setSelectedRestaurant(r);
            setActiveView('split');
          }}
        />
      )}

      {/* Culinary Tour Bookmarks Drawer */}
      {showBookmarksModal && (
        <ItineraryDrawer
          bookmarks={bookmarks}
          onClose={() => setShowBookmarksModal(false)}
          onRemoveBookmark={(id) => setBookmarks((prev) => prev.filter((b) => b.id !== id))}
          onSelectRestaurant={(r) => {
            setSelectedRestaurant(r);
            setShowBookmarksModal(false);
          }}
        />
      )}

    </div>
  );
}
