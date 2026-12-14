import React, { useState } from 'react';
import { Flame, Quote } from 'lucide-react';
import { Language } from '../types/museum';
import {
  CHIBI_CHARACTERS,
  CULTURAL_HIGHLIGHTS,
  GENERATED_IMAGES,
  UI_COPY,
  VOLCANO_ALERT_LEVELS,
} from '../data/museumData';
import { ChibiFigureAvatar, ChibiMerapiVolcano } from './ChibiIllustrations';

interface CastAndCultureSectionProps {
  language: Language;
}

export const CastAndCultureSection: React.FC<CastAndCultureSectionProps> = ({ language }) => {
  const [activeQuoteId, setActiveQuoteId] = useState<string>('char-mbah');
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [lineupError, setLineupError] = useState(false);

  const currentAlert =
    VOLCANO_ALERT_LEVELS.find((lvl) => lvl.level === selectedLevel) ?? VOLCANO_ALERT_LEVELS[0];

  return (
    <section id="tokoh" className="py-16 lg:py-20 bg-[#F2ECE1]/65 border-b border-[#E4D9C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium uppercase tracking-widest text-[#B44B24] mb-2">
            {UI_COPY.figures.kicker[language]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A17] mb-3">
            {UI_COPY.figures.title[language]}
          </h2>
          <p className="text-base leading-relaxed text-[#4A4039]">
            {UI_COPY.figures.subtitle[language]}
          </p>
        </div>

        {/* Chibi Group Lineup Banner */}
        <figure className="bg-white rounded-xl border border-[#E4D9C8] p-3 sm:p-4 mb-10">
          <div className="rounded-lg overflow-hidden bg-[#FAF7F0] aspect-[16/7] max-h-[380px] w-full flex items-center justify-center">
            {!lineupError ? (
              <img
                src={GENERATED_IMAGES.chibiLineup}
                alt={UI_COPY.figures.lineupCaption[language]}
                referrerPolicy="no-referrer"
                onError={() => setLineupError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-6 p-6">
                <ChibiFigureAvatar roleId="mbah" />
                <ChibiFigureAvatar roleId="sultan" />
                <ChibiFigureAvatar roleId="sar" />
                <ChibiFigureAvatar roleId="guide" />
              </div>
            )}
          </div>
          <figcaption className="mt-3 text-xs font-serif italic text-[#6B5E53]">
            {UI_COPY.figures.lineupCaption[language]}
          </figcaption>
        </figure>

        {/* 4 Chibi Character Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {CHIBI_CHARACTERS.map((char) => {
            const isQuoteOpen = activeQuoteId === char.id;
            return (
              <article
                key={char.id}
                className="bg-white rounded-xl border border-[#E4D9C8] p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex justify-center mb-4">
                    <ChibiFigureAvatar roleId={char.roleId} />
                  </div>
                  <p className="text-xs text-[#6B5E53] tabular-nums mb-1">{char.years}</p>
                  <h3 className="font-serif text-xl font-semibold text-[#1F1A17] mb-1">
                    {char.name}
                  </h3>
                  <p className="text-xs font-medium text-[#9A6B2F] mb-3">
                    {char.title[language]}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4A4039] mb-4">
                    {char.description[language]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E4D9C8] space-y-3">
                  <p className="text-xs text-[#6B5E53]">
                    {char.culturalItem[language]}
                  </p>

                  {isQuoteOpen ? (
                    <div className="bg-[#FAF7F0] rounded-lg p-3 text-xs italic text-[#2D2520] leading-relaxed border border-[#E4D9C8]">
                      {char.quote[language]}
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setActiveQuoteId(isQuoteOpen ? '' : char.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border border-[#E4D9C8] bg-[#FAF7F0] text-xs font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Quote className="w-3.5 h-3.5 text-[#B44B24]" aria-hidden="true" />
                    <span>
                      {isQuoteOpen
                        ? language === 'id'
                          ? 'Tutup Pesan'
                          : 'Hide Note'
                        : language === 'id'
                          ? 'Lihat Pesan Tokoh'
                          : 'Read Figure Quote'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Chibi Volcano Alert Explorer */}
        <div className="bg-white rounded-xl border border-[#E4D9C8] p-6 sm:p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <ChibiMerapiVolcano expression={currentAlert.expression} />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] mb-2">
                  {UI_COPY.figures.volcanoTitle[language]}
                </h3>
                <p className="text-sm text-[#4A4039] leading-relaxed">
                  {UI_COPY.figures.volcanoSubtitle[language]}
                </p>
              </div>

              {/* Segmented Level Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-[#F2ECE1] rounded-xl border border-[#E4D9C8]">
                {VOLCANO_ALERT_LEVELS.map((lvl) => {
                  const active = lvl.level === selectedLevel;
                  return (
                    <button
                      key={lvl.level}
                      type="button"
                      onClick={() => setSelectedLevel(lvl.level)}
                      className={`px-3 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'bg-white text-[#1F1A17] shadow-sm border border-[#E4D9C8]'
                          : 'text-[#5A4E46] hover:text-[#1F1A17]'
                      }`}
                    >
                      {language === 'id' ? lvl.nameId.split(' — ')[1] : lvl.nameEn.split(' — ')[1]} ({lvl.level})
                    </button>
                  );
                })}
              </div>

              {/* Level Readout */}
              <div className="bg-[#FAF7F0] rounded-xl border border-[#E4D9C8] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Flame className={`w-4 h-4 ${currentAlert.colorClass}`} aria-hidden="true" />
                    <span className={`font-serif text-lg font-semibold ${currentAlert.colorClass}`}>
                      {language === 'id' ? currentAlert.nameId : currentAlert.nameEn}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#5A4E46] tabular-nums">
                    {language === 'id' ? 'Radius Bahaya' : 'Hazard Radius'}: {currentAlert.radiusKm}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#2D2520]">
                  {currentAlert.description[language]}
                </p>
                <p className="text-xs leading-relaxed text-[#5A4E46] pt-2 border-t border-[#E4D9C8]">
                  <strong className="font-semibold text-[#1F1A17]">
                    {language === 'id' ? 'Langkah Keselamatan: ' : 'Safety Action: '}
                  </strong>
                  {currentAlert.action[language]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Javanese Cultural Elements Strip */}
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] mb-5">
            {UI_COPY.figures.cultureTitle[language]}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CULTURAL_HIGHLIGHTS.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-[#E4D9C8] p-6">
                <p className="text-xs text-[#9A6B2F] mb-1.5">{item.subtitle[language]}</p>
                <h4 className="font-serif text-lg font-semibold text-[#1F1A17] mb-2.5">
                  {item.title[language]}
                </h4>
                <p className="text-sm leading-relaxed text-[#4A4039]">
                  {item.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
