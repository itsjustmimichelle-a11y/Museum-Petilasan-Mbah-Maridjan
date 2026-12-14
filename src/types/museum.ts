export type Language = 'id' | 'en';

export type TextSize = 'normal' | 'large';

export interface AppSettings {
  language: Language;
  voiceEnabled: boolean;
  textSize: TextSize;
  reducedMotion: boolean;
}

export interface BilingualText {
  id: string;
  en: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  eraLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  detail: BilingualText;
  location: BilingualText;
  tourTopicId: string;
}

export interface ChibiCharacter {
  id: string;
  roleId: 'mbah' | 'sultan' | 'sar' | 'guide';
  name: string;
  title: BilingualText;
  years: string;
  description: BilingualText;
  quote: BilingualText;
  culturalItem: BilingualText;
}

export interface VolcanoAlertLevel {
  level: 1 | 2 | 3 | 4;
  nameId: string;
  nameEn: string;
  statusCode: string;
  colorClass: string;
  badgeBg: string;
  expression: 'calm' | 'curious' | 'alert' | 'erupting';
  radiusKm: string;
  description: BilingualText;
  action: BilingualText;
}

export type GalleryCategory = 'all' | 'relics' | 'volcano' | 'culture' | 'figures';

export interface GalleryItem {
  id: string;
  accession: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: BilingualText;
  subtitle: BilingualText;
  year: string;
  location: BilingualText;
  caption: BilingualText;
  curatorialNote: BilingualText;
  imageSrc?: string;
  svgPlate?: 'artifacts_2010' | 'masjid_alamin' | 'bunker_kaliadem';
}

export type MapLayer = 'museum' | 'lavatour' | 'mitigation';

export interface MapLocationPin {
  id: string;
  code: string;
  layer: MapLayer;
  x: number; // 0-1000 SVG coordinate
  y: number; // 0-620 SVG coordinate
  elevation: string;
  distanceFromPendopo: string;
  name: BilingualText;
  shortLabel: BilingualText;
  description: BilingualText;
  educationalTip: BilingualText;
  iconType: 'pendopo' | 'relics' | 'mosque' | 'jeep' | 'bunker' | 'stone' | 'volcano';
  tourStopIndex: number;
}

export interface TourStop {
  id: string;
  number: string;
  title: BilingualText;
  mood: 'greeting' | 'wise' | 'volcano' | 'happy';
  narration: BilingualText;
  funFact: BilingualText;
  relatedMapPinId: string;
}

export interface GuideTopic {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  mood: 'greeting' | 'wise' | 'volcano' | 'happy';
  sourceNote: BilingualText;
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface PanoramaHotspot {
  id: string;
  yaw: number; // 0 to 360 degrees
  yPercent: number; // 20 to 80
  title: BilingualText;
  category: BilingualText;
  description: BilingualText;
  fact: BilingualText;
}

export interface PanoramaPortal {
  targetLocationId: string;
  yaw: number;
  yPercent: number;
  label: BilingualText;
}

export interface PanoramaLocation {
  id: string;
  code: string;
  sceneKey: 'pendopo' | 'artefak' | 'masjid' | 'kaliadem' | 'srimanganti';
  name: BilingualText;
  shortName: BilingualText;
  elevation: string;
  coordinates: string;
  defaultYaw: number;
  mascotGreeting: BilingualText;
  relatedMapPinId: string;
  hotspots: PanoramaHotspot[];
  portals: PanoramaPortal[];
}

