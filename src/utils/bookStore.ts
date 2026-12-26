import type {
  BookState,
  ChapterBlock,
  ChapterPageLayout,
  FlatBookView,
  MemoryOrbSummary,
  MemoryPhoto,
  MemorySpread,
  OrbMood,
  QuestRecord,
  StickyTone,
  TapeStyle,
} from '../types/book';

export const BOOK_STORAGE_KEY = 'forest-memory-grimoire-v2';
export const PHOTOS_PER_GALLERY_PAGE = 8;
export const MAX_PHOTOS_PER_SPREAD = PHOTOS_PER_GALLERY_PAGE;

const VALID_TONES = new Set<StickyTone>(['sage', 'honey', 'parchment']);
const VALID_TAPES = new Set<TapeStyle>(['sage', 'gold', 'brown']);
const VALID_MOODS = new Set<OrbMood>(['amber', 'moss', 'honey', 'copper']);

/**
 * Total page views include:
 * 0 = Front cover
 * 1..spreads.length = Open spreads
 * spreads.length + 1 = Back cover
 */
export function getTotalViews(state: BookState): number {
  return state.spreads.length + 2;
}

export function clampViewIndex(viewIndex: number, state: BookState): number {
  const maxIndex = state.spreads.length + 1;
  if (!Number.isFinite(viewIndex)) return 0;
  return Math.max(0, Math.min(maxIndex, Math.round(viewIndex)));
}

export function getSpreadIndexForView(viewIndex: number, state: BookState): number | null {
  if (viewIndex < 1 || viewIndex > state.spreads.length) return null;
  return viewIndex - 1;
}

export function createBlankSpread(index: number): MemorySpread {
  const orderLabel = `第 ${index + 1} 章`;
  const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const moodCycle: OrbMood[] = ['amber', 'moss', 'honey', 'copper'];
  const toneCycle: StickyTone[] = ['sage', 'honey', 'parchment'];
  const tapeCycle: TapeStyle[] = ['sage', 'gold', 'brown'];

  return {
    id: `spread-${uid}`,
    chapterLabel: orderLabel,
    seasonLabel: '新記憶',
    orbTitle: '尚未命名的金色記憶球',
    orbMood: moodCycle[index % moodCycle.length],
    orbDateRange: 'YYYY.MM',
    title: '在這裡寫下這一頁的大標題',
    body:
      '這是一頁為你預留的森林手札。你可以點擊右上角的「編輯本頁」，記錄這段日子最難忘的風景、一場意外的小旅行，或是值得細細珍藏的心情。\n\n留白也是一種溫柔，慢慢把屬於你的金色光點填滿吧。',
    stickyNote: {
      id: `note-${uid}`,
      heading: '小便條',
      content: '寫下一句當時最想記住的話，或是給未來自己的一個提醒。',
      tone: toneCycle[index % toneCycle.length],
      tiltDeg: index % 2 === 0 ? -2.2 : 2.1,
      tape: tapeCycle[index % tapeCycle.length],
    },
    photos: [
      {
        id: `photo-${uid}-a`,
        title: '預留相框 · 貼上第一張照片',
        caption: '點擊可更換照片並填寫故事',
        story: '點開「編輯此照片」後，可以上傳你自己的相片，或挑選內建的森林水彩插畫，寫下拍攝日期、地點與背後的詳細記憶。',
        date: '2026',
        location: '林間拾光',
        sketchVariant: 'fern',
        tiltDeg: -2.4,
        tape: 'sage',
        isPlaceholder: true,
      },
      {
        id: `photo-${uid}-b`,
        title: '預留相框 · 貼上第二張照片',
        caption: '點開寫下更多細節',
        story: '每一張貼進記憶書的照片，都能收納一段只有你知道的溫度與細節。',
        date: '2026',
        location: '林間拾光',
        sketchVariant: 'acorn',
        tiltDeg: 2.2,
        tape: 'gold',
        isPlaceholder: true,
      },
    ],
    isTemplate: true,
  };
}

export function addSpread(state: BookState): { nextState: BookState; newViewIndex: number } {
  const newSpread = createBlankSpread(state.spreads.length);
  const nextSpreads = [...state.spreads, newSpread];
  return {
    nextState: {
      ...state,
      spreads: nextSpreads,
    },
    newViewIndex: nextSpreads.length,
  };
}

export function updateSpread(
  state: BookState,
  spreadId: string,
  updater: (spread: MemorySpread) => MemorySpread,
): BookState {
  return {
    ...state,
    spreads: state.spreads.map((spread) => (spread.id === spreadId ? updater(spread) : spread)),
  };
}

export function updateCoverMeta(
  state: BookState,
  patch: Partial<BookState['cover']>,
): BookState {
  return {
    ...state,
    cover: {
      ...state.cover,
      ...patch,
    },
  };
}

export function deleteSpreadById(
  state: BookState,
  spreadId: string,
): { nextState: BookState; changed: boolean } {
  if (state.spreads.length <= 1) {
    return { nextState: state, changed: false };
  }
  const nextSpreads = state.spreads.filter((spread) => spread.id !== spreadId);
  if (nextSpreads.length === state.spreads.length) {
    return { nextState: state, changed: false };
  }
  return {
    nextState: {
      ...state,
      spreads: nextSpreads,
    },
    changed: true,
  };
}

export function addPhotoToSpread(
  state: BookState,
  spreadId: string,
  photoInput: Omit<MemoryPhoto, 'id' | 'tiltDeg' | 'tape'> & Partial<Pick<MemoryPhoto, 'tiltDeg' | 'tape'>>,
): BookState {
  const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const tapeCycle: TapeStyle[] = ['gold', 'sage', 'brown'];

  return updateSpread(state, spreadId, (spread) => {
    const idx = spread.photos.length;
    const newPhoto: MemoryPhoto = {
      id: `photo-${uid}`,
      title: photoInput.title.trim() || '未命名記憶',
      caption: photoInput.caption.trim(),
      story: photoInput.story.trim() || '',
      date: photoInput.date.trim(),
      location: photoInput.location.trim(),
      imageUrl: photoInput.imageUrl,
      sketchVariant: photoInput.sketchVariant,
      tiltDeg: photoInput.tiltDeg ?? (idx % 2 === 0 ? -2.2 : 2.3),
      tape: photoInput.tape ?? tapeCycle[idx % tapeCycle.length],
      isPlaceholder: Boolean(photoInput.isPlaceholder),
    };
    return {
      ...spread,
      isTemplate: false,
      photos: [...spread.photos, newPhoto],
    };
  });
}

export function getTotalGalleryPages(photoCount: number): number {
  return Math.max(1, Math.ceil(Math.max(0, photoCount) / PHOTOS_PER_GALLERY_PAGE));
}

export function getGalleryPagePhotos(
  photos: MemoryPhoto[],
  pageIndex: number,
): { items: MemoryPhoto[]; pageIndex: number; totalPages: number } {
  const totalPages = getTotalGalleryPages(photos.length);
  const clampedPage = Math.max(
    0,
    Math.min(totalPages - 1, Number.isFinite(pageIndex) ? Math.floor(pageIndex) : 0),
  );
  const start = clampedPage * PHOTOS_PER_GALLERY_PAGE;
  return {
    items: photos.slice(start, start + PHOTOS_PER_GALLERY_PAGE),
    pageIndex: clampedPage,
    totalPages,
  };
}

export function updatePhotoInSpread(
  state: BookState,
  spreadId: string,
  photoId: string,
  patch: Partial<MemoryPhoto>,
): BookState {
  return updateSpread(state, spreadId, (spread) => ({
    ...spread,
    isTemplate: false,
    photos: spread.photos.map((photo) =>
      photo.id === photoId ? { ...photo, ...patch, id: photo.id } : photo,
    ),
  }));
}

export function deletePhotoFromSpread(
  state: BookState,
  spreadId: string,
  photoId: string,
): BookState {
  return updateSpread(state, spreadId, (spread) => ({
    ...spread,
    photos: spread.photos.filter((photo) => photo.id !== photoId),
  }));
}

export function reorderPhotoInSpread(
  state: BookState,
  spreadId: string,
  fromIndex: number,
  toIndex: number,
): BookState {
  return updateSpread(state, spreadId, (spread) => {
    const count = spread.photos.length;
    if (
      !Number.isInteger(fromIndex) ||
      !Number.isInteger(toIndex) ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= count ||
      toIndex >= count ||
      fromIndex === toIndex
    ) {
      return spread;
    }
    const nextPhotos = [...spread.photos];
    const [moved] = nextPhotos.splice(fromIndex, 1);
    nextPhotos.splice(toIndex, 0, moved);
    return {
      ...spread,
      isTemplate: false,
      photos: nextPhotos,
    };
  });
}

export function collectAllOrbs(state: BookState): MemoryOrbSummary[] {
  return state.spreads.map((spread, index) => ({
    spreadIndex: index,
    viewIndex: index + 1,
    spreadId: spread.id,
    orbTitle: spread.orbTitle,
    chapterLabel: spread.chapterLabel,
    seasonLabel: spread.seasonLabel,
    orbMood: spread.orbMood,
    orbDateRange: spread.orbDateRange,
    photoCount: spread.photos.length,
    headline: spread.title,
  }));
}

export function computeBookStats(state: BookState): {
  orbCount: number;
  photoCount: number;
  filledPhotoCount: number;
  noteCount: number;
} {
  let photoCount = 0;
  let filledPhotoCount = 0;
  let noteCount = 0;

  for (const spread of state.spreads) {
    photoCount += spread.photos.length;
    filledPhotoCount += spread.photos.filter((p) => !p.isPlaceholder).length;
    if (spread.stickyNote.content.trim().length > 0) {
      noteCount += 1;
    }
  }

  return {
    orbCount: state.spreads.length,
    photoCount,
    filledPhotoCount,
    noteCount,
  };
}

export function toRomanNumeral(num: number): string {
  if (!Number.isFinite(num) || num < 1) return 'I';
  const pairs: Array<[number, string]> = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let remaining = Math.floor(num);
  let out = '';
  for (const [val, sym] of pairs) {
    while (remaining >= val) {
      out += sym;
      remaining -= val;
    }
  }
  return out || 'I';
}

export function getSpreadCompletionRatio(spread: MemorySpread): {
  filled: number;
  total: number;
  percent: number;
  isComplete: boolean;
} {
  const total = spread.photos.length;
  const filled = spread.photos.filter((p) => !p.isPlaceholder).length;
  const hasStory = !spread.isTemplate && spread.body.trim().length > 0;
  const isComplete = total > 0 ? filled === total && hasStory : hasStory;
  const percent = total > 0 ? Math.round((filled / total) * 100) : hasStory ? 100 : 0;
  return { filled, total, percent, isComplete };
}

export function toggleQuestById(state: BookState, questId: string): BookState {
  const current = state.quests ?? [];
  return {
    ...state,
    quests: current.map((q) => (q.id === questId ? { ...q, completed: !q.completed } : q)),
  };
}

export function addQuestRecord(
  state: BookState,
  input: Pick<QuestRecord, 'title' | 'description' | 'categoryLabel' | 'orbMood' | 'linkedSpreadId'>,
): BookState {
  const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const nextQuest: QuestRecord = {
    id: `quest-${uid}`,
    title: input.title.trim() || '新的年度紀錄',
    description: input.description.trim() || '寫下這個里程碑或回憶的簡短說明。',
    categoryLabel: input.categoryLabel.trim() || '年度清單',
    orbMood: input.orbMood,
    linkedSpreadId: input.linkedSpreadId,
    completed: false,
  };
  return {
    ...state,
    quests: [...(state.quests ?? []), nextQuest],
  };
}

export function deleteQuestById(state: BookState, questId: string): BookState {
  return {
    ...state,
    quests: (state.quests ?? []).filter((q) => q.id !== questId),
  };
}

export function validateBookStatePayload(raw: unknown): raw is BookState {
  if (!raw || typeof raw !== 'object') return false;
  const candidate = raw as Record<string, unknown>;
  if (!candidate.cover || typeof candidate.cover !== 'object') return false;
  if (!Array.isArray(candidate.spreads) || candidate.spreads.length === 0) return false;

  const cover = candidate.cover as Record<string, unknown>;
  if (typeof cover.title !== 'string' || typeof cover.year !== 'string') return false;

  for (const item of candidate.spreads) {
    if (!item || typeof item !== 'object') return false;
    const spread = item as Record<string, unknown>;
    if (typeof spread.id !== 'string' || typeof spread.title !== 'string') return false;
    if (typeof spread.body !== 'string') return false;
    if (!spread.stickyNote || typeof spread.stickyNote !== 'object') return false;
    if (!Array.isArray(spread.photos)) return false;

    const note = spread.stickyNote as Record<string, unknown>;
    if (typeof note.content !== 'string') return false;
    if (!VALID_TONES.has(note.tone as StickyTone)) return false;
    if (!VALID_TAPES.has(note.tape as TapeStyle)) return false;
    if (!VALID_MOODS.has(spread.orbMood as OrbMood)) return false;
  }

  return true;
}

export const LEGACY_IMAGE_MAP: Readonly<Record<string, string>> = {
  '/src/assets/images/memory_spring_tea_1797869776655.jpg':
    '/src/assets/images/storybook_spring_tea_1798176997241.jpg',
  '/src/assets/images/memory_summer_lantern_1797869776592.jpg':
    '/src/assets/images/storybook_summer_lantern_1798176997301.jpg',
  '/src/assets/images/memory_autumn_trail_1797869776710.jpg':
    '/src/assets/images/storybook_autumn_trail_1798176997074.jpg',
  '/src/assets/images/memory_winter_cabin_1797869777286.jpg':
    '/src/assets/images/storybook_winter_cabin_1798176997992.jpg',
  '/src/assets/images/akasha_spring_tea_1797958979969.jpg':
    '/src/assets/images/storybook_spring_tea_1798176997241.jpg',
  '/src/assets/images/akasha_summer_lantern_1797958980300.jpg':
    '/src/assets/images/storybook_summer_lantern_1798176997301.jpg',
  '/src/assets/images/akasha_autumn_trail_1797958981875.jpg':
    '/src/assets/images/storybook_autumn_trail_1798176997074.jpg',
  '/src/assets/images/akasha_winter_cabin_1797958981118.jpg':
    '/src/assets/images/storybook_winter_cabin_1798176997992.jpg',
};

export function migrateLegacyImagePaths(state: BookState): BookState {
  let didChange = false;
  const nextSpreads = state.spreads.map((spread) => {
    let spreadChanged = false;
    const nextPhotos = spread.photos.map((photo) => {
      if (!photo.imageUrl) return photo;
      const mapped = LEGACY_IMAGE_MAP[photo.imageUrl];
      if (!mapped) return photo;
      spreadChanged = true;
      didChange = true;
      return { ...photo, imageUrl: mapped };
    });
    return spreadChanged ? { ...spread, photos: nextPhotos } : spread;
  });
  return didChange ? { ...state, spreads: nextSpreads } : state;
}

export function loadBookState(fallback: BookState): BookState {
  try {
    const saved = window.localStorage.getItem(BOOK_STORAGE_KEY);
    if (!saved) return fallback;
    const parsed: unknown = JSON.parse(saved);
    if (validateBookStatePayload(parsed)) {
      const migrated = migrateLegacyImagePaths(parsed);
      if (!Array.isArray(migrated.quests)) {
        return {
          ...migrated,
          quests: fallback.quests ?? [],
        };
      }
      return migrated;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function saveBookState(state: BookState): boolean {
  try {
    window.localStorage.setItem(BOOK_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearBookState(): void {
  try {
    window.localStorage.removeItem(BOOK_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function serializeBookState(state: BookState): string {
  return JSON.stringify(state);
}

export function parseImportedBookState(
  rawJson: string,
  fallback: BookState,
): BookState | null {
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!validateBookStatePayload(parsed)) return null;
    const migrated = migrateLegacyImagePaths(parsed);
    if (!Array.isArray(migrated.quests)) {
      return {
        ...migrated,
        quests: fallback.quests ?? [],
      };
    }
    return migrated;
  } catch {
    return null;
  }
}

/**
 * Parses lightweight chapter markdown into clean typographic blocks so long chapters
 * flow smoothly across physical sketchbook pages with zero vertical scrollbars.
 */
export function parseChapterBlocks(body: string): ChapterBlock[] {
  const rawBlocks = body
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const blocks: ChapterBlock[] = [];

  for (const raw of rawBlocks) {
    const lines = raw
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length === 0) continue;

    // Handle blocks consisting of bullet lines or mixed heading/bullets
    for (const line of lines) {
      if (line.startsWith('### ')) {
        blocks.push({ type: 'h3', text: line.slice(4).trim() });
      } else if (/^\*\*[^*]+\*\*$/.test(line)) {
        blocks.push({ type: 'label', text: line.slice(2, -2).trim() });
      } else if (line.startsWith('- ')) {
        blocks.push({ type: 'bullet', text: line.slice(2).trim() });
      } else {
        blocks.push({ type: 'paragraph', text: line });
      }
    }
  }

  return blocks;
}

/**
 * Conservative height estimator (px) for one block inside a desktop half-page
 * (~480px text width, 13.5px Noto Sans/Serif TC, ~1.78 line-height).
 * Biased slightly generous so pages NEVER clip or require scrollbars.
 */
export function estimateBlockHeightPx(block: ChapterBlock): number {
  const cleanText = block.text.replace(/\*\*/g, '');
  // Count CJK wide chars as 1.0 unit and ASCII narrow chars as 0.56 unit
  let visualChars = 0;
  for (const ch of cleanText) {
    visualChars += ch.charCodeAt(0) > 0x7f ? 1 : 0.56;
  }

  if (block.type === 'h3') {
    const lines = Math.max(1, Math.ceil(visualChars / 26));
    return lines * 26 + 24;
  }
  if (block.type === 'label') {
    const lines = Math.max(1, Math.ceil(visualChars / 32));
    return lines * 23 + 16;
  }
  if (block.type === 'bullet') {
    const lines = Math.max(1, Math.ceil(visualChars / 32.5));
    return lines * 22.8 + 10;
  }
  const lines = Math.max(1, Math.ceil(visualChars / 34.5));
  return lines * 23.6 + 10;
}

/**
 * Splits a chapter into 1 or more physical two-page spread layouts.
 * - First sub-page: Left = visual folio, Right = Chapter title + opening blocks.
 * - Continuation sub-pages: Left = text blocks, Right = text blocks.
 * Avoids leaving orphan headings (h3/label) at the bottom of a page.
 */
export function paginateChapter(spread: MemorySpread): ChapterPageLayout[] {
  const blocks = parseChapterBlocks(spread.body);
  const FIRST_RIGHT_BUDGET = 338; // safe inside measured 360px container
  const CONT_PAGE_BUDGET = 398; // safe inside measured 420px right / 434px left containers
  const STICKY_NOTE_HEIGHT = 128;

  const hasSticky = spread.stickyNote.content.trim().length > 0;
  const pages: ChapterPageLayout[] = [];
  let cursor = 0;

  const takeChunk = (budget: number): ChapterBlock[] => {
    const chunk: ChapterBlock[] = [];
    let used = 0;

    while (cursor < blocks.length) {
      const current = blocks[cursor];
      const cost = estimateBlockHeightPx(current);

      // Force a clean page start if a new h3 arrives near the bottom third of a page
      if (current.type === 'h3' && chunk.length > 0 && used > budget * 0.68) {
        break;
      }

      if (chunk.length > 0 && used + cost > budget) {
        break;
      }

      chunk.push(current);
      used += cost;
      cursor += 1;

      // Always keep a heading/label paired with the next block if possible
      if (
        (current.type === 'h3' || current.type === 'label') &&
        cursor < blocks.length
      ) {
        const nextCost = estimateBlockHeightPx(blocks[cursor]);
        if (used + nextCost > budget && chunk.length > 1) {
          // Pop heading back so it moves cleanly to the next page with its content
          chunk.pop();
          cursor -= 1;
          break;
        }
      }
    }

    return chunk;
  };

  // Sub-page 0: Left = illustration folio, Right = title + first prose chunk
  const firstRight = takeChunk(FIRST_RIGHT_BUDGET);
  let firstRightUsed = firstRight.reduce((sum, b) => sum + estimateBlockHeightPx(b), 0);
  const showStickyOnFirst =
    hasSticky && cursor >= blocks.length && firstRightUsed + STICKY_NOTE_HEIGHT <= FIRST_RIGHT_BUDGET;

  pages.push({
    subPageIndex: 0,
    isFirstSubPage: true,
    leftBlocks: [],
    rightBlocks: firstRight,
    showStickyNoteOnRight: showStickyOnFirst,
  });

  let stickyPlaced = showStickyOnFirst;
  let subIdx = 1;

  while (cursor < blocks.length) {
    const leftChunk = takeChunk(CONT_PAGE_BUDGET);
    const rightChunk = cursor < blocks.length ? takeChunk(CONT_PAGE_BUDGET) : [];
    const rightUsed = rightChunk.reduce((sum, b) => sum + estimateBlockHeightPx(b), 0);
    const placeStickyHere =
      hasSticky &&
      !stickyPlaced &&
      cursor >= blocks.length &&
      rightUsed + STICKY_NOTE_HEIGHT <= CONT_PAGE_BUDGET;

    if (placeStickyHere) {
      stickyPlaced = true;
    }

    pages.push({
      subPageIndex: subIdx,
      isFirstSubPage: false,
      leftBlocks: leftChunk,
      rightBlocks: rightChunk,
      showStickyNoteOnRight: placeStickyHere,
    });
    subIdx += 1;
  }

  return pages;
}

/**
 * Builds the complete linear list of physical views across the book:
 * [Cover, ...ChapterSubPages, BackCover]
 */
export function buildBookViews(state: BookState): FlatBookView[] {
  const views: FlatBookView[] = [{ kind: 'cover', viewIndex: 0 }];
  let viewIdx = 1;

  state.spreads.forEach((spread, spreadIndex) => {
    const layouts = paginateChapter(spread);
    layouts.forEach((layout) => {
      views.push({
        kind: 'chapter',
        viewIndex: viewIdx,
        spreadIndex,
        subPageIndex: layout.subPageIndex,
        totalSubPages: layouts.length,
        layout,
      });
      viewIdx += 1;
    });
  });

  views.push({ kind: 'back', viewIndex: viewIdx });
  return views;
}

export function getChapterStartViewIndex(
  views: FlatBookView[],
  spreadIndex: number,
): number {
  const match = views.find(
    (v) => v.kind === 'chapter' && v.spreadIndex === spreadIndex && v.subPageIndex === 0,
  );
  return match ? match.viewIndex : 1;
}

