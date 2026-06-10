/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import WeatherAnchor from './components/WeatherAnchor';
import PaywallModal from './components/PaywallModal';
import PawcastDetails from './components/PawcastDetails';
import { Meteorologist, WeatherData, DayForecast } from './types';
import { METEOROLOGISTS, generateWeather, getCityPun } from './utils';
import { playMeow, playPurr } from './audio';
import { Search, MapPin, Sparkles, TrendingUp, HelpCircle, Lock } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCity, setActiveCity] = useState('Mew York');
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [totalPurchases, setTotalPurchases] = useState(0);
  const [currentMeteorologist, setCurrentMeteorologist] = useState<Meteorologist>(METEOROLOGISTS[0]);

  // Load previous fictitious purchase state from localStorage to build continuity
  useEffect(() => {
    const savedCount = localStorage.getItem('purr_chase_count');
    if (savedCount) {
      setTotalPurchases(parseInt(savedCount, 10));
    } else {
      setTotalPurchases(0);
    }
  }, []);

  const handleIncrementPurchases = () => {
    const nextCount = totalPurchases + 1;
    setTotalPurchases(nextCount);
    localStorage.setItem('purr_chase_count', nextCount.toString());
  };

  // Perform search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    playMeow();
    setActiveCity(searchQuery.trim());
    setIsUnlocked(false); // Back behind the paywall we go! Feline greed is eternal.
    setSearchQuery('');
  };

  // Click on a preset city
  const handlePresetClick = (city: string) => {
    playMeow();
    setActiveCity(city);
    setIsUnlocked(false);
  };

  const { data: weatherData, forecast: dayForecast } = generateWeather(activeCity);

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-art-brown font-sans flex flex-col selection:bg-art-yellow selection:text-art-brown">
      
      {/* Soundboard and statistics header */}
      <Header totalPurchases={totalPurchases} />

      {/* Main Container Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: Controls, Search, Anchor Profile (lg:col-span-5 for extra width) */}
        <section id="sidebar-panel" className="lg:col-span-5 space-y-6 flex flex-col justify-start">
          
          {/* Main Search Panel - enlarged padding and card style with min-height in locked mode */}
          <div
            id="search-box"
            className={`bg-white rounded-none p-6 md:p-8 border-4 border-art-brown shadow-[8px_8px_0px_0px_#3D2B1F] relative overflow-hidden transition-all duration-300 shrink-0 ${
              !isUnlocked ? 'min-h-[520px] md:min-h-[560px]' : ''
            }`}
          >

            <h2 className="text-sm font-mono font-black text-art-brown uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <MapPin className="w-4.5 h-4.5 text-art-orange stroke-[2.5]" />
              SENSING COORDINATES
            </h2>

            <form onSubmit={handleSearch} className="flex gap-2.5 relative">
              <input
                id="city-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter city (e.g. Mew York, London...)"
                className="flex-grow bg-[#FFF8E7] border-2 border-art-brown rounded-none px-4 py-4 text-art-brown text-base outline-none focus:bg-white font-bold placeholder:text-art-brown/50"
              />
              <button
                id="search-btn"
                type="submit"
                className="bg-art-yellow text-art-brown border-2 border-art-brown p-4 rounded-none cursor-pointer shadow-[3px_3px_0px_0px_#3D2B1F] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#3D2B1F] hover:bg-[#ffe169] transition duration-200"
              >
                <Search className="w-5.5 h-5.5 stroke-[2.5]" />
              </button>
            </form>

            <div className="mt-5">
              <p className="text-xs font-mono font-black text-[#FF8B13] uppercase tracking-wide mb-2.5">
                POPULAR SILLY REGIONS:
              </p>
              <div id="presets-list" className="flex flex-wrap gap-2">
                {[
                  { name: 'New York', label: '🍎 Mew York' },
                  { name: 'Paris', label: '🥖 Purr-is' },
                  { name: 'London', label: '💂‍♂️ Meow-ndon' },
                  { name: 'Austin', label: '🤠 Claw-stin' },
                  { name: 'Tokyo', label: '🍣 Toe-kyo' },
                ].map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => handlePresetClick(preset.name)}
                    className="px-3.5 py-2 bg-[#FFF8E7] hover:bg-art-yellow border-2 border-art-brown rounded-none text-xs text-art-brown cursor-pointer transition font-bold shadow-[3px_3px_0px_0px_#3D2B1F] active:translate-y-0.5"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Absolute Paywall Overlay on search area itself */}
            {!isUnlocked && (
              <div className="absolute inset-0 bg-[#FFF8E7] z-20 animate-fadeIn">
                <PaywallModal
                  city={weatherData.city}
                  punCity={weatherData.punCity}
                  onSuccess={() => setIsUnlocked(true)}
                  onIncrementPurchases={handleIncrementPurchases}
                  compact={true}
                />
              </div>
            )}
          </div>

          {/* Connected Meteorologist Details (Always Visible in Sidebar with switchable controls) */}
          <WeatherAnchor
            currentMeteorologist={currentMeteorologist}
            onSelectMeteorologist={setCurrentMeteorologist}
            condition={weatherData.condition}
          />
        </section>

        {/* Right column: Main Showcase (lg:col-span-7) */}
        <section id="display-panel" className="lg:col-span-7 min-h-[500px] relative">
          <div className={!isUnlocked ? "blur-[6px] select-none pointer-events-none opacity-40 transition-all duration-300" : "transition-all duration-300"}>
            <PawcastDetails
              initialData={weatherData}
              initialForecast={dayForecast}
              onSearchAgain={() => setIsUnlocked(false)}
            />
          </div>

          {!isUnlocked && (
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 bg-white border-4 border-art-brown p-6 text-center shadow-[6px_6px_0px_0px_#3D2B1F] z-10 space-y-3 max-w-sm mx-auto animate-scaleIn">
              <div className="w-12 h-12 bg-art-orange/20 border-2 border-art-brown rounded-none flex items-center justify-center text-art-orange mx-auto shadow-[3px_3px_0px_0px_#3D2B1F]">
                <Lock className="w-6 h-6 stroke-[2.5]" />
              </div>
              <h3 className="text-sm font-black uppercase text-art-brown leading-none">
                🔒 MEOW-TEOROLOGICAL DATA LOCKED
              </h3>
              <p className="text-[11px] font-bold text-art-brown/80 leading-relaxed">
                Please complete the Kitty Trust Verification in the search panel overlay to decrypt the high-precision telemetry for <span className="text-art-orange font-black italic uppercase">“{weatherData.punCity}”</span>.
              </p>
            </div>
          )}
        </section>

      </main>

      {/* Persistent global funny disclaimer footer */}
      <footer className="bg-[#FFF8E7] border-t-4 border-art-brown px-4 py-5 text-center text-xs font-mono text-art-brown">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono font-bold">
          <p className="flex items-center gap-1.5">
            <span>© 2026 Meow-teorological Feline Syndicate Labs.</span>
            <HelpCircle className="w-4 h-4 text-art-orange cursor-help stroke-[2.5]" title="No real credit cards are processed, this is a joke container app." />
          </p>
          <p className="text-[10px] text-art-orange uppercase tracking-wide bg-white px-2 py-1 border-2 border-art-brown shadow-[2px_2px_0px_0px_#3D2B1F]">
            ⚠️ DISCLAIMER: WE ARE NOT RESPONSIBLE FOR WATER DAMAGE TO CATS GOING OUTSIDE.
          </p>
        </div>
      </footer>

    </div>
  );
}
