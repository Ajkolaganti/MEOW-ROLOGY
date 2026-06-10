import React, { useState } from 'react';
import { WeatherData, DayForecast, WeatherCondition } from '../types';
import { playMeow, playPurr } from '../audio';
import {
  Sun,
  CloudRain,
  Snowflake,
  Cloud,
  Wind,
  Compass,
  Thermometer,
  Droplets,
  RefreshCw,
  Gauge,
  Sliders,
} from 'lucide-react';

interface PawcastDetailsProps {
  initialData: WeatherData;
  initialForecast: DayForecast[];
  onSearchAgain: () => void;
}

const DAILY_MEOW_FACTS = [
  "A cat's collarbone is completely detached, which is why if they can squeeze their whiskers through an opening, their entire body can follow. This is the literal physics of \"If it fits, I sits\".",
  "When a cat kneads on you (makes biscuits), they are actually stamp-marking you with scent glands in their paws. Basically, you have been officially certified as comfortable feline property.",
  "A group of kittens is called a \"kindle\", which perfectly explains why they are so warm and why they love resting on top of active digital devices and laptop keyboards.",
  "Cats sleep an average of 15 hours a day. That is roughly 900 minutes of daily dreaming about chasing giant red laser pointers across the cosmos.",
  "A cat's brain is 90% biologically similar to a human's. It contains the exact same active regions governing emotions, memory, and staring blankly into dark hallways.",
  "Every single cat has a completely unique nose print, much like human fingerprints. However, cats refuse to register them because they do not recognize the authority of the local government.",
  "Cats show immense trust by slow blinking. This is called a feline \"eye-kiss\". Slow-blinking back is a polite way of saying \"Your fluff is splendid and I won't use the vacuum today.\"",
  "A cat's purr (vibrating between 25 and 150 Hertz) aligns with the exact therapeutic frequency range used to improve bone density and accelerate cellular muscle repair.",
  "Whiskers are as wide as a cat's body and extremely responsive to microscopic airflow currents, helping them calculate precise speed vectors and narrow room tolerances in absolute darkness.",
  "Unlike humans, cats cannot taste sweetness due to a minor evolutionary mutation. Instead, their taste receptors specialize in detecting premium-grade, luxurious fatty duck paté."
];

export default function PawcastDetails({
  initialData,
  initialForecast,
  onSearchAgain,
}: PawcastDetailsProps) {
  // Sandbox Thermostat state to let users dynamically change temperature and conditions inside a meme lab
  const [tempOffset, setTempOffset] = useState(0);
  const [meowFactIndex, setMeowFactIndex] = useState(() => {
    // Pick consistent seed or random on load
    return Math.floor(Math.random() * DAILY_MEOW_FACTS.length);
  });

  const handleNextFact = () => {
    setMeowFactIndex((prev) => (prev + 1) % DAILY_MEOW_FACTS.length);
    playPurr();
  };
  
  const currentTemp = Math.round(initialData.temperature + tempOffset);

  // Dynamic Weather Condition mapper based on edited temperature offset
  const getDynamicCondition = (temp: number): WeatherCondition => {
    if (temp >= 80) return 'sunny';
    if (temp >= 68) return 'cloudy';
    if (temp >= 52) return 'windy';
    if (temp >= 35) return 'foggy';
    if (temp >= 32) return 'rainy';
    return 'snowy';
  };

  const activeCondition = getDynamicCondition(currentTemp);

  // Labels for Catsius Temperature equivalents
  const getCatsiusTranslation = (temp: number) => {
    if (temp >= 90) return "☀️ Equivalent to 6 overlapping kitties on an active asphalt roof.";
    if (temp >= 78) return "🛋️ Equivalent to exactly 3 fat tabby cats napping on a sunny velvet armchair.";
    if (temp >= 65) return "💻 Equivalent to 1 warm laptop left running a heavy rendering script.";
    if (temp >= 50) return "📦 Equivalent to a snug cardboard box lined with shredded financial documents.";
    if (temp >= 32) return "🧣 Equivalent to a single chilly kitten demanding to go inside, then asking to go outside, then inside.";
    return "❄️ Extreme frost. Equivalent to frozen toe-beans. Emergency electric blanket intervention required.";
  };

  // Weather Condition Presentation mapping - themed with Artistic Flair
  const getWeatherStyles = (cond: WeatherCondition) => {
    switch (cond) {
      case 'sunny':
        return {
          bg: 'bg-art-yellow border-art-brown',
          badge: 'bg-white text-art-brown border-art-brown',
          icon: <Sun className="w-12 h-12 text-[#FF8B13] animate-spin-slow" />,
          title: "Purr-fectly Sunny (Beam Maxima)",
          sub: "Ideal for extreme belly-rub exposure and high-contrast shadow chasing."
        };
      case 'rainy':
        return {
          bg: 'bg-[#D6E6F2] border-art-brown',
          badge: 'bg-white text-art-brown border-art-brown',
          icon: <CloudRain className="w-12 h-12 text-[#345b7c]" />,
          title: "Raining Cats & Dogs (Fur-drenching Storm)",
          sub: "100% risk of soggy paws. Heavy indoor complaining forecast."
        };
      case 'snowy':
        return {
          bg: 'bg-[#E3F6FC] border-art-brown',
          badge: 'bg-white text-art-brown border-art-brown',
          icon: <Snowflake className="w-12 h-12 text-art-orange" />,
          title: "Chilly Toe-Beans (Extreme Biscuit Frost)",
          sub: "Biscuit-production factories operating at maximum oven capacities."
        };
      case 'cloudy':
        return {
          bg: 'bg-[#FFF8E7] border-art-brown',
          badge: 'bg-white text-art-brown border-art-brown',
          icon: <Cloud className="w-12 h-12 text-art-orange" />,
          title: "Over-cat & Fluffy (Sky Cushion Wave)",
          sub: "Giant cloud pillows blocking solar rays. Excellent low-glare nap lighting."
        };
      case 'windy':
        return {
          bg: 'bg-art-green border-art-brown',
          badge: 'bg-white text-art-brown border-art-brown',
          icon: <Wind className="w-12 h-12 text-art-brown" />,
          title: "Hiss-terical Gales (Whisker Warning)",
          sub: "Ear orientation locked in Airplane Mode. High risk of sliding on hardwood floors."
        };
      case 'foggy':
        return {
          bg: 'bg-[#EDE6FC] border-art-brown',
          badge: 'bg-white text-art-brown border-art-brown',
          icon: <Compass className="w-12 h-12 text-art-orange" />,
          title: "Hairball Haze (Low-Visibility Fluff)",
          sub: "The atmosphere matches dry-spit. Exercise caution when stalking toy mice."
        };
    }
  };

  const style = getWeatherStyles(activeCondition);

  // Dynamic calculations for Nap ratings and Cat-ometer Scores
  const activeNapPercent = activeCondition === 'sunny' ? 100 : activeCondition === 'cloudy' ? 85 : activeCondition === 'rainy' ? 70 : activeCondition === 'snowy' ? 60 : activeCondition === 'foggy' ? 50 : 35;
  const activeCatometer = Math.round(Math.max(12, Math.min(100, initialData.catometerScore + (tempOffset * 1.5))));

  return (
    <div id="pawcast-report" className="space-y-6 text-art-brown">
      
      {/* Search Bar Refresher Link */}
      <div className="flex justify-between items-center bg-[#FFF8E7] px-4 py-3 border-4 border-art-brown rounded-none shadow-[4px_4px_0px_0px_#3D2B1F]">
        <p className="text-xs font-mono font-black flex items-center gap-1.5">
          <span>Viewing:</span>
          <strong className="text-art-orange uppercase italic font-extrabold">{initialData.punCity}</strong>
          <span className="text-art-brown/60">({initialData.city})</span>
        </p>
        <button
          onClick={() => {
            playMeow();
            onSearchAgain();
          }}
          className="text-xs text-art-brown hover:bg-art-yellow font-black transition flex items-center gap-1 bg-white px-3 py-1.5 border-2 border-art-brown cursor-pointer shadow-[2px_2px_0px_0px_#3D2B1F] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#3D2B1F]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Purr-suit New Weather
        </button>
      </div>

      {/* Main weather visual block */}
      <div className={`rounded-none border-4 ${style.bg} p-6 md:p-8 relative overflow-hidden transition-all duration-350 shadow-[8px_8px_0px_0px_#3D2B1F]`}>
        
        {/* Floating background paw imprint decoration */}
        <div className="absolute right-0 bottom-0 text-art-brown/5 text-9xl pointer-events-none translate-x-12 translate-y-12 select-none">
          🐾
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="p-3 bg-white rounded-none border-4 border-art-brown shadow-[4px_4px_0px_0px_#3D2B1F]">
              {style.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-[9px] uppercase font-mono font-black tracking-widest px-2.5 py-0.5 border-2 rounded-sm ${style.badge}`}>
                  {activeCondition}
                </span>
                <span className="text-[10px] text-art-brown/70 font-mono font-extrabold">STATION CODE: MEOW-{initialData.city.length}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-art-brown uppercase tracking-tight mt-1.5 italic">
                {style.title}
              </h2>
              <p className="text-art-brown font-semibold leading-relaxed text-xs mt-1">{style.sub}</p>
            </div>
          </div>

          {/* Temperature widget */}
          <div className="bg-white rounded-none p-4 md:px-6 md:py-4 border-4 border-art-brown shadow-[4px_4px_0px_0px_#3D2B1F] text-center min-w-[130px] self-stretch md:self-auto flex md:flex-col justify-between items-center text-art-brown">
            <div>
              <span className="text-4xl md:text-5xl font-black tracking-tighter block leading-none">
                {currentTemp}°F
              </span>
              <p className="text-[10px] text-art-brown/70 font-mono uppercase font-bold mt-1">
                {Math.round((currentTemp - 32) * 5/9)}°C (Catsius)
              </p>
            </div>
            <div className="text-[10px] px-2.5 py-1 bg-art-yellow rounded-none text-art-brown border-2 border-art-brown font-mono uppercase font-black tracking-wide mt-2">
              {currentTemp > 85 ? '🚨 Hot Melt' : currentTemp < 35 ? '❄️ Frozen' : '✅ Optimal'}
            </div>
          </div>
        </div>

        {/* Catsius explanation description */}
        <div className="mt-6 bg-[#FFF2CC] rounded-none p-3 border-2 border-art-brown text-xs text-art-brown italic flex items-center gap-2 font-black leading-relaxed">
          <Thermometer className="w-4 h-4 text-art-orange flex-shrink-0 stroke-[2.5]" />
          <span>{getCatsiusTranslation(currentTemp)}</span>
        </div>
      </div>

      {/* Primary Climate Indices (Grid of Funny Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Cat-ometer Gauges */}
        <div className="bg-[#FFF8E7] rounded-none p-5 border-4 border-art-brown shadow-[4px_4px_0px_0px_#3D2B1F] flex flex-col justify-between text-art-brown">
          <div>
            <div className="flex items-center justify-between text-art-brown text-xs font-mono mb-3">
              <span className="font-black uppercase tracking-wider flex items-center gap-1.5 text-xs">
                <Gauge className="w-4 h-4 text-art-orange" />
                FELINE ALIGNMENT
              </span>
              <span className="font-mono font-black text-art-orange text-sm">{activeCatometer}%</span>
            </div>
            <div className="h-4 bg-white rounded-none overflow-hidden border-2 border-art-brown shadow-inner relative">
              <div
                className="h-full bg-art-yellow rounded-none border-r-2 border-art-brown transition-all duration-500"
                style={{ width: `${activeCatometer}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-art-brown font-bold mt-4 leading-normal italic">
            {activeCatometer > 85
              ? "📈 Extremely high compliance. Local felines are purring in near perfect alignment."
              : activeCatometer > 50
              ? "📊 Reasonable compatibility. High biscuit output, though slight whisker twitching detected."
              : "📉 Disaster levels! Heavy scratching of rugs, intentional glass knock-downs predicted."}
          </p>
        </div>

        {/* Humidity: Relative Wet Fur */}
        <div className="bg-[#FFF8E7] rounded-none p-5 border-4 border-art-brown shadow-[4px_4px_0px_0px_#3D2B1F] flex flex-col justify-between text-art-brown">
          <div>
            <div className="flex items-center justify-between text-art-brown text-xs font-mono mb-3">
              <span className="font-black uppercase tracking-wider flex items-center gap-1.5 text-xs">
                <Droplets className="w-4 h-4 text-art-orange" />
                WET FUR PERCENT
              </span>
              <span className="font-mono font-black text-art-orange text-sm">{initialData.humidity}%</span>
            </div>
            <div className="h-4 bg-white rounded-none overflow-hidden border-2 border-art-brown shadow-inner">
              <div
                className="h-full bg-[#D6E6F2] rounded-none border-r-2 border-art-brown transition-all duration-500"
                style={{ width: `${initialData.humidity}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-art-brown font-bold mt-4 leading-normal italic">
            {initialData.humidity > 70
              ? "🧼 Wetness critical. Self-licking clean cycle mandatory. Risk of double hairballs increased."
              : initialData.humidity > 35
              ? "🧴 Mild dew index. Fur is slightly bouncy, biscuit-dough crispiness is normal."
              : "🌵 Static hazard! Touching dry ears can generate light lightning. Friction sparks active."}
          </p>
        </div>

        {/* Wind Speed: Whisker-Velocity */}
        <div className="bg-[#FFF8E7] rounded-none p-5 border-4 border-art-brown shadow-[4px_4px_0px_0px_#3D2B1F] flex flex-col justify-between text-art-brown">
          <div>
            <div className="flex items-center justify-between text-art-brown text-xs font-mono mb-3">
              <span className="font-black uppercase tracking-wider flex items-center gap-1.5 text-xs">
                <Wind className="w-4 h-4 text-art-orange" />
                WHISKER VELOCITY
              </span>
              <span className="font-mono font-black text-art-orange text-sm">{initialData.windSpeed} mph</span>
            </div>
            <div className="h-4 bg-white rounded-none overflow-hidden border-2 border-art-brown shadow-inner">
              <div
                className="h-full bg-art-green rounded-none border-r-2 border-art-brown transition-all duration-500"
                style={{ width: `${Math.min(100, (initialData.windSpeed / 45) * 100)}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-art-brown font-bold mt-4 leading-normal italic">
            {initialData.windSpeed > 25
              ? "🪁 Severe Blowback. Whiskers pinned completely flat. Fast leaf pursuit active in garden."
              : initialData.windSpeed > 10
              ? "🍃 Soft fluff rustling. High ambient movement. Perfect for batting dried bug particles."
              : "🕳️ Still air. Complete atmospheric stagnation. Excellent for watching walls."}
          </p>
        </div>

      </div>

      {/* Nap index slider - Hilarious Interactive UI Sandbox hack */}
      <div id="sandbox-controls" className="bg-[#FFF8E7] border-4 border-art-brown rounded-none p-5 relative overflow-hidden shadow-[4px_4px_0px_0px_#3D2B1F]">
        
        <div className="flex items-center gap-2 text-xs font-mono text-art-brown font-black uppercase tracking-wider mb-3.5">
          <Sliders className="w-4 h-4 text-art-orange stroke-[2.5]" />
          <span>THERMO-NIP LABS: BIPASS CLIMATE CONTROL</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-grow">
            <input
              type="range"
              min={-50}
              max={50}
              value={tempOffset}
              onChange={(e) => {
                setTempOffset(Number(e.target.value));
                if (Math.abs(Number(e.target.value)) % 10 === 0) {
                  playPurr();
                }
              }}
              className="w-full accent-art-orange h-3 bg-white border-2 border-art-brown rounded-none appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-art-brown font-bold mt-1.5 uppercase">
              <span>❄️ -50°F</span>
              <span className={tempOffset === 0 ? 'text-art-orange font-black decoration-2 underline' : ''}>DEFAULT BALANCE</span>
              <span>🔥 +50°F</span>
            </div>
          </div>

          <div className="flex-shrink-0 bg-white rounded-none px-4 py-2 text-center border-2 border-art-brown shadow-[2px_2px_0px_0px_#3D2B1F] flex justify-between sm:block gap-2 items-center">
            <span className="text-[9px] font-mono text-art-brown font-black block uppercase">BIAS BY</span>
            <span className={`text-sm font-black font-mono tracking-tight ${tempOffset > 0 ? 'text-art-orange' : tempOffset < 0 ? 'text-blue-500' : 'text-art-brown'}`}>
              {tempOffset > 0 ? `+${tempOffset}` : tempOffset}°F
            </span>
          </div>
        </div>

        <p className="text-[10px] italic font-bold text-art-brown/80 leading-relaxed mt-4 bg-white p-2.5 border-2 border-art-brown">
          💡 <strong className="text-art-orange font-black">Meme Physics Hack:</strong> Shifting the slider bypasses the station telemetry, immediately simulating custom climate change. Freeze those toe beans or lock in high-intensity solar loops!
        </p>
      </div>

      {/* 5-Day forecast display */}
      <div id="week-forecast-block">
        <h3 className="text-xs font-black text-art-brown uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
          <span>📅 EXTRA-SECRET FIVE-DAY PAW-CAST TREND</span>
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {initialForecast.map((day, idx) => {
            const dayStyle = getWeatherStyles(day.condition);
            return (
              <div
                key={idx}
                className="bg-white p-4 border-4 border-art-brown rounded-none flex flex-col items-center text-center hover:translate-y-[-2px] transition duration-200 shadow-[4px_4px_0px_0px_#3D2B1F]"
              >
                <span className="text-[10px] font-bold text-art-brown/70 font-mono uppercase">{day.dayName}</span>
                <div className="my-3 text-3xl p-2 bg-art-cream rounded-none border-2 border-art-brown shadow-[2px_2px_0px_0px_#3D2B1F]">
                  {day.condition === 'sunny' ? '☀️' : day.condition === 'rainy' ? '🌧️' : day.condition === 'snowy' ? '❄️' : day.condition === 'cloudy' ? '☁️' : day.condition === 'windy' ? '💨' : '🌫️'}
                </div>
                <span className="text-xs font-black text-art-brown leading-none">{day.tempHigh}°</span>
                <span className="text-[9px] font-mono text-art-brown/70 mt-1 uppercase font-black">{day.condition}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Meow-fact Section */}
      <div id="daily-meow-fact" className="bg-white border-4 border-art-brown rounded-none p-5 shadow-[4px_4px_0px_0px_#3D2B1F] flex flex-col justify-between text-art-brown mt-2">
        <div className="flex items-center justify-between border-b-2 border-art-brown pb-2.5 mb-3">
          <span className="text-xs font-mono font-black text-art-brown uppercase tracking-wider flex items-center gap-1.5 leading-none">
            💡 DAILY MEOW-FACT
          </span>
          <button
            onClick={handleNextFact}
            className="text-[9px] font-mono font-black uppercase text-white bg-art-orange hover:bg-[#ff9c34] border-2 border-art-brown rounded-none px-2.5 py-1.5 shadow-[2px_2px_0px_0px_#3D2B1F] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#3D2B1F] cursor-pointer"
          >
            NEXT SCRATCH FACT 🐾
          </button>
        </div>
        <p className="text-xs font-bold leading-normal italic text-art-brown/95">
          &ldquo;{DAILY_MEOW_FACTS[meowFactIndex]}&rdquo;
        </p>
      </div>

      {/* Cat science fun fact text block */}
      <div id="cat-fact-drawer" className="bg-art-yellow/20 border-4 border-art-brown rounded-none p-4 flex gap-3.5 items-start shadow-[4px_4px_0px_0px_#3D2B1F]">
        <div className="p-2 bg-white rounded-none text-xl border-2 border-art-brown shadow-[2px_2px_0px_0px_#3D2B1F]">
          🧑‍🔬
        </div>
        <div>
          <h4 className="text-[10px] font-black font-mono text-art-brown/80 uppercase tracking-wider mb-1">
            MEOW-TEOROLOGICAL TIDBIT OF THE DAY
          </h4>
          <p className="text-xs text-art-brown font-bold leading-normal italic">
            {initialData.funFact}
          </p>
        </div>
      </div>

    </div>
  );
}
