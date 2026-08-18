import React from 'react';
import { Compass, MapPin, Search, Sparkles, Bookmark, Map, List, Grid, SlidersHorizontal, Info } from 'lucide-react';

export default function Navbar({
  selectedCity,
  setSelectedCity,
  searchTerm,
  setSearchTerm,
  activeView,
  setActiveView,
  bookmarksCount,
  onOpenBookmarks,
  onOpenAiAssistant,
  onOpenLandingModal,
  totalResults,
  showMobileFilters,
  setShowMobileFilters
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#090C15]/90 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Brand & City Switcher */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div
              onClick={onOpenLandingModal}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 flex items-center justify-center shadow-lg shadow-amber-500/20 text-black font-extrabold text-xl cursor-pointer hover:scale-105 transition-transform"
              title="Click to view App Features & Overview"
            >
              💥
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1
                  onClick={onOpenLandingModal}
                  className="text-xl font-bold tracking-tight text-white font-outfit cursor-pointer hover:text-amber-400 transition-colors"
                >
                  Khana<span className="text-amber-400">-e-</span>Khazana
                </h1>
                
                {/* 200-City Selector Pill */}
                <div className="flex items-center bg-slate-900 border border-amber-500/30 p-0.5 rounded-lg text-xs font-bold overflow-x-auto no-scrollbar max-w-[55vw]">
                  {[
                    { id: 'Kolkata', label: '🏰 Kolkata' },
                    { id: 'Mumbai', label: '🏙️ Mumbai' },
                    { id: 'Delhi', label: '🏛️ Delhi' },
                    { id: 'Chennai', label: '🌴 Chennai' },
                    { id: 'Indore', label: '🧁 Indore' },
                    { id: 'Hyderabad', label: '💎 Hyderabad' },
                    { id: 'Ahmedabad', label: '🪁 Ahmedabad' },
                    { id: 'Bangalore', label: '🍺 Bangalore' },
                    { id: 'Pune', label: '🏰 Pune' },
                    { id: 'Bhubaneswar', label: '🛕 Bhubaneswar' },
                    { id: 'Goa', label: '🏖️ Goa' },
                    { id: 'Jaipur', label: '👑 Jaipur' },
                    { id: 'Kochi', label: '⛵ Kochi' },
                    { id: 'Vadodara', label: '🏰 Vadodara' },
                    { id: 'Trichy', label: '🛕 Trichy' },
                    { id: 'Kanpur', label: '🍲 Kanpur' },
                    { id: 'Lucknow', label: '🍢 Lucknow' },
                    { id: 'Benaras', label: '🕉️ Benaras' },
                    { id: 'Shimla', label: '🌲 Shimla' },
                    { id: 'Manali', label: '🏔️ Manali' },
                    { id: 'Darjeeling', label: '🍃 Darjeeling' },
                    { id: 'Dehradun', label: '🌿 Dehradun' },
                    { id: 'Udaipur', label: '🏰 Udaipur' },
                    { id: 'Jodhpur', label: '🏰 Jodhpur' },
                    { id: 'Amritsar', label: '🛕 Amritsar' },
                    { id: 'Agra', label: '🕌 Agra' },
                    { id: 'Mangalore', label: '🏖️ Mangalore' },
                    { id: 'Puducherry', label: '🇫🇷 Puducherry' },
                    { id: 'Visakhapatnam', label: '🌊 Vizag' },
                    { id: 'Madurai', label: '🛕 Madurai' },
                    { id: 'Surat', label: '💎 Surat' },
                    { id: 'Nagpur', label: '🍊 Nagpur' },
                    { id: 'Chandigarh', label: '🏛️ Chandigarh' },
                    { id: 'Guwahati', label: '🌊 Guwahati' },
                    { id: 'Patna', label: '🏛️ Patna' },
                    { id: 'Nashik', label: '🍇 Nashik' },
                    { id: 'Coimbatore', label: '🛕 Coimbatore' },
                    { id: 'Srinagar', label: '⛵ Srinagar' },
                    { id: 'Rishikesh', label: '🧘 Rishikesh' },
                    { id: 'Dharamshala', label: '🏔️ Dharamshala' },
                    { id: 'Leh', label: '🏔️ Leh' },
                    { id: 'Gangtok', label: '🏔️ Gangtok' },
                    { id: 'Nainital', label: '⛵ Nainital' },
                    { id: 'Jaisalmer', label: '🏰 Jaisalmer' },
                    { id: 'Bikaner', label: '🧁 Bikaner' },
                    { id: 'Ajmer', label: '🕌 Ajmer' },
                    { id: 'Gwalior', label: '🏰 Gwalior' },
                    { id: 'Mysore', label: '🏰 Mysore' },
                    { id: 'Trivandrum', label: '🌴 Trivandrum' },
                    { id: 'Kozhikode', label: '🍢 Kozhikode' },
                    { id: 'Vijayawada', label: '🌶️ Vijayawada' },
                    { id: 'Tirupati', label: '🛕 Tirupati' },
                    { id: 'Bhopal', label: '🌊 Bhopal' },
                    { id: 'Ujjain', label: '🛕 Ujjain' },
                    { id: 'Rajkot', label: '👑 Rajkot' },
                    { id: 'Ranchi', label: '🌳 Ranchi' },
                    { id: 'Raipur', label: '🌊 Raipur' },
                    { id: 'Siliguri', label: '🍃 Siliguri' },
                    { id: 'Murshidabad', label: '🕌 Murshidabad' },
                    { id: 'Shantiniketan', label: '🎨 Shantiniketan' },
                    { id: 'Bardhaman', label: '🧁 Bardhaman' },
                    { id: 'Digha', label: '🏖️ Digha' },
                    { id: 'Chandannagar', label: '🇫🇷 Chandannagar' },
                    { id: 'Kalimpong', label: '🏔️ Kalimpong' },
                    { id: 'Malda', label: '🥭 Malda' },
                    { id: 'Durgapur', label: '🏭 Durgapur' },
                    { id: 'Asansol', label: '🚂 Asansol' },
                    { id: 'Bandel', label: '🏰 Bandel' },
                    { id: 'Gaya', label: '🛕 Gaya' },
                    { id: 'Muzaffarpur', label: '🍓 Muzaffarpur' },
                    { id: 'Darbhanga', label: '🌾 Darbhanga' },
                    { id: 'Nalanda', label: '🏺 Nalanda' },
                    { id: 'Bhagalpur', label: '🥻 Bhagalpur' },
                    { id: 'Munger', label: '🧘 Munger' },
                    { id: 'Ara', label: '👑 Ara' },
                    { id: 'Purnea', label: '🌳 Purnea' },
                    { id: 'Begusarai', label: '🏭 Begusarai' },
                    { id: 'Chhapra', label: '🌊 Chhapra' },
                    { id: 'Port Blair', label: '🏝️ Port Blair' },
                    { id: 'Alleppey', label: '🛶 Alleppey' },
                    { id: 'Udupi', label: '🛕 Udupi' },
                    { id: 'Kannur', label: '🏖️ Kannur' },
                    { id: 'Ooty', label: '☕ Ooty' },
                    { id: 'Kodaikanal', label: '⛰️ Kodaikanal' },
                    { id: 'Munnar', label: '🍃 Munnar' },
                    { id: 'Mussoorie', label: '🏔️ Mussoorie' },
                    { id: 'Kolhapur', label: '🌶️ Kolhapur' },
                    { id: 'Aurangabad', label: '🏰 Aurangabad' },
                    { id: 'Cuttack', label: '🛕 Cuttack' },
                    { id: 'Jabalpur', label: '🌊 Jabalpur' },
                    { id: 'Jammu', label: '🏔️ Jammu' },
                    { id: 'Shillong', label: '🌧️ Shillong' },
                    { id: 'Imphal', label: '⛵ Imphal' },
                    { id: 'Aizawl', label: '🏔️ Aizawl' },
                    { id: 'Kohima', label: '🌶️ Kohima' },
                    { id: 'Agartala', label: '🏰 Agartala' },
                    { id: 'Itanagar', label: '🏔️ Itanagar' },
                    { id: 'Jamshedpur', label: '🏭 Jamshedpur' },
                    { id: 'Dhanbad', label: '⛏️ Dhanbad' },
                    { id: 'Rourkela', label: '🏭 Rourkela' },
                    { id: 'Solapur', label: '🛕 Solapur' },
                    { id: 'Vellore', label: '🏰 Vellore' },
                    { id: 'Karaikudi', label: '🍲 Karaikudi' },
                    { id: 'Salem', label: '🥭 Salem' },
                    { id: 'Tirunelveli', label: '🍮 Tirunelveli' },
                    { id: 'Thanjavur', label: '🛕 Thanjavur' },
                    { id: 'Kanyakumari', label: '🌅 Kanyakumari' },
                    { id: 'Erode', label: '🌾 Erode' },
                    { id: 'Rameswaram', label: '⛵ Rameswaram' },
                    { id: 'Thrissur', label: '🐘 Thrissur' },
                    { id: 'Varkala', label: '🏖️ Varkala' },
                    { id: 'Wayanad', label: '🏔️ Wayanad' },
                    { id: 'Palakkad', label: '🏰 Palakkad' },
                    { id: 'Kollam', label: '⛵ Kollam' },
                    { id: 'Davangere', label: '🧈 Davangere' },
                    { id: 'Coorg', label: '☕ Coorg' },
                    { id: 'Hubli', label: '🍬 Hubli' },
                    { id: 'Hampi', label: '🛕 Hampi' },
                    { id: 'Chikmagalur', label: '🌿 Chikmagalur' },
                    { id: 'Warangal', label: '🏛️ Warangal' },
                    { id: 'Karimnagar', label: '🗼 Karimnagar' },
                    { id: 'Guntur', label: '🌶️ Guntur' },
                    { id: 'Rajahmundry', label: '🌉 Rajahmundry' },
                    { id: 'Nellore', label: '🐟 Nellore' },
                    { id: 'Bhavnagar', label: '🪁 Bhavnagar' },
                    { id: 'Jamnagar', label: '👑 Jamnagar' },
                    { id: 'Gandhinagar', label: '🏛️ Gandhinagar' },
                    { id: 'Bhuj', label: '🏜️ Bhuj' },
                    { id: 'Anand', label: '🥛 Anand' },
                    { id: 'Vapi', label: '🏖️ Vapi' },
                    { id: 'Ratnagiri', label: '🥭 Ratnagiri' },
                    { id: 'Alibaug', label: '⛵ Alibaug' },
                    { id: 'Mahabaleshwar', label: '🍓 Mahabaleshwar' },
                    { id: 'Nanded', label: '🛕 Nanded' },
                    { id: 'Amravati', label: '🌾 Amravati' },
                    { id: 'Latur', label: '🏰 Latur' },
                    { id: 'Kota', label: '📚 Kota' },
                    { id: 'MountAbu', label: '⛰️ Mount Abu' },
                    { id: 'Bhilwara', label: '🧶 Bhilwara' },
                    { id: 'Chittorgarh', label: '🏰 Chittorgarh' },
                    { id: 'Prayagraj', label: '🌊 Prayagraj' },
                    { id: 'Ayodhya', label: '🛕 Ayodhya' },
                    { id: 'Gorakhpur', label: '🛕 Gorakhpur' },
                    { id: 'Mathura', label: '🛕 Mathura' },
                    { id: 'Bareilly', label: '🍢 Bareilly' },
                    { id: 'Aligarh', label: '🎓 Aligarh' },
                    { id: 'Jhansi', label: '🏰 Jhansi' },
                    { id: 'Meerut', label: '🍬 Meerut' },
                    { id: 'Moradabad', label: '🏺 Moradabad' },
                    { id: 'Noida', label: '🏢 Noida' },
                    { id: 'Ratlam', label: '🥣 Ratlam' },
                    { id: 'Rewa', label: '🐅 Rewa' },
                    { id: 'Sagar', label: '🌊 Sagar' },
                    { id: 'Chhindwara', label: '🌽 Chhindwara' },
                    { id: 'Bilaspur', label: '🌾 Bilaspur' },
                    { id: 'Bhilai', label: '🏭 Bhilai' },
                    { id: 'Haridwar', label: '🌊 Haridwar' },
                    { id: 'Kullu', label: '🐟 Kullu' },
                    { id: 'Palampur', label: '🌿 Palampur' },
                    { id: 'Kasauli', label: '🥐 Kasauli' },
                    { id: 'Kargil', label: '🍲 Kargil' },
                    { id: 'Rudrapur', label: '🏛️ Rudrapur' },
                    { id: 'Dwarka', label: '🛕 Dwarka' },
                    { id: 'Somnath', label: '🌊 Somnath' },
                    { id: 'Junagadh', label: '🥭 Junagadh' },
                    { id: 'Porbandar', label: '🏖️ Porbandar' },
                    { id: 'Pushkar', label: '🥞 Pushkar' },
                    { id: 'Sawaimadhopur', label: '🐅 Ranthambore' },
                    { id: 'Kottayam', label: '🦆 Kottayam' },
                    { id: 'Kasaragod', label: '🏰 Kasaragod' },
                    { id: 'Kurnool', label: '🌶️ Kurnool' },
                    { id: 'Anantapur', label: '🌾 Anantapur' },
                    { id: 'Belgaum', label: '🥛 Belgaum' },
                    { id: 'Nalgonda', label: '🍗 Nalgonda' },
                    { id: 'Puri', label: '🛕 Puri' },
                    { id: 'Sambalpur', label: '🍬 Sambalpur' },
                    { id: 'Motihari', label: '🍲 Motihari' },
                    { id: 'Silchar', label: '🐟 Silchar' },
                    { id: 'Jorhat', label: '🍵 Jorhat' },
                    { id: 'Dimapur', label: '🪵 Dimapur' },
                    { id: 'Diu', label: '🦞 Diu' },
                    { id: 'Roorkee', label: '🎓 Roorkee' },
                    { id: 'Solan', label: '🍄 Solan' },
                    { id: 'Mandi', label: '🛕 Mandi' },
                    { id: 'Dalhousie', label: '🌲 Dalhousie' },
                    { id: 'Pathankot', label: '🚗 Pathankot' },
                    { id: 'Mehsana', label: '🥛 Mehsana' },
                    { id: 'Patan', label: '🏛️ Patan' },
                    { id: 'Satna', label: '🛕 Satna' },
                    { id: 'Godhra', label: '🌊 Godhra' },
                    { id: 'Seoni', label: '🐅 Seoni' },
                    { id: 'Tirupur', label: '👕 Tirupur' },
                    { id: 'Tuticorin', label: '🍬 Tuticorin' },
                    { id: 'Hassan', label: '🏛️ Hassan' },
                    { id: 'Tumkur', label: '🥣 Tumkur' },
                    { id: 'Nagapattinam', label: '🐟 Nagapattinam' },
                    { id: 'Berhampur', label: '🥣 Berhampur' },
                    { id: 'Kharagpur', label: '🚂 Kharagpur' },
                    { id: 'Dibrugarh', label: '🍵 Dibrugarh' },
                    { id: 'Tezpur', label: '🏔️ Tezpur' }
                  ].map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCity(c.id)}
                      className={`px-2 py-0.5 rounded-md transition-all shrink-0 ${
                        selectedCity === c.id ? 'bg-amber-500 text-black shadow' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <p className="text-xs text-slate-400 font-medium hidden sm:block mt-0.5">
                Exploring <strong className="text-slate-200">{totalResults}</strong> culinary venues in {selectedCity === 'Delhi' ? 'Delhi NCR' : selectedCity}
              </p>
            </div>
          </div>

          {/* Mobile Filter Toggle & AI buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenAiAssistant}
              className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1 text-xs font-medium"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              AI Spot
            </button>
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 border border-slate-700"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="w-full md:max-w-md relative">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${selectedCity} restaurants, area, dish (Biryani, Momos, Pizza...)...`}
              className="w-full bg-slate-900/90 text-sm text-white pl-10 pr-10 py-2.5 rounded-xl border border-slate-700/80 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs bg-slate-800 rounded-full w-5 h-5 flex items-center justify-center"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Action Controls & View Switcher */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          
          {/* Features Showcase Trigger */}
          <button
            onClick={onOpenLandingModal}
            className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-700 text-amber-400 border border-amber-500/30 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
            title="App Features & Onboarding"
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">Features</span>
          </button>

          {/* AI Recommendation Button */}
          <button
            onClick={onOpenAiAssistant}
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold px-3.5 py-2 rounded-xl text-xs shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>AI Recommender</span>
          </button>

          {/* Saved Tour Bookmarks Button */}
          <button
            onClick={onOpenBookmarks}
            className="relative flex items-center gap-2 bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-xl text-xs font-medium transition-all"
          >
            <Bookmark className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Culinary Tour</span>
            {bookmarksCount > 0 && (
              <span className="bg-amber-500 text-black text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center ml-0.5">
                {bookmarksCount}
              </span>
            )}
          </button>

          {/* View Switcher (Split / Map / List) */}
          <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveView('split')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeView === 'split' ? 'bg-amber-500 text-black shadow font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Split View (Sidebar + Map)"
            >
              <Grid className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Split</span>
            </button>

            <button
              onClick={() => setActiveView('map')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeView === 'map' ? 'bg-amber-500 text-black shadow font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Full Map View"
            >
              <Map className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Map</span>
            </button>

            <button
              onClick={() => setActiveView('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeView === 'list' ? 'bg-amber-500 text-black shadow font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Full List View"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">List</span>
            </button>
          </div>

        </div>

      </div>
    </header>
  );
}
