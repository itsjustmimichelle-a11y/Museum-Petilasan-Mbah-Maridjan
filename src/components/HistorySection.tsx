import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Language } from '../types/museum';
import { TIMELINE_EVENTS, UI_COPY } from '../data/museumData';
import { GununganDivider } from './ChibiIllustrations';

interface HistorySectionProps {
  language: Language;
  textSize: 'normal' | 'large';
  onAskTopic: (topicId: string) => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ language, textSize, onAskTopic }) => {
  const [selectedEventId, setSelectedEventId] = useState<string>(TIMELINE_EVENTS[2].id);
  const activeEvent = TIMELINE_EVENTS.find((ev) => ev.id === selectedEventId) ?? TIMELINE_EVENTS[0];

  const proseSizeClass = textSize === 'large' ? 'text-[17px] leading-[1.8]' : 'text-[15.5px] leading-[1.75]';

  return (
    <section id="sejarah" className="py-16 lg:py-20 bg-[#FAF7F0] border-b border-[#E4D9C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium uppercase tracking-widest text-[#B44B24] mb-2">
            {UI_COPY.history.kicker[language]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
            {UI_COPY.history.title[language]}
          </h2>
        </div>

        {/* Editorial Narrative + Pull Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-7 space-y-5 max-w-prose">
            <p
              className={`${proseSizeClass} text-[#2D2520] first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#B44B24]`}
            >
              {UI_COPY.history.leadParagraph[language]}
            </p>
            <p className={`${proseSizeClass} text-[#4A4039]`}>
              {UI_COPY.history.secondParagraph[language]}
            </p>
          </div>

          <aside className="lg:col-span-5 flex flex-col justify-center">
            <blockquote className="py-6 border-y border-[#D4C6B0]">
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#1F1A17] mb-3">
                {UI_COPY.history.pullQuote[language]}
              </p>
              <footer className="text-xs uppercase tracking-wider text-[#6B5E53]">
                {UI_COPY.history.pullQuoteCite[language]}
              </footer>
            </blockquote>
          </aside>
        </div>

        <GununganDivider className="my-10" />

        {/* Interactive Historical Timeline */}
        <div>
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F2ECE1] rounded-xl border border-[#E4D9C8] mb-6" role="tablist" aria-label="Historical Timeline">
            {TIMELINE_EVENTS.map((ev) => {
              const isSelected = ev.id === activeEvent.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedEventId(ev.id)}
                  className={`px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24] ${
                    isSelected
                      ? 'bg-white text-[#1F1A17] shadow-sm border border-[#E4D9C8]'
                      : 'text-[#5A4E46] hover:text-[#1F1A17]'
                  }`}
                >
                  {ev.year}
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-xl border border-[#E4D9C8] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#E4D9C8] pb-4 lg:pb-0 lg:pr-6">
              <span className="text-xs uppercase tracking-widest text-[#9A6B2F] mb-1">
                {activeEvent.eraLabel[language]}
              </span>
              <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#B44B24] tabular-nums">
                {activeEvent.year}
              </span>
              <span className="text-xs text-[#6B5E53] mt-2">
                {activeEvent.location[language]}
              </span>
            </div>

            <div className="lg:col-span-9 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] mb-2">
                  {activeEvent.title[language]}
                </h3>
                <p className={`${proseSizeClass} text-[#2D2520] mb-3`}>
                  {activeEvent.summary[language]}
                </p>
                <p className="text-sm leading-relaxed text-[#5A4E46]">
                  {activeEvent.detail[language]}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onAskTopic(activeEvent.tourTopicId)}
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#F2ECE1] text-[#1F1A17] text-sm font-medium hover:bg-[#E7DEC9] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24]"
                >
                  <MessageCircle className="w-4 h-4 text-[#B44B24]" aria-hidden="true" />
                  <span>{UI_COPY.history.askAboutEra[language]}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
