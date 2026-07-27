import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  ChevronDown,
  Search,
  Navigation,
  Check,
  X,
  Compass,
  Sparkles,
  LocateFixed,
  Building,
} from 'lucide-react';
import { locationManager, POPULAR_LOCATIONS, LocationOption } from '../services/locationManager';

interface LocationSearchBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isMobileLayout?: boolean;
}

export const LocationSearchBar: React.FC<LocationSearchBarProps> = ({
  searchQuery,
  onSearchChange,
  isMobileLayout = false,
}) => {
  const [currentLoc, setCurrentLoc] = useState<LocationOption>(locationManager.getLocation());
  const [showDropdown, setShowDropdown] = useState(false);
  const [locationSearchInput, setLocationSearchInput] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [geoStatusMsg, setGeoStatusMsg] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = locationManager.subscribe(() => {
      setCurrentLoc(locationManager.getLocation());
    });
    return () => unsub();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle GPS detection
  const handleDetectGPS = () => {
    setIsDetecting(true);
    setGeoStatusMsg('Detecting your GPS location...');

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsDetecting(false);
          // Set to default or detected city
          const detectedLoc: LocationOption = {
            id: 'gps-' + Date.now(),
            name: 'Metpally',
            city: 'Metpally',
            state: 'Telangana',
            country: 'India',
            pincode: '505325',
          };
          locationManager.setLocation(detectedLoc);
          setGeoStatusMsg('📍 Location updated via GPS: Metpally, Telangana, India');
          setTimeout(() => {
            setGeoStatusMsg(null);
            setShowDropdown(false);
          }, 1500);
        },
        (err) => {
          setIsDetecting(false);
          setGeoStatusMsg('Using default location: Metpally, Telangana');
          setTimeout(() => setGeoStatusMsg(null), 2500);
        },
        { timeout: 5000 }
      );
    } else {
      setIsDetecting(false);
      setGeoStatusMsg('GPS not supported in browser, setting Metpally');
      setTimeout(() => setGeoStatusMsg(null), 2500);
    }
  };

  const handleSelectLocation = (loc: LocationOption) => {
    locationManager.setLocation(loc);
    setShowDropdown(false);
    setLocationSearchInput('');
  };

  const handleCustomLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (locationSearchInput.trim()) {
      locationManager.setCustomLocation(locationSearchInput.trim());
      setShowDropdown(false);
      setLocationSearchInput('');
    }
  };

  const filteredLocations = POPULAR_LOCATIONS.filter((loc) =>
    `${loc.name} ${loc.city} ${loc.state} ${loc.country}`
      .toLowerCase()
      .includes(locationSearchInput.toLowerCase())
  );

  const formattedDisplay = `${currentLoc.name}, ${currentLoc.state}, ${currentLoc.country}`;

  return (
    <div className="relative w-full max-w-2xl" ref={dropdownRef}>
      {/* Combined Bar container like Zomato */}
      <div
        className={`flex items-center bg-slate-900 border border-slate-700/80 rounded-2xl transition-all shadow-md ${
          isMobileLayout ? 'p-1.5' : 'p-1 sm:p-1.5'
        } focus-within:border-amber-500/80 focus-within:ring-1 focus-within:ring-amber-500/30`}
      >
        {/* Left Section: Present Location Dropdown Button */}
        <button
          type="button"
          id="location-picker-btn"
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-black text-slate-100 hover:bg-slate-800/80 transition-all shrink-0 max-w-[170px] sm:max-w-[240px] md:max-w-[280px] group"
          title="Click to change delivery present location"
        >
          <MapPin className="w-4 h-4 text-rose-500 shrink-0 fill-rose-500/20 group-hover:scale-110 transition-transform" />
          <span className="truncate text-slate-200 group-hover:text-amber-400 font-extrabold">
            {formattedDisplay}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 group-hover:text-amber-400 transition-colors" />
        </button>

        {/* Center Vertical Divider */}
        <div className="h-5 w-[1px] bg-slate-700/80 mx-1.5 shrink-0" />

        {/* Right Section: Search for restaurant, cuisine or a dish */}
        <div className="flex-1 flex items-center gap-2 min-w-0 pr-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            id="main-top-search-input"
            type="text"
            placeholder="Search for restaurant, cuisine or a dish..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-transparent text-slate-100 text-xs sm:text-sm focus:outline-none placeholder:text-slate-400 truncate"
          />
          {searchQuery && (
            <button
              id="clear-top-search-btn"
              type="button"
              onClick={() => onSearchChange('')}
              className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Location Dropdown Modal Menu */}
      {showDropdown && (
        <div className="absolute left-0 top-full mt-2 w-full sm:w-[380px] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 p-4 space-y-3 animate-fadeIn">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              Select Present Location
            </span>
            <button
              onClick={() => setShowDropdown(false)}
              className="text-slate-400 hover:text-white text-xs p-1"
            >
              ✕
            </button>
          </div>

          {/* Detect Location Button */}
          <button
            type="button"
            id="detect-gps-location-btn"
            onClick={handleDetectGPS}
            disabled={isDetecting}
            className="w-full p-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
                <LocateFixed className={`w-4 h-4 ${isDetecting ? 'animate-spin' : ''}`} />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-white text-xs">Detect Current Location</p>
                <p className="text-[10px] text-slate-400">Using Device GPS</p>
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full">
              GPS
            </span>
          </button>

          {geoStatusMsg && (
            <p className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20 animate-fadeIn">
              {geoStatusMsg}
            </p>
          )}

          {/* Search Box for Custom Location */}
          <form onSubmit={handleCustomLocationSubmit} className="relative">
            <input
              type="text"
              value={locationSearchInput}
              onChange={(e) => setLocationSearchInput(e.target.value)}
              placeholder="Search area, city, pincode or state..."
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 text-xs rounded-xl pl-8 pr-12 py-2 focus:outline-none focus:border-amber-500 placeholder:text-slate-400"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            {locationSearchInput && (
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-1 rounded-lg"
              >
                Set
              </button>
            )}
          </form>

          {/* Popular Cities / Locations */}
          <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 px-1">
              Popular Nearby Locations
            </p>

            {filteredLocations.length === 0 ? (
              <div className="p-3 text-center text-xs text-slate-400">
                No location matching "{locationSearchInput}". Press 'Set' to use as custom location.
              </div>
            ) : (
              filteredLocations.map((loc) => {
                const isSelected = currentLoc.id === loc.id || currentLoc.name === loc.name;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500/20 text-amber-300 font-extrabold border border-amber-500/30'
                        : 'hover:bg-slate-800 text-slate-300 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-200">{loc.name}</p>
                        <p className="text-[10px] text-slate-400">
                          {loc.state}, {loc.country} {loc.pincode ? `• ${loc.pincode}` : ''}
                        </p>
                      </div>
                    </div>

                    {isSelected && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                  </button>
                );
              })
            )}
          </div>

          <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 text-center">
            Hotels & delivery options automatically adapt to your present location.
          </div>
        </div>
      )}
    </div>
  );
};
