export type StickyTone = 'sage' | 'honey' | 'parchment';
export type TapeStyle = 'sage' | 'gold' | 'brown';
export type OrbMood = 'amber' | 'moss' | 'honey' | 'copper';
export type SketchVariant = 'fern' | 'tea' | 'lantern' | 'maple' | 'cabin' | 'acorn';

export interface MemoryPhoto {
  id: string;
  title: string;
  caption: string;
  story: string;
  date: string;
  location: string;
  imageUrl?: string;
  sketchVariant?: SketchVariant;
  tiltDeg: number;
  tape: TapeStyle;
  isPlaceholder?: boolean;
}

export interface StickyNoteData {
  id: string;
  heading: string;
  content: string;
  tone: StickyTone;
  tiltDeg: number;
  tape: TapeStyle;
}

export interface MemorySpread {
  id: string;
  chapterLabel: string;
  seasonLabel: string;
  orbTitle: string;
  orbMood: OrbMood;
  orbDateRange: string;
  title: string;
  body: string;
  stickyNote: StickyNoteData;
  photos: MemoryPhoto[];
  isTemplate?: boolean;
}

export interface BookCoverMeta {
  year: string;
  title: string;
  subtitle: string;
  keeperName: string;
  closingTitle: string;
  closingText: string;
}

export type BookTab = 'story' | 'gallery';

export interface QuestRecord {
  id: string;
  title: string;
  description: string;
  categoryLabel: string;
  completed: boolean;
  linkedSpreadId?: string;
  orbMood: OrbMood;
}

export interface BookState {
  version: number;
  cover: BookCoverMeta;
  spreads: MemorySpread[];
  quests?: QuestRecord[];
}

export interface PresetIllustration {
  id: string;
  label: string;
  imageUrl?: string;
  sketchVariant?: SketchVariant;
}

export interface MemoryOrbSummary {
  spreadIndex: number;
  viewIndex: number;
  spreadId: string;
  orbTitle: string;
  chapterLabel: string;
  seasonLabel: string;
  orbMood: OrbMood;
  orbDateRange: string;
  photoCount: number;
  headline: string;
}

export type ChapterBlock =
  | { type: 'h3'; text: string }
  | { type: 'label'; text: string }
  | { type: 'bullet'; text: string }
  | { type: 'paragraph'; text: string };

export interface ChapterPageLayout {
  subPageIndex: number;
  isFirstSubPage: boolean;
  leftBlocks: ChapterBlock[];
  rightBlocks: ChapterBlock[];
  showStickyNoteOnRight: boolean;
}

export type FlatBookView =
  | { kind: 'cover'; viewIndex: number }
  | {
      kind: 'chapter';
      viewIndex: number;
      spreadIndex: number;
      subPageIndex: number;
      totalSubPages: number;
      layout: ChapterPageLayout;
    }
  | { kind: 'back'; viewIndex: number };

