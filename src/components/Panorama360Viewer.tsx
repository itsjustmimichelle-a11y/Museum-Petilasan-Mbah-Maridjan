import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRightCircle,
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
  MapPin,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Language, PanoramaHotspot, PanoramaLocation } from '../types/museum';
import { PANORAMA_LOCATIONS } from '../data/panoramaData';
import { Panorama360Scene } from './Panorama360Scene';
import { ChibiMbahMaridjanMascot } from './ChibiIllustrations';

interface Panorama360ViewerProps {
  language: Language;
  selectedLocationId: string;
  onSelectLocation: (locationId: string) => void;
  onJumpToMapPin: (pinId: string) => void;
  reducedMotion: boolean;
}

const getCompassLabel = (deg: number, language: Language): string => {
  const dirsId = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
  const dirsEn = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'];
  const index = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return language === 'id' ? dirsId[index] : dirsEn[index];
};

export const Panorama360Viewer: React.FC<Panorama360ViewerProps> = ({
  language,
  selectedLocationId,
  onSelectLocation,
  onJumpToMapPin,
  reducedMotion,
}) => {
  const location: PanoramaLocation =
    PANORAMA_LOCATIONS.find((l) => l.id === selectedLocationId) ?? PANORAMA_LOCATIONS[0];

  const [yaw, setYaw] = useState<number>(location.defaultYaw);
  const [zoom, setZoom] = useState<number>(1);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activeHotspot, setActiveHotspot] = useState<PanoramaHotspot | null>(location.hotspots[0] ?? null);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; startYaw: number } | null>(null);

  useEffect(() => {
    setYaw(location.defaultYaw);
    setActiveHotspot(location.hotspots[0] ?? null);
    setZoom(1);
  }, [location.id]);

  useEffect(() => {
    if (!autoRotate || reducedMotion || isDragging) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setYaw((prev) => (prev + dt * 14) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate, reducedMotion, isDragging]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'id' ? 'id-ID' : 'en-US';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const wrappedYaw = ((yaw % 360) + 360) % 360;
  const renderDeg = wrappedYaw < 180 ? wrappedYaw + 360 : wrappedYaw;
  // Track is 8 * zoom * viewportWidth. In track-percent terms, 0..720deg maps to 0..100% of track.
  // Offset needed relative to viewport width: (0.5 - (renderDeg / 90) * zoom) * 100% of viewport width
  const translateTrackPercentOfViewport = 50 - (renderDeg / 90) * 100 * zoom;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setAutoRotate(false);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, startYaw: yaw };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || !viewportRef.current) return;
    const width = viewportRef.current.clientWidth || 800;
    const dx = e.clientX - dragStartRef.current.x;
    const degPerPx = (90 / zoom) / width;
    const nextYaw = (((dragStartRef.current.startYaw - dx * degPerPx) % 360) + 360) % 360;
    setYaw(nextYaw);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const stepYaw = (deltaDeg: number) => {
    setAutoRotate(false);
    setYaw((prev) => (((prev + deltaDeg) % 360) + 360) % 360);
  };

  const handleSelectHotspot = (hs: PanoramaHotspot) => {
    setAutoRotate(false);
    setActiveHotspot(hs);
    setYaw(hs.yaw);
  };

  const handleTeleport = (targetId: string) => {
    stopSpeech();
    setAutoRotate(false);
    onSelectLocation(targetId);
  };

  return (
    <div
      className={
        isExpanded
          ? 'fixed inset-0 z-50 bg-[#1F1A17]/90 backdrop-blur-xs p-3 sm:p-6 flex flex-col justify-center'
          : 'space-y-5'
      }
    >
      <div
        className={`bg-[#FAF7F0] rounded-xl border border-[#D4C6B0] overflow-hidden ${
          isExpanded ? 'max-w-6xl w-full mx-auto max-h-[94vh] flex flex-col' : ''
        }`}
      >
        {/* Top Location & Compass HUD Bar */}
        <div className="px-4 py-3 bg-white border-b border-[#E4D9C8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F2ECE1] text-[#B44B24] tabular-nums shrink-0">
              360° · {location.code}
            </span>
            <div className="min-w-0">
              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#1F1A17] truncate">
                {location.name[language]}
              </h3>
              <p className="text-xs text-[#6B5E53] font-mono tabular-nums truncate">
                {location.elevation} · {location.coordinates}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Compass Readout */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F0] border border-[#E4D9C8] text-xs font-mono text-[#1F1A17] tabular-nums">
              <Compass className="w-3.5 h-3.5 text-[#B44B24]" aria-hidden="true" />
              <span>{getCompassLabel(wrappedYaw, language)}</span>
              <span className="text-[#6B5E53]">{Math.round(wrappedYaw)}°</span>
            </div>

            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                autoRotate
                  ? 'bg-[#2D5A43] text-white border-[#2D5A43]'
                  : 'bg-white text-[#1F1A17] border-[#D4C6B0] hover:bg-[#F2ECE1]'
              }`}
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{language === 'id' ? 'Putar 360°' : 'Auto-Pan'}</span>
            </button>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(1))))}
              aria-label="Zoom out 360 view"
              className="w-9 h-9 rounded-lg border border-[#D4C6B0] bg-white flex items-center justify-center text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(1))))}
              aria-label="Zoom in 360 view"
              className="w-9 h-9 rounded-lg border border-[#D4C6B0] bg-white flex items-center justify-center text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-label={isExpanded ? 'Exit fullscreen view' : 'Expand 360 view'}
              className="w-9 h-9 rounded-lg border border-[#D4C6B0] bg-white flex items-center justify-center text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Interactive 360° Drag Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full overflow-hidden select-none touch-pan-y bg-[#EAE3D2] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } ${isExpanded ? 'h-[420px] sm:h-[500px]' : 'h-[320px] sm:h-[400px]'}`}
        >
          {/* Seamless Double-Tiled 360° Panoramic Track */}
          <div
            className="absolute top-0 left-0 h-full pointer-events-none"
            style={{
              width: `${800 * zoom}%`,
              transform: `translate3d(${(translateTrackPercentOfViewport / (8 * zoom))}%, 0, 0)`,
              willChange: 'transform',
            }}
          >
            <div className="w-full h-full">
              <Panorama360Scene sceneKey={location.sceneKey} />
            </div>
          </div>

          {/* Interactive Hotspots Mapped to Exact 360° Angles */}
          {location.hotspots.map((hs) => {
            const delta = ((hs.yaw - wrappedYaw + 540) % 360) - 180;
            const leftPercent = 50 + (delta / (90 / zoom)) * 100;
            if (leftPercent < -10 || leftPercent > 110) return null;
            const isSelected = activeHotspot?.id === hs.id;

            return (
              <button
                key={hs.id}
                type="button"
                onClick={() => handleSelectHotspot(hs)}
                style={{ left: `${leftPercent}%`, top: `${hs.yPercent}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border shadow-sm transition-transform cursor-pointer ${
                  isSelected
                    ? 'bg-[#B44B24] text-white border-white scale-105'
                    : 'bg-white/95 text-[#1F1A17] border-[#2D1F18]/25 hover:border-[#B44B24] hover:scale-105'
                }`}
              >
                <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold whitespace-nowrap">
                  {hs.title[language]}
                </span>
              </button>
            );
          })}

          {/* Navigation Portal Arrows to Adjacent 360° Locations */}
          {location.portals.map((portal) => {
            const delta = ((portal.yaw - wrappedYaw + 540) % 360) - 180;
            const leftPercent = 50 + (delta / (90 / zoom)) * 100;
            if (leftPercent < -10 || leftPercent > 110) return null;

            return (
              <button
                key={portal.targetLocationId}
                type="button"
                onClick={() => handleTeleport(portal.targetLocationId)}
                style={{ left: `${leftPercent}%`, top: `${portal.yPercent}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1F1A17]/90 text-[#FAF7F0] border border-[#D5A664] shadow-md hover:bg-[#2D5A43] transition-colors cursor-pointer"
              >
                <ArrowRightCircle className="w-4 h-4 text-[#F2C85B] shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold whitespace-nowrap">
                  {portal.label[language]}
                </span>
              </button>
            );
          })}

          {/* Left / Right Pan Controls */}
          <button
            type="button"
            onClick={() => stepYaw(-35)}
            aria-label="Look left"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 border border-[#D4C6B0] flex items-center justify-center text-[#1F1A17] hover:bg-white shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => stepYaw(35)}
            aria-label="Look right"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 border border-[#D4C6B0] flex items-center justify-center text-[#1F1A17] hover:bg-white shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Subtle Drag Instruction */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none px-3 py-1 rounded-full bg-[#1F1A17]/75 text-[#FAF7F0] text-[11px] font-medium whitespace-nowrap">
            {language === 'id'
              ? 'Geser layar 360° · Klik titik info atau panah pindah lokasi'
              : 'Drag 360° view · Click info pins or portal arrows to move'}
          </div>
        </div>

        {/* Bottom Narration & Hotspot Detail Strip */}
        <div className="p-4 sm:p-5 bg-white border-t border-[#E4D9C8] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 flex items-start gap-4">
            <div className="shrink-0 hidden sm:block">
              <ChibiMbahMaridjanMascot mood="wise" size={76} animated={false} />
            </div>
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A6B2F] font-medium">
                <span>
                  {activeHotspot
                    ? `${activeHotspot.category[language]} · ${Math.round(activeHotspot.yaw)}°`
                    : location.shortName[language]}
                </span>
              </div>
              <h4 className="font-serif text-lg font-semibold text-[#1F1A17]">
                {activeHotspot ? activeHotspot.title[language] : location.name[language]}
              </h4>
              <p className="text-sm leading-relaxed text-[#2D2520]">
                {activeHotspot ? activeHotspot.description[language] : location.mascotGreeting[language]}
              </p>
              {activeHotspot && (
                <p className="text-xs leading-relaxed text-[#5A4E46] pt-1">
                  <strong className="text-[#1F1A17]">
                    {language === 'id' ? 'Fakta Edukasi: ' : 'Educational Fact: '}
                  </strong>
                  {activeHotspot.fact[language]}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-2.5 lg:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) {
                    stopSpeech();
                  } else {
                    const text = activeHotspot
                      ? `${activeHotspot.title[language]}. ${activeHotspot.description[language]} ${activeHotspot.fact[language]}`
                      : location.mascotGreeting[language];
                    speakText(text);
                  }
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg border border-[#D4C6B0] bg-[#FAF7F0] text-xs font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[#B44B24]" />
                    <span>{language === 'id' ? 'Hentikan Suara' : 'Stop Voice'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#2D5A43]" />
                    <span>{language === 'id' ? 'Dengarkan Penjelasan' : 'Listen'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false);
                  onJumpToMapPin(location.relatedMapPinId);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg border border-[#D4C6B0] bg-white text-xs font-medium text-[#1F1A17] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#B44B24]" />
                <span>{language === 'id' ? 'Tandai di Peta' : 'Show on Map'}</span>
              </button>
            </div>

            {/* Hotspot Quick Chips inside active location */}
            <div className="flex flex-wrap gap-1.5 lg:justify-end">
              {location.hotspots.map((hs) => {
                const isSelected = activeHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => handleSelectHotspot(hs)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#B44B24] text-white'
                        : 'bg-[#F2ECE1] text-[#4A4039] hover:bg-[#E4D9C8]'
                    }`}
                  >
                    {hs.title[language]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5-Location Switcher Strip */}
        <div className="px-4 py-3 bg-[#F2ECE1] border-t border-[#E4D9C8] flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-medium text-[#6B5E53] whitespace-nowrap mr-1">
            {language === 'id' ? 'Lokasi 360°:' : '360° Locations:'}
          </span>
          {PANORAMA_LOCATIONS.map((loc) => {
            const active = loc.id === location.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleTeleport(loc.id)}
                className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1F1A17] text-[#FAF7F0]'
                    : 'bg-white text-[#4A4039] border border-[#E4D9C8] hover:border-[#B44B24]'
                }`}
              >
                <span className="font-mono mr-1.5 tabular-nums opacity-75">{loc.code}.</span>
                {loc.shortName[language]}
              </button>
            );
          })}

          {isExpanded && (
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#D4C6B0] text-xs font-medium text-[#1F1A17] hover:bg-[#FAF7F0] shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{language === 'id' ? 'Tutup' : 'Close'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
