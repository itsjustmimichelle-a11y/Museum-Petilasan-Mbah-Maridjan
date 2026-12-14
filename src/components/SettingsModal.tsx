import React from 'react';
import { Globe, Sparkles, Type, Volume2, X } from 'lucide-react';
import { AppSettings } from '../types/museum';
import { UI_COPY } from '../data/museumData';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (next: Partial<AppSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  const lang = settings.language;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1F1A17]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF7F0] rounded-xl border border-[#D4C6B0] max-w-md w-full p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#E4D9C8]">
          <div>
            <h2 id="settings-modal-title" className="font-serif text-xl font-semibold text-[#1F1A17]">
              {UI_COPY.settings.title[lang]}
            </h2>
            <p className="text-xs text-[#6B5E53] mt-1">
              {UI_COPY.settings.subtitle[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-9 h-9 rounded-lg border border-[#D4C6B0] bg-white flex items-center justify-center text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Language Selector (Indonesian / English) */}
          <div className="bg-white rounded-xl border border-[#E4D9C8] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A17] mb-3">
              <Globe className="w-4 h-4 text-[#B44B24]" aria-hidden="true" />
              <span>{UI_COPY.settings.languageLabel[lang]}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F2ECE1] rounded-lg">
              <button
                type="button"
                onClick={() => onUpdateSettings({ language: 'id' })}
                className={`py-2 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  settings.language === 'id'
                    ? 'bg-white text-[#1F1A17] shadow-xs border border-[#E4D9C8]'
                    : 'text-[#5A4E46] hover:text-[#1F1A17]'
                }`}
              >
                Bahasa Indonesia
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ language: 'en' })}
                className={`py-2 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  settings.language === 'en'
                    ? 'bg-white text-[#1F1A17] shadow-xs border border-[#E4D9C8]'
                    : 'text-[#5A4E46] hover:text-[#1F1A17]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Voice Narration Toggle */}
          <div className="bg-white rounded-xl border border-[#E4D9C8] p-4 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A17]">
                <Volume2 className="w-4 h-4 text-[#2D5A43]" aria-hidden="true" />
                <span>{UI_COPY.settings.voiceLabel[lang]}</span>
              </div>
              <p className="text-xs text-[#6B5E53] mt-1">{UI_COPY.settings.voiceHint[lang]}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.voiceEnabled}
              onClick={() => onUpdateSettings({ voiceEnabled: !settings.voiceEnabled })}
              className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 cursor-pointer ${
                settings.voiceEnabled ? 'bg-[#2D5A43]' : 'bg-[#D4C6B0]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.voiceEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reading Text Size */}
          <div className="bg-white rounded-xl border border-[#E4D9C8] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A17] mb-3">
              <Type className="w-4 h-4 text-[#9A6B2F]" aria-hidden="true" />
              <span>{UI_COPY.settings.textSizeLabel[lang]}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F2ECE1] rounded-lg">
              <button
                type="button"
                onClick={() => onUpdateSettings({ textSize: 'normal' })}
                className={`py-2 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  settings.textSize === 'normal'
                    ? 'bg-white text-[#1F1A17] shadow-xs border border-[#E4D9C8]'
                    : 'text-[#5A4E46] hover:text-[#1F1A17]'
                }`}
              >
                {lang === 'id' ? 'Standar' : 'Standard'}
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ textSize: 'large' })}
                className={`py-2 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  settings.textSize === 'large'
                    ? 'bg-white text-[#1F1A17] shadow-xs border border-[#E4D9C8]'
                    : 'text-[#5A4E46] hover:text-[#1F1A17]'
                }`}
              >
                {lang === 'id' ? 'Lebih Besar' : 'Large'}
              </button>
            </div>
          </div>

          {/* Reduced Motion */}
          <div className="bg-white rounded-xl border border-[#E4D9C8] p-4 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1A17]">
                <Sparkles className="w-4 h-4 text-[#9A6B2F]" aria-hidden="true" />
                <span>{UI_COPY.settings.motionLabel[lang]}</span>
              </div>
              <p className="text-xs text-[#6B5E53] mt-1">{UI_COPY.settings.motionHint[lang]}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.reducedMotion}
              onClick={() => onUpdateSettings({ reducedMotion: !settings.reducedMotion })}
              className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 cursor-pointer ${
                settings.reducedMotion ? 'bg-[#1F1A17]' : 'bg-[#D4C6B0]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.reducedMotion ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-2.5 min-h-[44px] rounded-lg bg-[#1F1A17] text-[#FAF7F0] text-sm font-semibold hover:bg-[#3A302A] transition-colors cursor-pointer"
        >
          {UI_COPY.settings.closeBtn[lang]}
        </button>
      </div>
    </div>
  );
};
