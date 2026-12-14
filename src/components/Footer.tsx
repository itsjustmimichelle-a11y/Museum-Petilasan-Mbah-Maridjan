import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types/museum';
import { UI_COPY } from '../data/museumData';

interface FooterProps {
  language: Language;
  onOpenSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenSettings }) => {
  return (
    <footer className="bg-[#F2ECE1] border-t border-[#E4D9C8]">
      <div className="h-3 bg-batik-parang-band border-b border-[#E4D9C8]" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-serif text-lg font-semibold text-[#1F1A17]">
            {UI_COPY.brandTitle[language]}
          </p>
          <p className="text-xs text-[#5A4E46]">
            {language === 'id'
              ? 'Dusun Kinahrejo, Umbulharjo, Cangkringan, Sleman, DI Yogyakarta 55583'
              : 'Kinahrejo Hamlet, Umbulharjo, Cangkringan, Sleman, Yogyakarta 55583'}
          </p>
          <p className="text-xs text-[#6B5E53] tabular-nums">
            {language === 'id'
              ? 'Buka Setiap Hari 07:00 – 17:00 WIB · Arsip Edukasi & Budaya Merapi'
              : 'Open Daily 07:00 – 17:00 WIB · Merapi Educational & Cultural Archive'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a href="#sejarah" className="text-[#4A4039] hover:text-[#B44B24] transition-colors">
            {UI_COPY.nav.history[language]}
          </a>
          <a href="#galeri" className="text-[#4A4039] hover:text-[#B44B24] transition-colors">
            {UI_COPY.nav.gallery[language]}
          </a>
          <a href="#peta" className="text-[#4A4039] hover:text-[#B44B24] transition-colors">
            {UI_COPY.nav.map[language]}
          </a>
          <a href="#pemandu" className="text-[#4A4039] hover:text-[#B44B24] transition-colors">
            {UI_COPY.nav.guide[language]}
          </a>
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#D4C6B0] bg-white text-[#1F1A17] font-medium hover:bg-[#FAF7F0] transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#B44B24]" aria-hidden="true" />
            <span>{language === 'id' ? 'ID / EN · Pengaturan' : 'ID / EN · Settings'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
