export type Language = 'kn' | 'en';

export interface BilingualText {
  kn: string;
  en: string;
}

export interface EducationMilestone {
  id: string;
  stage: BilingualText;
  title: BilingualText;
  institution: BilingualText;
  location: BilingualText;
  details: BilingualText;
  highlight?: BilingualText;
  isGoldMedal?: boolean;
  needsVerification?: boolean;
}

export interface CareerRole {
  id: string;
  title: BilingualText;
  organization: BilingualText;
  location: BilingualText;
  category: 'academic' | 'spiritual' | 'institution' | 'literary';
  description: BilingualText;
  image?: string;
  imageAlt?: BilingualText;
}

export interface BookItem {
  id: string;
  title: BilingualText;
  genre: BilingualText;
  countLabel: BilingualText;
  description: BilingualText;
  status: BilingualText;
  type: 'book' | 'research';
  coverImage?: string;
}

export interface SanskritComposition {
  id: string;
  title: BilingualText;
  meter: BilingualText;
  description: BilingualText;
  sampleImage?: string;
}

export interface ShortStoryItem {
  id: string;
  title: BilingualText;
  note: BilingualText;
}

export interface TheatreWork {
  id: string;
  title: BilingualText;
  category: 'acting' | 'directing' | 'production';
  roleOrContext: BilingualText;
  credits?: BilingualText;
  needsVerification?: boolean;
  posterImage?: string;
  videoUrl?: string;
}

export interface MediaBroadcast {
  id: string;
  medium: 'radio' | 'television';
  outlet: BilingualText;
  location: BilingualText;
  year?: string;
  description: BilingualText;
}

export interface LiteraryEvent {
  id: string;
  title: BilingualText;
  organizerOrContext?: BilingualText;
  location: BilingualText;
  needsVerification?: boolean;
}

export interface NewspaperItem {
  id: string;
  name: BilingualText;
  location?: BilingualText;
  needsVerification?: boolean;
}

export interface AwardItem {
  id: string;
  title: BilingualText;
  presenter: BilingualText;
  location?: BilingualText;
  category: 'literary' | 'academic' | 'civic' | 'national';
}

export interface AnthologyItem {
  id: string;
  title: BilingualText;
  editorOrOrganizer?: BilingualText;
  location?: BilingualText;
  needsVerification?: boolean;
}

export type GalleryCategory =
  | 'all'
  | 'portraits'
  | 'academic'
  | 'awards'
  | 'literary'
  | 'theatre'
  | 'media'
  | 'cultural';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: BilingualText;
  caption: BilingualText;
  image?: string;
  isPlaceholder: boolean;
}
