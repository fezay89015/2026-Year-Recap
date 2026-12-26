import test from 'node:test';
import assert from 'node:assert/strict';
import type { BookState } from '../types/book';
import {
  addPhotoToSpread,
  addQuestRecord,
  addSpread,
  buildBookViews,
  clampViewIndex,
  collectAllOrbs,
  computeBookStats,
  deletePhotoFromSpread,
  deleteQuestById,
  deleteSpreadById,
  getChapterStartViewIndex,
  getGalleryPagePhotos,
  getSpreadCompletionRatio,
  getSpreadIndexForView,
  getTotalGalleryPages,
  getTotalViews,
  migrateLegacyImagePaths,
  paginateChapter,
  parseChapterBlocks,
  parseImportedBookState,
  reorderPhotoInSpread,
  serializeBookState,
  toggleQuestById,
  toRomanNumeral,
  updateCoverMeta,
  updatePhotoInSpread,
  updateSpread,
  validateBookStatePayload,
} from './bookStore';

function createFixture(): BookState {
  return {
    version: 1,
    cover: {
      year: '2026',
      title: '拾光林間',
      subtitle: '年度回顧',
      keeperName: '旅人',
      closingTitle: '明年再見',
      closingText: '封存每一顆光球。',
    },
    spreads: [
      {
        id: 'sp-1',
        chapterLabel: '第一章',
        seasonLabel: '春',
        orbTitle: '晨光茶會',
        orbMood: 'moss',
        orbDateRange: '03.2026',
        title: '春天的第一杯熱茶',
        body: '柔和陽光穿透樹梢。',
        stickyNote: {
          id: 'n-1',
          heading: '隨手記',
          content: '風裡有青草味',
          tone: 'sage',
          tiltDeg: -2,
          tape: 'sage',
        },
        photos: [
          {
            id: 'ph-1',
            title: '木桌茶杯',
            caption: '庭院午後',
            story: '聊了整個下午。',
            date: '2026.03.14',
            location: '林間木屋',
            tiltDeg: -2,
            tape: 'gold',
            isPlaceholder: false,
          },
        ],
      },
      {
        id: 'sp-2',
        chapterLabel: '第二章',
        seasonLabel: '夏',
        orbTitle: '溪畔螢火',
        orbMood: 'amber',
        orbDateRange: '07.2026',
        title: '夏夜裡的金色微光',
        body: '溪水映著點點微光。',
        stickyNote: {
          id: 'n-2',
          heading: '便條',
          content: '',
          tone: 'honey',
          tiltDeg: 1.8,
          tape: 'gold',
        },
        photos: [
          {
            id: 'ph-2',
            title: '預留照片',
            caption: '待補',
            story: '之後貼上。',
            date: '2026',
            location: '',
            tiltDeg: 1.5,
            tape: 'brown',
            isPlaceholder: true,
          },
        ],
      },
    ],
  };
}

test('pagination bounds clamp cleanly between front cover and back cover', () => {
  const state = createFixture();
  assert.equal(getTotalViews(state), 4);
  assert.equal(clampViewIndex(-5, state), 0);
  assert.equal(clampViewIndex(99, state), 3);
  assert.equal(clampViewIndex(NaN, state), 0);
  assert.equal(getSpreadIndexForView(0, state), null);
  assert.equal(getSpreadIndexForView(1, state), 0);
  assert.equal(getSpreadIndexForView(2, state), 1);
  assert.equal(getSpreadIndexForView(3, state), null);
});

test('addSpread appends a blank reserved spread and returns its view index', () => {
  const state = createFixture();
  const { nextState, newViewIndex } = addSpread(state);
  assert.equal(nextState.spreads.length, 3);
  assert.equal(newViewIndex, 3);
  assert.equal(nextState.spreads[2].isTemplate, true);
  assert.equal(nextState.spreads[2].photos.length, 2);
});

test('updateSpread and deleteSpreadById protect the last remaining spread', () => {
  const state = createFixture();
  const updated = updateSpread(state, 'sp-1', (s) => ({ ...s, title: '新的春天標題' }));
  assert.equal(updated.spreads[0].title, '新的春天標題');
  assert.equal(state.spreads[0].title, '春天的第一杯熱茶');

  const delFirst = deleteSpreadById(updated, 'sp-1');
  assert.equal(delFirst.changed, true);
  assert.equal(delFirst.nextState.spreads.length, 1);

  const delLast = deleteSpreadById(delFirst.nextState, 'sp-2');
  assert.equal(delLast.changed, false);
  assert.equal(delLast.nextState.spreads.length, 1);
});

test('photo CRUD operations update only the targeted spread and photo', () => {
  const state = createFixture();
  const withAdded = addPhotoToSpread(state, 'sp-1', {
    title: '白雛菊',
    caption: '桌邊花束',
    story: '散步時拾得的野花。',
    date: '2026.03.15',
    location: '小徑',
  });
  assert.equal(withAdded.spreads[0].photos.length, 2);
  const newPhotoId = withAdded.spreads[0].photos[1].id;

  const withEdited = updatePhotoInSpread(withAdded, 'sp-1', newPhotoId, {
    title: '陽光下的白雛菊',
    isPlaceholder: false,
  });
  assert.equal(withEdited.spreads[0].photos[1].title, '陽光下的白雛菊');

  const withDeleted = deletePhotoFromSpread(withEdited, 'sp-1', 'ph-1');
  assert.equal(withDeleted.spreads[0].photos.length, 1);
  assert.equal(withDeleted.spreads[0].photos[0].id, newPhotoId);
});

test('orb aggregation and stats compute exact counts', () => {
  const state = createFixture();
  const orbs = collectAllOrbs(state);
  assert.equal(orbs.length, 2);
  assert.equal(orbs[1].viewIndex, 2);
  assert.equal(orbs[0].orbTitle, '晨光茶會');

  const stats = computeBookStats(state);
  assert.deepEqual(stats, {
    orbCount: 2,
    photoCount: 2,
    filledPhotoCount: 1,
    noteCount: 1,
  });
});

test('validateBookStatePayload accepts valid state and rejects malformed payloads', () => {
  const state = createFixture();
  assert.equal(validateBookStatePayload(state), true);
  assert.equal(validateBookStatePayload(null), false);
  assert.equal(validateBookStatePayload({ cover: {}, spreads: [] }), false);
  assert.equal(
    validateBookStatePayload({
      ...state,
      spreads: [{ ...state.spreads[0], orbMood: 'neon-invalid' }],
    }),
    false,
  );
});

test('updateCoverMeta updates cover and closing fields immutably', () => {
  const state = createFixture();
  const next = updateCoverMeta(state, { title: '林間拾光 2026', year: '2026' });
  assert.equal(next.cover.title, '林間拾光 2026');
  assert.equal(state.cover.title, '拾光林間');
  assert.equal(next.cover.closingTitle, '明年再見');
});

test('migrateLegacyImagePaths upgrades old preset URLs while keeping custom photos and text', () => {
  const state = createFixture();
  state.spreads[0].photos[0].imageUrl = '/src/assets/images/akasha_spring_tea_1797958979969.jpg';
  state.spreads[1].photos[0].imageUrl = 'data:image/jpeg;base64,CUSTOM_USER_PHOTO';

  const migrated = migrateLegacyImagePaths(state);
  assert.equal(
    migrated.spreads[0].photos[0].imageUrl,
    '/src/assets/images/storybook_spring_tea_1798176997241.jpg',
  );
  assert.equal(migrated.spreads[0].photos[0].title, '木桌茶杯');
  assert.equal(migrated.spreads[1].photos[0].imageUrl, 'data:image/jpeg;base64,CUSTOM_USER_PHOTO');
  assert.equal(migrateLegacyImagePaths(migrated), migrated);
});

test('toRomanNumeral formats chapter tabs accurately', () => {
  assert.equal(toRomanNumeral(1), 'I');
  assert.equal(toRomanNumeral(4), 'IV');
  assert.equal(toRomanNumeral(5), 'V');
  assert.equal(toRomanNumeral(9), 'IX');
  assert.equal(toRomanNumeral(12), 'XII');
  assert.equal(toRomanNumeral(0), 'I');
});

test('getSpreadCompletionRatio reflects filled photos and template state', () => {
  const state = createFixture();
  assert.deepEqual(getSpreadCompletionRatio(state.spreads[0]), {
    filled: 1,
    total: 1,
    percent: 100,
    isComplete: true,
  });
  assert.deepEqual(getSpreadCompletionRatio(state.spreads[1]), {
    filled: 0,
    total: 1,
    percent: 0,
    isComplete: false,
  });
});

test('quest CRUD helpers add, toggle, and remove items immutably', () => {
  const base = createFixture();
  const withAdded = addQuestRecord(base, {
    title: '寫下新年願望',
    description: '準備好下一本森林手札。',
    categoryLabel: '自我成長',
    orbMood: 'amber',
    linkedSpreadId: 'sp-1',
  });
  assert.equal(withAdded.quests?.length, 1);
  const qid = withAdded.quests![0].id;
  assert.equal(withAdded.quests![0].completed, false);

  const toggled = toggleQuestById(withAdded, qid);
  assert.equal(toggled.quests![0].completed, true);

  const removed = deleteQuestById(toggled, qid);
  assert.equal(removed.quests?.length, 0);
});

test('addPhotoToSpread allows more than 8 photos and gallery pagination slices 8 per page', () => {
  let state = createFixture();
  for (let i = 0; i < 10; i += 1) {
    state = addPhotoToSpread(state, 'sp-1', {
      title: `照片 ${i + 1}`,
      caption: '',
      story: `一句內文 ${i + 1}`,
      date: '',
      location: '',
    });
  }
  const photos = state.spreads[0].photos;
  assert.equal(photos.length, 11);
  assert.equal(getTotalGalleryPages(photos.length), 2);

  const p1 = getGalleryPagePhotos(photos, 0);
  assert.equal(p1.items.length, 8);
  assert.equal(p1.pageIndex, 0);
  assert.equal(p1.totalPages, 2);

  const p2 = getGalleryPagePhotos(photos, 1);
  assert.equal(p2.items.length, 3);
  assert.equal(p2.pageIndex, 1);

  const clamped = getGalleryPagePhotos(photos, 99);
  assert.equal(clamped.pageIndex, 1);
});

test('reorderPhotoInSpread moves photos forward, backward, and ignores invalid indices', () => {
  let state = createFixture();
  state = addPhotoToSpread(state, 'sp-1', {
    title: '第二張',
    caption: '',
    story: '',
    date: '',
    location: '',
  });
  state = addPhotoToSpread(state, 'sp-1', {
    title: '第三張',
    caption: '',
    story: '',
    date: '',
    location: '',
  });
  const ids = state.spreads[0].photos.map((p) => p.id);

  // Move last -> first
  const movedFirst = reorderPhotoInSpread(state, 'sp-1', 2, 0);
  assert.deepEqual(
    movedFirst.spreads[0].photos.map((p) => p.id),
    [ids[2], ids[0], ids[1]],
  );

  // Move first -> middle
  const movedMid = reorderPhotoInSpread(movedFirst, 'sp-1', 0, 1);
  assert.deepEqual(
    movedMid.spreads[0].photos.map((p) => p.id),
    [ids[0], ids[2], ids[1]],
  );

  // Out of bounds / same index should be no-ops
  const noop = reorderPhotoInSpread(movedMid, 'sp-1', 0, 99);
  assert.deepEqual(
    noop.spreads[0].photos.map((p) => p.id),
    [ids[0], ids[2], ids[1]],
  );
  const same = reorderPhotoInSpread(movedMid, 'sp-1', 1, 1);
  assert.deepEqual(
    same.spreads[0].photos.map((p) => p.id),
    [ids[0], ids[2], ids[1]],
  );
});

test('serializeBookState and parseImportedBookState round-trip uploaded photos and reject invalid JSON', () => {
  const state = createFixture();
  state.spreads[0].photos[0].imageUrl = 'data:image/jpeg;base64,ABC123';
  const json = serializeBookState(state);
  const restored = parseImportedBookState(json, createFixture());
  assert.ok(restored);
  assert.equal(restored.spreads[0].photos[0].imageUrl, 'data:image/jpeg;base64,ABC123');
  assert.equal(parseImportedBookState('not json', createFixture()), null);
  assert.equal(parseImportedBookState('{"bad":true}', createFixture()), null);
});

test('parseChapterBlocks distinguishes h3, bold labels, bullets, and paragraphs', () => {
  const blocks = parseChapterBlocks(
    '### 小標題\n\n**工作與職涯**\n\n- 第一項重點\n- 第二項重點\n\n一段普通文字。',
  );
  assert.deepEqual(
    blocks.map((b) => b.type),
    ['h3', 'label', 'bullet', 'bullet', 'paragraph'],
  );
});

test('paginateChapter splits long chapters across multiple pages and buildBookViews tracks subPage progress', () => {
  const state = createFixture();
  const longBody = Array.from({ length: 18 }, (_, i) =>
    `這是第 ${i + 1} 段測試文字，用來確認當一個章節的文字超過單頁高度時，會自動換頁而不會出現捲軸。`,
  ).join('\n\n');
  state.spreads[0].body = longBody;

  const pages = paginateChapter(state.spreads[0]);
  assert.ok(pages.length >= 2, `Expected multiple pages, got ${pages.length}`);
  assert.equal(pages[0].isFirstSubPage, true);
  assert.equal(pages[1].isFirstSubPage, false);

  const views = buildBookViews(state);
  assert.equal(views[0].kind, 'cover');
  assert.equal(views[views.length - 1].kind, 'back');
  assert.equal(getChapterStartViewIndex(views, 0), 1);
  assert.equal(getChapterStartViewIndex(views, 1), 1 + pages.length);
});

