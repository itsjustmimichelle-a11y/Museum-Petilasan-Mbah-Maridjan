import React, { useState } from 'react';
import { Menu, Settings, X } from 'lucide-react';
import { Language } from '../types/museum';
import { UI_COPY } from '../data/museumData';

interface HeaderProps {
  language: Language;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({ language, onOpenSettings }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#sejarah', label: UI_COPY.nav.history[language] },
    { href: '#tokoh', label: UI_COPY.nav.figures[language] },
    { href: '#galeri', label: UI_COPY.nav.gallery[language] },
    { href: '#peta', label: UI_COPY.nav.map[language] },
    { href: '#pemandu', label: UI_COPY.nav.guide[language] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-sm border-b border-[#E4D9C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#"
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#1F1A17] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24] rounded"
        >
          {UI_COPY.brandTitle[language]}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A4E46]" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#B44B24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24] rounded px-1 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (Settings) + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#1F1A17] text-[#FAF7F0] text-xs sm:text-sm font-medium hover:bg-[#3A302A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44B24]"
          >
            <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.nav.settings[language]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E4D9C8] text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-[#E4D9C8] bg-[#FAF7F0] px-4 py-3 flex flex-col gap-1" aria-label="Mobile Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
