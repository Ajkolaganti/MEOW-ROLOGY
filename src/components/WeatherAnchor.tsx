import React from 'react';
import { Meteorologist, WeatherCondition } from '../types';
import { METEOROLOGISTS } from '../utils';
import { playMeow, playPurr, playHiss } from '../audio';
import { MessageSquare, Award, Flame, Smile } from 'lucide-react';

interface WeatherAnchorProps {
  currentMeteorologist: Meteorologist;
  onSelectMeteorologist: (m: Meteorologist) => void;
  condition: WeatherCondition;
}

export default function WeatherAnchor({
  currentMeteorologist,
  onSelectMeteorologist,
  condition,
}: WeatherAnchorProps) {
  const getTemperamentBadge = (temp: typeof currentMeteorologist.temperament) => {
    switch (temp) {
      case 'analytical':
        return {
          text: 'Brainy Biscuit Maker',
          className: 'bg-art-cream text-art-brown border-art-brown',
          icon: <Award className="w-3.5 h-3.5 mr-1" />
        };
      case 'hyper-energetic':
        return {
          text: 'High-Velocity Zoomer',
          className: 'bg-art-yellow text-art-brown border-art-brown',
          icon: <Flame className="w-3.5 h-3.5 text-art-orange mr-1" />
        };
      case 'extremely-grumpy':
        return {
          text: 'Severe Sofa Scratcher',
          className: 'bg-art-coral/20 text-art-brown border-art-brown',
          icon: <Flame className="w-3.5 h-3.5 text-art-coral mr-1" />
        };
    }
  };

  const badge = getTemperamentBadge(currentMeteorologist.temperament);

  // Play a characteristic sound when clicking on meteorologists
  const triggerMeteorologistSound = (id: string) => {
    if (id === 'barnaby') playMeow();
    else if (id === 'luna') playPurr();
    else if (id === 'grumpy') playHiss();
  };

  return (
    <div id="meteorologist-card" className="bg-[#FFF8E7] rounded-none p-5 border-4 border-art-brown shadow-[8px_8px_0px_0px_#3D2B1F] relative overflow-hidden flex flex-col justify-between shrink-0 group text-art-brown">
      
      <div>
        {/* Swapper Tabs */}
        <div className="flex items-center justify-between border-b-2 border-art-brown pb-3 mb-4">
          <span className="text-xs font-mono font-black text-art-brown uppercase tracking-wider flex items-center gap-1.5">
            <Smile className="w-4 h-4 text-art-orange" />
            CHOOSE ANCHOR CAT
          </span>
          <div className="flex gap-1 bg-white p-1 rounded-sm border-2 border-art-brown shadow-inner">
            {METEOROLOGISTS.map((m) => {
              const active = m.id === currentMeteorologist.id;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    onSelectMeteorologist(m);
                    triggerMeteorologistSound(m.id);
                  }}
                  title={m.name}
                  className={`relative p-1 rounded-sm transition duration-200 cursor-pointer flex items-center justify-center ${
                    active
                      ? 'bg-art-yellow border-2 border-art-brown scale-105 font-bold'
                      : 'hover:bg-art-cream/60 border border-transparent'
                  }`}
                >
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="w-7 h-7 object-cover rounded-none border border-art-brown"
                    referrerPolicy="no-referrer"
                  />
                  {active && (
                    <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-art-orange rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Meteorologist Detail Grid */}
        <div className="flex items-start gap-4">
          {/* Main Giant Badge */}
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-none flex items-center justify-center shadow-[4px_4px_0px_0px_#3D2B1F] border-4 border-art-brown relative group-hover:scale-105 transition-all overflow-hidden">
              <img
                src={currentMeteorologist.avatar}
                alt={currentMeteorologist.name}
                className="w-full h-full object-cover select-none animate-pulse-soft"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="flex-grow min-w-0">
            <h3 className="text-base md:text-lg font-black text-art-brown leading-tight flex items-center gap-2 truncate">
              {currentMeteorologist.name}
            </h3>
            <p className="text-xs font-black text-[#FF8B13] mb-1 italic">{currentMeteorologist.title}</p>
            
            <div className={`inline-flex items-center text-[10px] uppercase font-mono font-extrabold tracking-wider px-2 py-0.5 border-2 rounded-sm ${badge.className}`}>
              {badge.icon}
              {badge.text}
            </div>

            <p className="text-xs text-art-brown/80 mt-2 italic line-clamp-2 md:line-clamp-none font-bold leading-relaxed">
              &ldquo;{currentMeteorologist.bio}&rdquo;
            </p>
          </div>
        </div>

        {/* Anchor Commentary Textbox */}
        <div id="meteorologist-speech" className="mt-5 bg-white border-4 border-art-brown rounded-none p-4 relative shadow-[4px_4px_0px_0px_#3D2B1F]">
          <div className="absolute -top-2 left-6 w-3 h-3 bg-white border-l-4 border-t-4 border-art-brown transform rotate-45" />
          
          <div className="flex items-start gap-2.5">
            <MessageSquare className="w-4 h-4 text-art-orange flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] font-mono font-black text-[#FF8B13] uppercase tracking-wider mb-1">
                LIVE COMMENTARY ({condition.toUpperCase()})
              </p>
              <p className="text-sm text-art-brown font-black leading-relaxed italic">
                {currentMeteorologist.advice[condition]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Funny Indicator Bar at very bottom */}
      <div className="mt-5 pt-3 border-t-2 border-art-brown flex items-center justify-between text-xs font-mono text-art-brown/80 font-bold">
        <span>KNEAD-ING SPEED:</span>
        <span className="font-black text-[#FF8B13] tracking-wide uppercase">
          {currentMeteorologist.temperament === 'extremely-grumpy' ? '0 / min (strike)' : currentMeteorologist.temperament === 'analytical' ? '120 biscuits/min' : '450 biscuits/min'}
        </span>
      </div>

    </div>
  );
}

