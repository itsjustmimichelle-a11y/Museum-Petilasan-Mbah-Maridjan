/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppSettings } from './types/museum';
import { UI_COPY } from './data/museumData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { CastAndCultureSection } from './components/CastAndCultureSection';
import { GallerySection } from './components/GallerySection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { GuideTab, VirtualGuideSection } from './components/VirtualGuideSection';
import { SettingsModal } from './components/SettingsModal';
import { Footer } from './components/Footer';
import { ChibiMbahMaridjanMascot } from './components/ChibiIllustrations';

const PIN_TO_PANORAMA: Record<string, string> = {
  'pin-pendopo': 'pano-pendopo',
  'pin-relics': 'pano-artefak',
  'pin-mosque': 'pano-masjid',
  'pin-jeep': 'pano-pendopo',
  'pin-stone': 'pano-kaliadem',
  'pin-bunker': 'pano-kaliadem',
  'pin-volcano': 'pano-srimanganti',
};

export default function App() {
  const [settings, setSettings] = useState<AppSettings>({
    language: 'id',
    voiceEnabled: false,
    textSize: 'normal',
    reducedMotion: false,
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedPinId, setSelectedPinId] = useState('pin-pendopo');
  const [guideTab, setGuideTab] = useState<GuideTab>('panorama');
  const [panoramaLocationId, setPanoramaLocationId] = useState('pano-pendopo');
  const [tourIndex, setTourIndex] = useState(0);
  const [selectedTopicId, setSelectedTopicId] = useState('topic-juru-kunci');

  useEffect(() => {
    document.documentElement.lang = settings.language;
    document.title =
      settings.language === 'id'
        ? 'Museum Petilasan Mbah Maridjan — Kinahrejo, Merapi'
        : 'Mbah Maridjan Memorial Museum — Kinahrejo, Merapi';
  }, [settings.language]);

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: settings.reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleStartVirtualTour = () => {
    setGuideTab('panorama');
    scrollToSection('pemandu');
  };

  const handleAskTopicFromHistory = (topicId: string) => {
    setSelectedTopicId(topicId);
    setGuideTab('qa');
    scrollToSection('pemandu');
  };

  const handleEnter360FromMap = (pinId: string, stopIdx: number) => {
    setTourIndex(stopIdx);
    setPanoramaLocationId(PIN_TO_PANORAMA[pinId] ?? 'pano-pendopo');
    setGuideTab('panorama');
    scrollToSection('pemandu');
  };

  const handleJumpToMapPin = (pinId: string) => {
    setSelectedPinId(pinId);
    scrollToSection('peta');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#1F1A17]">
      <Header language={settings.language} onOpenSettings={() => setIsSettingsOpen(true)} />

      <main className="flex-1">
        <HeroSection
          language={settings.language}
          onStartVirtualTour={handleStartVirtualTour}
        />

        <HistorySection
          language={settings.language}
          textSize={settings.textSize}
          onAskTopic={handleAskTopicFromHistory}
        />

        <CastAndCultureSection language={settings.language} />

        <GallerySection language={settings.language} />

        <InteractiveMapSection
          language={settings.language}
          selectedPinId={selectedPinId}
          onSelectPin={setSelectedPinId}
          onEnter360Location={handleEnter360FromMap}
        />

        <VirtualGuideSection
          language={settings.language}
          voiceEnabled={settings.voiceEnabled}
          reducedMotion={settings.reducedMotion}
          activeTab={guideTab}
          onTabChange={setGuideTab}
          panoramaLocationId={panoramaLocationId}
          onPanoramaLocationChange={setPanoramaLocationId}
          tourIndex={tourIndex}
          onTourIndexChange={setTourIndex}
          selectedTopicId={selectedTopicId}
          onSelectTopic={setSelectedTopicId}
          onJumpToMapPin={handleJumpToMapPin}
        />
      </main>

      <Footer
        language={settings.language}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Compact Floating Mbah Maridjan Guide Shortcut */}
      <button
        type="button"
        onClick={handleStartVirtualTour}
        aria-label={UI_COPY.guide.floatingLabel[settings.language]}
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-white border border-[#D4C6B0] shadow-md hover:border-[#B44B24] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24]"
      >
        <ChibiMbahMaridjanMascot mood="greeting" size={38} animated={false} />
        <span className="text-xs font-semibold text-[#1F1A17] whitespace-nowrap">
          {UI_COPY.guide.floatingLabel[settings.language]}
        </span>
      </button>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />
    </div>
  );
}
