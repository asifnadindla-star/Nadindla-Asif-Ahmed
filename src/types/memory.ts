export type NavSection =
  | 'dashboard'
  | 'memories'
  | 'search'
  | 'timeline'
  | 'storyteller';

export type CollectionId = 'college-days' | 'travel' | 'birthdays' | 'friends';

export interface MemoryItem {
  id: string;
  title: string;
  story: string;
  date: string; // ISO YYYY-MM-DD
  displayDate: string;
  location: string;
  collection: CollectionId;
  collectionLabel: string;
  imageUrl: string;
  people: string[];
  camera: string;
  keywords: string[];
  matchReason?: string;
  favorite: boolean;
}

export interface MemoryCollection {
  id: CollectionId;
  name: string;
  description: string;
  dateSpan: string;
  coverImage: string;
  accentFrom: string;
  accentTo: string;
}

export interface StoryChapter {
  id: string;
  title: string;
  subtitle: string;
  collectionId: CollectionId;
  timeframe: string;
  paragraphs: string[];
  highlightQuote: string;
  memoryIds: string[];
}

export interface QuickPrompt {
  id: string;
  label: string;
  query: string;
}
