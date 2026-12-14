import React, { useState } from 'react';
import { Compass, MapPin } from 'lucide-react';
import { Language } from '../types/museum';
import { GENERATED_IMAGES, UI_COPY } from '../data/museumData';
import { ChibiMbahMaridjanMascot } from './ChibiIllustrations';

interface HeroSectionProps {
  language: Language;
  onStartVirtualTour: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ language, onStartVirtualTour }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative bg-batik-kawung border-b border-[#E4D9C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Exhibition Marquee Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#FAF7F0]/92 rounded-xl border border-[#E4D9C8] p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#6B5E53] mb-4">
                {UI_COPY.hero.kicker[language]}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] text-[#1F1A17] mb-5">
                {UI_COPY.hero.title[language]}
              </h1>
              <p className="text-base leading-relaxed text-[#4A4039] max-w-prose mb-8">
                {UI_COPY.hero.subtitle[language]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartVirtualTour}
                className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-lg bg-[#B44B24] text-white text-sm font-semibold hover:bg-[#993D1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1A17]"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.hero.primaryCta[language]}</span>
              </button>

              <a
                href="#peta"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#D4C6B0] bg-white text-[#1F1A17] text-sm font-medium hover:bg-[#F2ECE1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24]"
              >
                <MapPin className="w-4 h-4 text-[#2D5A43] shrink-0" aria-hidden="true" />
                <span>{UI_COPY.hero.secondaryCta[language]}</span>
              </a>
            </div>
          </div>

          {/* Right Framed Illustration Column */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col bg-white rounded-xl border border-[#E4D9C8] p-3 sm:p-4">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] rounded-lg overflow-hidden bg-[#F2ECE1]">
                {!imgError ? (
                  <img
                    src={GENERATED_IMAGES.hero}
                    alt={UI_COPY.hero.figureCaption[language]}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full lg:h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F2ECE1] to-[#E4D9C8]">
                    <ChibiMbahMaridjanMascot mood="greeting" size={140} />
                    <p className="font-serif text-sm text-[#1F1A17] mt-2">{UI_COPY.brandTitle[language]}</p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 text-xs font-serif italic text-[#6B5E53]">
                {UI_COPY.hero.figureCaption[language]}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 4-Column Operational Utility Ribbon (full-width below split) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-xl border border-[#E4D9C8] p-4 sm:p-5">
          <div className="sm:border-r sm:border-[#E4D9C8] sm:pr-4">
            <p className="text-xs uppercase tracking-wider text-[#6B5E53] mb-1">
              {UI_COPY.hero.utility.hoursLabel[language]}
            </p>
            <p className="text-sm font-semibold text-[#1F1A17] tabular-nums">
              {UI_COPY.hero.utility.hoursValue[language]}
            </p>
          </div>

          <div className="lg:border-r lg:border-[#E4D9C8] lg:pr-4">
            <p className="text-xs uppercase tracking-wider text-[#6B5E53] mb-1">
              {UI_COPY.hero.utility.ticketLabel[language]}
            </p>
            <p className="text-sm font-semibold text-[#1F1A17] tabular-nums">
              {UI_COPY.hero.utility.ticketValue[language]}
            </p>
          </div>

          <div className="sm:border-r sm:border-[#E4D9C8] sm:pr-4">
            <p className="text-xs uppercase tracking-wider text-[#6B5E53] mb-1">
              {UI_COPY.hero.utility.coordsLabel[language]}
            </p>
            <p className="text-sm font-mono font-medium text-[#1F1A17] tabular-nums">
              {UI_COPY.hero.utility.coordsValue[language]}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#6B5E53] mb-1">
              {UI_COPY.hero.utility.langLabel[language]}
            </p>
            <p className="text-sm font-semibold text-[#2D5A43]">
              {UI_COPY.hero.utility.langValue[language]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
