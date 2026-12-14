import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  MapPin,
  RotateCcw,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { Language } from '../types/museum';
import { GUIDE_TOPICS, QUIZ_QUESTIONS, TOUR_STOPS, UI_COPY } from '../data/museumData';
import { ChibiMbahMaridjanMascot } from './ChibiIllustrations';
import { Panorama360Viewer } from './Panorama360Viewer';

export type GuideTab = 'panorama' | 'tour' | 'qa' | 'quiz';

interface VirtualGuideSectionProps {
  language: Language;
  voiceEnabled: boolean;
  reducedMotion: boolean;
  activeTab: GuideTab;
  onTabChange: (tab: GuideTab) => void;
  panoramaLocationId: string;
  onPanoramaLocationChange: (locationId: string) => void;
  tourIndex: number;
  onTourIndexChange: (index: number) => void;
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  onJumpToMapPin: (pinId: string) => void;
}

export const VirtualGuideSection: React.FC<VirtualGuideSectionProps> = ({
  language,
  voiceEnabled,
  reducedMotion,
  activeTab,
  onTabChange,
  panoramaLocationId,
  onPanoramaLocationChange,
  tourIndex,
  onTourIndexChange,
  selectedTopicId,
  onSelectTopic,
  onJumpToMapPin,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentStop = TOUR_STOPS[tourIndex] ?? TOUR_STOPS[0];
  const currentTopic = GUIDE_TOPICS.find((t) => t.id === selectedTopicId) ?? GUIDE_TOPICS[0];
  const currentQuiz = QUIZ_QUESTIONS[quizIndex] ?? QUIZ_QUESTIONS[0];

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'id' ? 'id-ID' : 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1.02;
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

  useEffect(() => {
    if (voiceEnabled && activeTab === 'tour') {
      speakText(currentStop.narration[language]);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [tourIndex, language, voiceEnabled, activeTab]);

  const handleSelectQuizOption = (optionIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionIndex);
    if (optionIndex === currentQuiz.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    if (quizIndex + 1 >= QUIZ_QUESTIONS.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    }
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizFinished(false);
  };

  const mascotMood =
    activeTab === 'tour'
      ? currentStop.mood
      : activeTab === 'qa'
        ? currentTopic.mood
        : quizFinished
          ? 'happy'
          : 'wise';

  return (
    <section id="pemandu" className="py-16 lg:py-20 bg-[#FAF7F0] border-b border-[#E4D9C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#B44B24] mb-2">
            {UI_COPY.guide.kicker[language]}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A17] mb-3">
            {UI_COPY.guide.title[language]}
          </h2>
          <p className="text-base leading-relaxed text-[#4A4039]">
            {UI_COPY.guide.subtitle[language]}
          </p>
        </div>

        {/* Main Interactive Studio Box */}
        <div className="bg-white rounded-xl border border-[#E4D9C8] p-5 sm:p-8">
          {/* Tab Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E4D9C8]">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2ECE1] rounded-xl border border-[#E4D9C8]">
              {(['panorama', 'tour', 'qa', 'quiz'] as const).map((tabKey) => {
                const active = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      onTabChange(tabKey);
                    }}
                    className={`px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#1F1A17] shadow-sm border border-[#E4D9C8]'
                        : 'text-[#5A4E46] hover:text-[#1F1A17]'
                    }`}
                  >
                    {UI_COPY.guide.tabs[tabKey][language]}
                  </button>
                );
              })}
            </div>

            {activeTab !== 'quiz' && activeTab !== 'panorama' && (
              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) {
                    stopSpeech();
                  } else {
                    const textToRead =
                      activeTab === 'tour'
                        ? currentStop.narration[language]
                        : currentTopic.answer[language];
                    speakText(textToRead);
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-[#D4C6B0] bg-[#FAF7F0] text-xs font-medium text-[#1F1A17] hover:bg-[#F2ECE1] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-4 h-4 text-[#B44B24]" aria-hidden="true" />
                    <span>{UI_COPY.guide.stopVoiceBtn[language]}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-[#2D5A43]" aria-hidden="true" />
                    <span>{UI_COPY.guide.listenBtn[language]}</span>
                  </>
                )}
              </button>
            )}
          </div>

          {activeTab === 'panorama' ? (
            <Panorama360Viewer
              language={language}
              selectedLocationId={panoramaLocationId}
              onSelectLocation={onPanoramaLocationChange}
              onJumpToMapPin={onJumpToMapPin}
              reducedMotion={reducedMotion}
            />
          ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Mascot Stage */}
            <div className="lg:col-span-4 flex flex-col items-center text-center bg-[#FAF7F0] rounded-xl border border-[#E4D9C8] p-6">
              <div className={reducedMotion ? '' : 'animate-[bounce_4.5s_ease-in-out_infinite]'}>
                <ChibiMbahMaridjanMascot mood={mascotMood} size={172} animated={!reducedMotion} />
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#1F1A17] mt-3">
                Mbah Maridjan
              </h3>
              <p className="text-xs text-[#9A6B2F] font-medium mb-3">
                {language === 'id' ? 'Pemandu Wisata Edukasi Virtual' : 'Virtual Educational Tour Guide'}
              </p>

              <p className="text-xs leading-relaxed text-[#5A4E46] pt-3 border-t border-[#E4D9C8]">
                {language === 'id'
                  ? '“Monggo dipirsani kanthi tenang, Nak. Sinau sejarah lan alam Merapi bareng Mbah.”'
                  : '“Welcome warmly, friend. Let us explore Merapi’s history and nature together.”'}
              </p>
            </div>

            {/* Right Interactive Content Stage */}
            <div className="lg:col-span-8">
              {/* TAB 1: GUIDED TOUR */}
              {activeTab === 'tour' && (
                <div className="space-y-6">
                  {/* Stop Progress Selector */}
                  <div className="flex flex-wrap gap-2">
                    {TOUR_STOPS.map((stop, idx) => {
                      const active = idx === tourIndex;
                      return (
                        <button
                          key={stop.id}
                          type="button"
                          onClick={() => onTourIndexChange(idx)}
                          className={`px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#B44B24] text-white font-semibold'
                              : 'bg-[#FAF7F0] text-[#5A4E46] border border-[#E4D9C8] hover:bg-[#F2ECE1]'
                          }`}
                        >
                          {stop.number}
                        </button>
                      );
                    })}
                  </div>

                  {/* Speech Bubble Narrative */}
                  <div className="bg-[#FAF7F0] rounded-xl border border-[#E4D9C8] p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#9A6B2F] uppercase tracking-wider tabular-nums">
                        {language === 'id' ? 'Titik Tur' : 'Tour Stop'} {currentStop.number} / 06
                      </span>
                      <button
                        type="button"
                        onClick={() => onJumpToMapPin(currentStop.relatedMapPinId)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D5A43] hover:underline cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{language === 'id' ? 'Lihat Titik di Peta' : 'Locate on Site Map'}</span>
                      </button>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#1F1A17]">
                      {currentStop.title[language]}
                    </h3>

                    <p className="text-base leading-relaxed text-[#2D2520]">
                      {currentStop.narration[language]}
                    </p>

                    <div className="bg-white rounded-lg border border-[#E4D9C8] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B44B24] mb-1">
                        {language === 'id' ? 'Tahukah Kamu?' : 'Did You Know?'}
                      </p>
                      <p className="text-sm leading-relaxed text-[#4A4039]">
                        {currentStop.funFact[language]}
                      </p>
                    </div>
                  </div>

                  {/* Stop Step Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={tourIndex === 0}
                      onClick={() => onTourIndexChange(Math.max(0, tourIndex - 1))}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#D4C6B0] bg-white text-sm font-medium text-[#1F1A17] hover:bg-[#FAF7F0] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>{UI_COPY.guide.prevStop[language]}</span>
                    </button>

                    <button
                      type="button"
                      disabled={tourIndex === TOUR_STOPS.length - 1}
                      onClick={() => onTourIndexChange(Math.min(TOUR_STOPS.length - 1, tourIndex + 1))}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#1F1A17] text-white text-sm font-medium hover:bg-[#3A302A] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <span>{UI_COPY.guide.nextStop[language]}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: EDUCATIONAL Q&A TOPICS */}
              {activeTab === 'qa' && (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#6B5E53] mb-3">
                      {language === 'id'
                        ? 'Pilih pertanyaan edukatif untuk Mbah Maridjan:'
                        : 'Choose an educational question for Mbah Maridjan:'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {GUIDE_TOPICS.map((topic) => {
                        const active = topic.id === currentTopic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => onSelectTopic(topic.id)}
                            className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors flex items-start gap-2.5 cursor-pointer ${
                              active
                                ? 'bg-[#1F1A17] text-[#FAF7F0] border-[#1F1A17]'
                                : 'bg-[#FAF7F0] text-[#2D2520] border-[#E4D9C8] hover:bg-[#F2ECE1]'
                            }`}
                          >
                            <HelpCircle
                              className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-[#E8A07A]' : 'text-[#B44B24]'}`}
                              aria-hidden="true"
                            />
                            <span>{topic.question[language]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Answer Bubble */}
                  <div className="bg-[#FAF7F0] rounded-xl border border-[#E4D9C8] p-6 space-y-3">
                    <h4 className="font-serif text-xl font-semibold text-[#1F1A17]">
                      {currentTopic.question[language]}
                    </h4>
                    <p className="text-base leading-relaxed text-[#2D2520]">
                      {currentTopic.answer[language]}
                    </p>
                    <p className="text-xs text-[#6B5E53] pt-2 border-t border-[#E4D9C8]">
                      {currentTopic.sourceNote[language]}
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 3: INTERACTIVE MERAPI QUIZ */}
              {activeTab === 'quiz' && (
                <div>
                  {!quizFinished ? (
                    <div className="bg-[#FAF7F0] rounded-xl border border-[#E4D9C8] p-6 space-y-5">
                      <div className="flex items-center justify-between text-xs font-mono text-[#6B5E53] tabular-nums">
                        <span>
                          {language === 'id' ? 'Pertanyaan' : 'Question'} {quizIndex + 1} /{' '}
                          {QUIZ_QUESTIONS.length}
                        </span>
                        <span>
                          {language === 'id' ? 'Skor' : 'Score'}: {score}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1A17]">
                        {currentQuiz.question[language]}
                      </h3>

                      <div className="space-y-2.5">
                        {currentQuiz.options.map((opt, idx) => {
                          const isChosen = selectedAnswer === idx;
                          const isCorrect = idx === currentQuiz.correctIndex;
                          const showState = selectedAnswer !== null;

                          let btnStyle =
                            'bg-white border-[#E4D9C8] text-[#1F1A17] hover:border-[#B44B24]';
                          if (showState) {
                            if (isCorrect) {
                              btnStyle = 'bg-[#EAF2EC] border-[#2D5A43] text-[#143D28]';
                            } else if (isChosen) {
                              btnStyle = 'bg-[#FCEAE8] border-[#A32E24] text-[#6B1912]';
                            } else {
                              btnStyle = 'bg-white/70 border-[#E4D9C8] text-[#6B5E53]';
                            }
                          }

                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={selectedAnswer !== null}
                              onClick={() => handleSelectQuizOption(idx)}
                              className={`w-full text-left px-4 py-3 min-h-[44px] rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                            >
                              <span>{opt[language]}</span>
                              {showState && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-[#2D5A43] shrink-0" aria-hidden="true" />
                              )}
                              {showState && isChosen && !isCorrect && (
                                <XCircle className="w-4 h-4 text-[#A32E24] shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {selectedAnswer !== null && (
                        <div className="bg-white rounded-lg border border-[#E4D9C8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <p className="text-sm text-[#2D2520] leading-relaxed">
                            {currentQuiz.explanation[language]}
                          </p>
                          <button
                            type="button"
                            onClick={handleNextQuiz}
                            className="px-4 py-2.5 min-h-[42px] rounded-lg bg-[#B44B24] text-white text-xs sm:text-sm font-semibold hover:bg-[#993D1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {quizIndex + 1 >= QUIZ_QUESTIONS.length
                              ? language === 'id'
                                ? 'Lihat Hasil'
                                : 'View Results'
                              : language === 'id'
                                ? 'Soal Berikutnya'
                                : 'Next Question'}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-[#FAF7F0] rounded-xl border border-[#E4D9C8] p-8 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-[#2D5A43]/15 text-[#2D5A43] flex items-center justify-center mx-auto">
                        <Award className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#1F1A17]">
                        {language === 'id'
                          ? 'Selamat! Sahabat Sejarah Merapi'
                          : 'Well Done! Friend of Merapi Heritage'}
                      </h3>
                      <p className="text-base text-[#2D2520] tabular-nums">
                        {language === 'id'
                          ? `Kamu menjawab benar ${score} dari ${QUIZ_QUESTIONS.length} pertanyaan edukasi.`
                          : `You answered ${score} out of ${QUIZ_QUESTIONS.length} educational questions correctly.`}
                      </p>
                      <button
                        type="button"
                        onClick={handleResetQuiz}
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#1F1A17] text-white text-sm font-medium hover:bg-[#3A302A] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>{language === 'id' ? 'Ulangi Kuis' : 'Retake Quiz'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
};
