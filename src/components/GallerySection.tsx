import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryCategory, GalleryItem, Language } from '../types/museum';
import { GALLERY_ITEMS, UI_COPY } from '../data/museumData';
import { GallerySvgPlate } from './ChibiIllustrations';

interface GallerySectionProps {
  language: Language;
}

const CATEGORIES: GalleryCategory[] = ['all', 'relics', 'volcano', 'culture', 'figures'];

export const GallerySection: React.FC<GallerySectionProps> = ({ language }) => {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const handleStepModal = (dir: -1 | 1) => {
    if (filteredItems.length === 0 || selectedIndex === -1) return;
    const nextIdx = (selectedIndex + dir + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
  };

  return (
    <section id="galeri" className="py-16 lg:py-20 bg-[#FAF7F0] border-b border-[#E4D9C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#B44B24] mb-2">
              {UI_COPY.gallery.kicker[language]}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A17] mb-3">
              {UI_COPY.gallery.title[language]}
            </h2>
            <p className="text-base leading-relaxed text-[#4A4039]">
              {UI_COPY.gallery.subtitle[language]}
            </p>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2ECE1] rounded-xl border border-[#E4D9C8] mb-8 w-fit max-w-full">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24] ${
                  active
                    ? 'bg-white text-[#1F1A17] shadow-sm border border-[#E4D9C8]'
                    : 'text-[#5A4E46] hover:text-[#1F1A17]'
                }`}
              >
                {UI_COPY.gallery.filters[cat][language]}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item) => {
            const hasImageError = failedImages[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group text-left bg-white rounded-xl border border-[#E4D9C8] p-3.5 flex flex-col justify-between hover:border-[#B44B24]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24]"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F2ECE1] mb-3.5">
                    {item.imageSrc && !hasImageError ? (
                      <img
                        src={item.imageSrc}
                        alt={item.title[language]}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <GallerySvgPlate plate={item.svgPlate ?? 'artifacts_2010'} />
                    )}
                    <span
                      className="absolute bottom-2 right-2 w-8 h-8 rounded-md bg-white/90 border border-[#E4D9C8] flex items-center justify-center text-[#1F1A17] opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Unboxed Metadata Line */}
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#6B5E53] tabular-nums mb-1.5">
                    <span>{item.accession}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.year}</span>
                  </div>

                  <h3 className="font-serif text-base font-semibold text-[#1F1A17] leading-snug mb-1 group-hover:text-[#B44B24] transition-colors">
                    {item.title[language]}
                  </h3>
                  <p className="text-xs text-[#6B5E53] mb-2">{item.subtitle[language]}</p>
                </div>

                <p className="text-xs leading-relaxed text-[#4A4039] line-clamp-2 pt-2 border-t border-[#F2ECE1]">
                  {item.caption[language]}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Museum Accession Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#1F1A17]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#FAF7F0] rounded-xl border border-[#D4C6B0] max-w-4xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E4D9C8]">
              <div className="text-xs font-mono text-[#6B5E53] tabular-nums">
                {selectedItem.accession} · {selectedItem.location[language]}
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-lg border border-[#D4C6B0] bg-white text-xs font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.gallery.closeModal[language]}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 rounded-lg overflow-hidden bg-[#F2ECE1] border border-[#E4D9C8] aspect-[4/3]">
                {selectedItem.imageSrc && !failedImages[selectedItem.id] ? (
                  <img
                    src={selectedItem.imageSrc}
                    alt={selectedItem.title[language]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <GallerySvgPlate plate={selectedItem.svgPlate ?? 'artifacts_2010'} />
                )}
              </div>

              <div className="md:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <h3 id="gallery-modal-title" className="font-serif text-2xl font-semibold text-[#1F1A17] mb-1.5">
                    {selectedItem.title[language]}
                  </h3>
                  <p className="text-xs text-[#9A6B2F] font-medium mb-4">
                    {selectedItem.subtitle[language]}
                  </p>

                  <p className="text-sm leading-relaxed text-[#2D2520] mb-4">
                    {selectedItem.caption[language]}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5A4E46] pt-4 border-t border-[#E4D9C8]">
                    {selectedItem.curatorialNote[language]}
                  </p>
                </div>

                {/* Accession Metadata Table */}
                <dl className="divide-y divide-[#E4D9C8] border-y border-[#E4D9C8] text-xs">
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B5E53]">{UI_COPY.gallery.accessionLabel[language]}</dt>
                    <dd className="font-mono text-[#1F1A17] tabular-nums">{selectedItem.accession}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B5E53]">{UI_COPY.gallery.yearLabel[language]}</dt>
                    <dd className="font-mono text-[#1F1A17] tabular-nums">{selectedItem.year}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B5E53]">{UI_COPY.gallery.locationLabel[language]}</dt>
                    <dd className="text-[#1F1A17] text-right">{selectedItem.location[language]}</dd>
                  </div>
                </dl>

                {/* Prev / Next Navigation */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleStepModal(-1)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#D4C6B0] bg-white text-xs font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{language === 'id' ? 'Sebelumnya' : 'Previous'}</span>
                  </button>
                  <span className="text-xs font-mono text-[#6B5E53] tabular-nums">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepModal(1)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#D4C6B0] bg-white text-xs font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
                  >
                    <span>{language === 'id' ? 'Berikutnya' : 'Next'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
