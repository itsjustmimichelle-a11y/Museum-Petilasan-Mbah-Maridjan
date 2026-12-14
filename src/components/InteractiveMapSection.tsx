import React, { useState } from 'react';
import {
  Compass,
  ExternalLink,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { Language, MapLayer, MapLocationPin } from '../types/museum';
import { ACCESS_ROUTES, MAP_LOCATIONS, UI_COPY } from '../data/museumData';

interface InteractiveMapSectionProps {
  language: Language;
  selectedPinId: string;
  onSelectPin: (pinId: string) => void;
  onEnter360Location: (pinId: string, tourStopIndex: number) => void;
}

export const InteractiveMapSection: React.FC<InteractiveMapSectionProps> = ({
  language,
  selectedPinId,
  onSelectPin,
  onEnter360Location,
}) => {
  const [activeLayer, setActiveLayer] = useState<'all' | MapLayer>('all');
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const visiblePins =
    activeLayer === 'all'
      ? MAP_LOCATIONS
      : MAP_LOCATIONS.filter((p) => p.layer === activeLayer);

  const selectedPin: MapLocationPin =
    MAP_LOCATIONS.find((p) => p.id === selectedPinId) ?? MAP_LOCATIONS[0];

  const handlePinClick = (pin: MapLocationPin) => {
    onSelectPin(pin.id);
  };

  const handleZoomIn = () => setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.2).toFixed(2))));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    onSelectPin('pin-pendopo');
  };

  const layerColor = (layer: MapLayer) => {
    if (layer === 'museum') return '#B44B24';
    if (layer === 'lavatour') return '#9A6B2F';
    return '#2D5A43';
  };

  return (
    <section id="peta" className="py-16 lg:py-20 bg-[#F2ECE1]/65 border-b border-[#E4D9C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#B44B24] mb-2">
            {UI_COPY.map.kicker[language]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A17] mb-3">
            {UI_COPY.map.title[language]}
          </h2>
          <p className="text-base leading-relaxed text-[#4A4039]">
            {UI_COPY.map.subtitle[language]}
          </p>
        </div>

        {/* Layer Controls & Zoom Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-xl border border-[#E4D9C8]">
            {(['all', 'museum', 'lavatour', 'mitigation'] as const).map((layerKey) => {
              const active = activeLayer === layerKey;
              return (
                <button
                  key={layerKey}
                  type="button"
                  onClick={() => setActiveLayer(layerKey)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1F1A17] text-[#FAF7F0]'
                      : 'text-[#5A4E46] hover:text-[#1F1A17] hover:bg-[#FAF7F0]'
                  }`}
                >
                  {UI_COPY.map.layers[layerKey][language]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 bg-white rounded-xl border border-[#E4D9C8] p-1">
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono text-[#5A4E46] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset map view"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer border-l border-[#E4D9C8]"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Map Grid: Interactive Chibi Map + Inspector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
          {/* Interactive Illustrated Map Viewport */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-[#E4D9C8] p-3 flex flex-col">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] rounded-lg overflow-hidden bg-[#F5F1E6] border border-[#E4D9C8]">
              <svg
                viewBox="0 0 1000 620"
                className="w-full h-full select-none"
                role="img"
                aria-label="Interactive Map of Museum Petilasan Mbah Maridjan and Mount Merapi"
              >
                <g
                  transform={`translate(${500 + pan.x}, ${310 + pan.y}) scale(${zoom}) translate(-500, -310)`}
                  style={{ transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                >
                  {/* Background Land */}
                  <rect x="0" y="0" width="1000" height="620" fill="#F4EFE2" />

                  {/* Subtle Topographic Rings around Merapi Summit (525, 115) */}
                  <ellipse cx="525" cy="115" rx="420" ry="260" fill="none" stroke="#DFD5C3" strokeWidth="1.5" strokeDasharray="6 6" />
                  <ellipse cx="525" cy="115" rx="310" ry="185" fill="none" stroke="#D5C8B2" strokeWidth="1.5" />
                  <ellipse cx="525" cy="115" rx="205" ry="120" fill="#EAE3D2" stroke="#CBBCA4" strokeWidth="1.5" />

                  {/* Hazard Radius Ring (5km indicative zone) */}
                  <circle
                    cx="525"
                    cy="115"
                    r="230"
                    fill="none"
                    stroke="#B44B24"
                    strokeWidth="1.5"
                    strokeDasharray="8 6"
                    opacity={activeLayer === 'all' || activeLayer === 'mitigation' ? 0.55 : 0.15}
                  />

                  {/* Green Slope Vegetation */}
                  <path
                    d="M40 440C160 350 280 310 420 330C560 350 740 310 950 420V620H40Z"
                    fill="#E3EBDD"
                  />

                  {/* Kaligendol River / Lava Channel */}
                  <path
                    d="M545 155C590 245 635 330 660 445C680 530 720 580 760 615"
                    fill="none"
                    stroke="#C5D4D8"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M545 155C590 245 635 330 660 445C680 530 720 580 760 615"
                    fill="none"
                    stroke="#8BA9B0"
                    strokeWidth="3"
                    strokeDasharray="10 8"
                  />

                  {/* Jeep Lava Tour Route */}
                  <path
                    d="M245 535C295 495 320 470 410 415C505 425 585 435 645 440C710 420 740 355 745 285"
                    fill="none"
                    stroke="#9A6B2F"
                    strokeWidth="4"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                    opacity={activeLayer === 'all' || activeLayer === 'lavatour' ? 0.9 : 0.25}
                  />

                  {/* Stone Walking Path inside Museum */}
                  <path
                    d="M245 535L315 455L410 415L475 350"
                    fill="none"
                    stroke="#B44B24"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    opacity={activeLayer === 'all' || activeLayer === 'museum' ? 0.85 : 0.25}
                  />

                  {/* Cute Chibi Mount Merapi Volcano Drawing at (525, 115) */}
                  <g transform="translate(425, 36)">
                    {/* Steam Puffs */}
                    <circle cx="100" cy="14" r="10" fill="#FFFFFF" stroke="#8C7E71" strokeWidth="1.4" />
                    <circle cx="116" cy="5" r="8" fill="#FFFFFF" stroke="#8C7E71" strokeWidth="1.4" />
                    <circle cx="88" cy="4" r="6" fill="#FFFFFF" stroke="#8C7E71" strokeWidth="1.4" />
                    {/* Cone */}
                    <path d="M18 118L84 30C90 24 110 24 116 30L182 118H18Z" fill="#729674" stroke="#2D1F18" strokeWidth="2.2" strokeLinejoin="round" />
                    <path d="M62 60L84 30C90 24 110 24 116 30L138 60C120 67 110 62 100 68C90 62 80 67 62 60Z" fill="#A9998A" stroke="#2D1F18" strokeWidth="1.8" />
                    {/* Cute Face */}
                    <circle cx="88" cy="84" r="3" fill="#2D1F18" />
                    <circle cx="112" cy="84" r="3" fill="#2D1F18" />
                    <path d="M95 90C98 94 102 94 105 90" stroke="#2D1F18" strokeWidth="2" strokeLinecap="round" />
                  </g>

                  {/* Cute Pine Tree Clusters */}
                  {[
                    [150, 360],
                    [178, 376],
                    [135, 392],
                    [365, 315],
                    [392, 304],
                    [565, 330],
                    [825, 370],
                    [855, 390],
                    [190, 560],
                  ].map(([tx, ty], i) => (
                    <g key={i} transform={`translate(${tx}, ${ty})`}>
                      <path d="M0 0L10 -22L20 0Z" fill="#2D5A43" stroke="#1E3B2C" strokeWidth="1.3" />
                      <rect x="8.5" y="0" width="3" height="6" fill="#5A3921" />
                    </g>
                  ))}

                  {/* Compass Rose (Top Left) */}
                  <g transform="translate(68, 68)">
                    <circle cx="0" cy="0" r="28" fill="#FAF7F0" stroke="#CBBCA4" strokeWidth="1.5" />
                    <path d="M0 -20L5 -4L0 -7L-5 -4Z" fill="#B44B24" />
                    <path d="M0 20L5 4L0 7L-5 4Z" fill="#8C7E71" />
                    <text x="0" y="-23" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1F1A17">
                      U / N
                    </text>
                  </g>

                  {/* Map Scale Bar (Bottom Left) */}
                  <g transform="translate(46, 578)">
                    <rect x="0" y="-18" width="160" height="28" rx="6" fill="#FAF7F0" stroke="#D4C6B0" strokeWidth="1" />
                    <path d="M14 0H94M14 -4V4M94 -4V4" stroke="#1F1A17" strokeWidth="1.6" />
                    <text x="104" y="3" fontSize="10" fontFamily="monospace" fill="#4A4039">
                      ~1 km
                    </text>
                  </g>

                  {/* Clickable Location Pins */}
                  {visiblePins.map((pin) => {
                    const isSelected = pin.id === selectedPin.id;
                    const pinColor = layerColor(pin.layer);
                    return (
                      <g
                        key={pin.id}
                        transform={`translate(${pin.x}, ${pin.y})`}
                        onClick={() => handlePinClick(pin)}
                        style={{ cursor: 'pointer' }}
                        role="button"
                        tabIndex={0}
                        aria-label={pin.name[language]}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handlePinClick(pin);
                          }
                        }}
                      >
                        {/* Selection Ring */}
                        {isSelected && (
                          <circle cx="0" cy="-16" r="27" fill={pinColor} opacity="0.18" stroke={pinColor} strokeWidth="2" />
                        )}

                        {/* Pin Drop Marker */}
                        <path
                          d="M0 4C0 4 -17 -10 -17 -22C-17 -31.5 -9.5 -39 0 -39C9.5 -39 17 -31.5 17 -22C17 -10 0 4 0 4Z"
                          fill={isSelected ? pinColor : '#FFFFFF'}
                          stroke={isSelected ? '#1F1A17' : pinColor}
                          strokeWidth="2.4"
                        />
                        <text
                          x="0"
                          y="-18"
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="700"
                          fontFamily="monospace"
                          fill={isSelected ? '#FFFFFF' : '#1F1A17'}
                        >
                          {pin.code}
                        </text>

                        {/* Clean Label Pill below Pin */}
                        <rect
                          x="-64"
                          y="10"
                          width="128"
                          height="22"
                          rx="6"
                          fill={isSelected ? '#1F1A17' : '#FAF7F0'}
                          stroke={isSelected ? '#1F1A17' : '#D4C6B0'}
                          strokeWidth="1.2"
                        />
                        <text
                          x="0"
                          y="25"
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill={isSelected ? '#FAF7F0' : '#1F1A17'}
                        >
                          {pin.shortLabel[language]}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* Map Legend Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-2 pt-3 text-xs text-[#5A4E46]">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#B44B24]" aria-hidden="true" />
                  {UI_COPY.map.layers.museum[language]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#9A6B2F]" aria-hidden="true" />
                  {UI_COPY.map.layers.lavatour[language]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#2D5A43]" aria-hidden="true" />
                  {UI_COPY.map.layers.mitigation[language]}
                </span>
              </div>
              <span className="font-mono tabular-nums text-[#6B5E53]">
                7°35&apos;00&quot;S · 110°26&apos;51&quot;E
              </span>
            </div>
          </div>

          {/* Right Location Detail Inspector */}
          <aside className="lg:col-span-4 bg-white rounded-xl border border-[#E4D9C8] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E4D9C8]">
                <span className="text-xs font-mono text-[#B44B24] font-semibold tabular-nums">
                  PIN {selectedPin.code} · {selectedPin.elevation}
                </span>
                <span className="text-xs font-mono text-[#6B5E53] tabular-nums">
                  {selectedPin.distanceFromPendopo}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] mb-3">
                {selectedPin.name[language]}
              </h3>

              <p className="text-sm leading-relaxed text-[#2D2520] mb-4">
                {selectedPin.description[language]}
              </p>

              <div className="bg-[#FAF7F0] rounded-lg border border-[#E4D9C8] p-4 mb-5">
                <p className="text-xs uppercase tracking-wider text-[#9A6B2F] font-semibold mb-1">
                  {language === 'id' ? 'Catatan Edukasi' : 'Educational Note'}
                </p>
                <p className="text-xs leading-relaxed text-[#4A4039]">
                  {selectedPin.educationalTip[language]}
                </p>
              </div>

              {/* Quick Pin Selector List */}
              <div className="space-y-1.5 mb-5">
                <p className="text-xs uppercase tracking-wider text-[#6B5E53] mb-2">
                  {language === 'id' ? 'Daftar Titik Lokasi' : 'Site Landmarks'}
                </p>
                <div className="grid grid-cols-1 gap-1.5 max-h-[175px] overflow-y-auto pr-1">
                  {MAP_LOCATIONS.map((pin) => {
                    const active = pin.id === selectedPin.id;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => handlePinClick(pin)}
                        className={`text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1F1A17] text-[#FAF7F0]'
                            : 'bg-[#FAF7F0] text-[#4A4039] hover:bg-[#F2ECE1]'
                        }`}
                      >
                        <span className="truncate">
                          <span className="font-mono mr-1.5 tabular-nums">{pin.code}.</span>
                          {pin.shortLabel[language]}
                        </span>
                        <span className="font-mono text-[11px] opacity-75 shrink-0 tabular-nums">
                          {pin.elevation}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#E4D9C8]">
              <button
                type="button"
                onClick={() => onEnter360Location(selectedPin.id, selectedPin.tourStopIndex)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#B44B24] text-white text-xs sm:text-sm font-semibold hover:bg-[#993D1B] transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.map.guideHereBtn[language]}</span>
              </button>

              <a
                href="https://www.google.com/maps?q=-7.5835,110.4475"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#D4C6B0] bg-white text-[#1F1A17] text-xs sm:text-sm font-medium hover:bg-[#FAF7F0] transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#2D5A43] shrink-0" aria-hidden="true" />
                <span>{UI_COPY.map.openGoogleMaps[language]}</span>
              </a>
            </div>
          </aside>
        </div>

        {/* Access Routes Table from Yogyakarta */}
        <div className="bg-white rounded-xl border border-[#E4D9C8] p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <Navigation className="w-4 h-4 text-[#B44B24]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[#1F1A17]">
              {UI_COPY.map.routesTitle[language]}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E4D9C8] text-xs uppercase tracking-wider text-[#6B5E53]">
                  <th className="py-3 pr-4 font-medium">
                    {language === 'id' ? 'Titik Keberangkatan' : 'Starting Point'}
                  </th>
                  <th className="py-3 pr-4 font-medium">
                    {language === 'id' ? 'Jarak' : 'Distance'}
                  </th>
                  <th className="py-3 pr-4 font-medium">
                    {language === 'id' ? 'Estimasi Waktu' : 'Travel Time'}
                  </th>
                  <th className="py-3 font-medium">
                    {language === 'id' ? 'Rute Utama' : 'Primary Route'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2ECE1]">
                {ACCESS_ROUTES.map((r, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF7F0]/70">
                    <td className="py-3 pr-4 font-medium text-[#1F1A17]">
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                        {r.origin[language]}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#2D2520] tabular-nums whitespace-nowrap">
                      {r.distance}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#2D2520] tabular-nums whitespace-nowrap">
                      {r.duration}
                    </td>
                    <td className="py-3 text-xs text-[#5A4E46]">{r.route[language]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
