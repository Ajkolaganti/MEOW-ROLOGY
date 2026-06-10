import React, { useState, useEffect } from 'react';
import { playMeow, playPurr, playHiss, isMuted, setMuted } from '../audio';
import { Cat, Sparkles, Volume2, VolumeX, TrendingUp, Cpu } from 'lucide-react';

interface HeaderProps {
  totalPurchases: number;
}

export default function Header({ totalPurchases }: HeaderProps) {
  const [catnipPrice, setCatnipPrice] = useState(4.20);
  const [uptime, setUptime] = useState(99.9);
  const [muted, setMutedState] = useState(() => isMuted());

  const handleToggleMute = () => {
    const newValue = !muted;
    setMutedState(newValue);
    setMuted(newValue);
    if (!newValue) {
      setTimeout(() => {
        playMeow();
      }, 50);
    }
  };

  // Generate random floating values to mimic mock cloud server telemetry or ticker updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCatnipPrice(prev => {
        const change = (Math.random() - 0.5) * 0.15;
        return Math.max(1.5, Math.round((prev + change) * 100) / 100);
      });
      setUptime(prev => {
        const jitter = (Math.random() - 0.5) * 0.05;
        const target = prev + jitter;
        return Math.min(100, Math.max(99.1, Math.round(target * 100) / 100));
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full bg-art-yellow text-art-brown border-b-4 border-art-brown px-4 py-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div id="app-brand" className="flex items-center gap-3">
          <div className="bg-art-brown p-2.5 rounded-sm shadow-md animate-bounce sm:animate-none border-2 border-art-brown">
            <Cat className="w-7 h-7 text-art-yellow stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-2xl md:text-3xl font-black italic tracking-tighter text-art-brown">
                MEOW-ROLOGY™
              </h1>
              <span className="text-[10px] bg-art-brown text-art-cream px-1.5 py-0.5 rounded-sm font-mono font-bold uppercase tracking-wider">
                v9.Lives
              </span>
            </div>
            <p className="text-xs font-bold text-art-brown/85 italic">99.8% accurate cat-pun forecasts</p>
          </div>
        </div>

        {/* Live Cat Soundboard - Highly Interactive Meme */}
        <div id="soundboard" className="bg-white border-4 border-art-brown rounded-md px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 w-full max-w-md md:w-auto shadow-[4px_4px_0px_0px_#3D2B1F]">
          <div className="flex items-center gap-1.5 text-art-brown font-mono text-xs font-black mr-1 uppercase">
            {muted ? (
              <VolumeX className="w-4 h-4 text-art-coral" />
            ) : (
              <Volume2 className="w-4 h-4 text-art-orange" />
            )}
            <span>SOUNDS:</span>
          </div>
          <div className="flex items-center gap-2 flex-grow justify-around md:justify-start">
            <button
              id="sound-meow"
              onClick={playMeow}
              disabled={muted}
              className={`px-3 py-1.5 text-xs font-black rounded-sm cursor-pointer transition border-2 border-art-brown active:translate-y-0.5 shadow-[2px_2px_0px_0px_#3D2B1F] ${
                muted 
                  ? 'bg-gray-100 text-gray-400 border-gray-300 shadow-none cursor-not-allowed opacity-50' 
                  : 'bg-art-yellow hover:bg-[#ffe169] text-art-brown'
              }`}
            >
              Meow
            </button>
            <button
              id="sound-purr"
              onClick={playPurr}
              disabled={muted}
              className={`px-3 py-1.5 text-xs font-black rounded-sm cursor-pointer transition border-2 border-art-brown active:translate-y-0.5 shadow-[2px_2px_0px_0px_#3D2B1F] ${
                muted 
                  ? 'bg-gray-100 text-gray-400 border-gray-300 shadow-none cursor-not-allowed opacity-50' 
                  : 'bg-[#FF8B13] hover:bg-[#ff9c34] text-white'
              }`}
            >
              Purr
            </button>
            <button
              id="sound-hiss"
              onClick={playHiss}
              disabled={muted}
              className={`px-3 py-1.5 text-xs font-black rounded-sm cursor-pointer transition border-2 border-art-brown active:translate-y-0.5 shadow-[2px_2px_0px_0px_#3D2B1F] ${
                muted 
                  ? 'bg-gray-100 text-gray-400 border-gray-300 shadow-none cursor-not-allowed opacity-50' 
                  : 'bg-art-coral hover:bg-[#ff8484] text-white'
              }`}
            >
              Hiss
            </button>

            {/* Divider line between tester buttons and Mute/Unmute */}
            <div className="w-[2px] h-6 bg-art-brown/30 mx-1 hidden sm:block" />

            <button
              id="header-mute-toggle"
              onClick={handleToggleMute}
              title={muted ? "Unmute Sounds" : "Mute Sounds"}
              className={`px-2.5 py-1.5 rounded-sm cursor-pointer transition border-2 border-art-brown active:translate-y-0.5 shadow-[2px_2px_0px_0px_#3D2B1F] flex items-center gap-1 text-[11px] font-black uppercase ${
                muted
                  ? 'bg-art-coral text-white hover:bg-[#ff8484]'
                  : 'bg-white text-art-brown hover:bg-art-cream'
              }`}
            >
              {muted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>MUTED</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>MUTE</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Stats */}
        <div id="telemetry-bar" className="hidden lg:flex items-center gap-6 text-xs font-mono text-art-brown font-bold">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#3a9e62]" />
            <div>
              <p className="text-[10px] text-art-brown/60 leading-none font-black uppercase">CLAW-D CLOUD</p>
              <p className="font-extrabold">{uptime}% Up</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-art-orange" />
            <div>
              <p className="text-[10px] text-art-brown/60 leading-none font-black uppercase">NIP INDEX</p>
              <p className="font-extrabold">${catnipPrice} <span className="text-[#3a9e62]">&uarr;</span></p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/65 px-2.5 py-1 rounded-sm border-2 border-art-brown shadow-[2px_2px_0px_0px_#3D2B1F]">
            <Sparkles className="w-3.5 h-3.5 text-art-orange animate-spin-slow" />
            <div>
              <p className="text-[9px] text-art-brown/60 leading-none font-black uppercase">PURR-CHASES</p>
              <p className="font-black text-[#FF8B13]">{totalPurchases} UNLOCKS</p>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
