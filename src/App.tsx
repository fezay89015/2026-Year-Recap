import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Book,
  ChevronLeft,
  ChevronRight,
  Download,
  PencilLine,
  Play,
  Upload,
} from 'lucide-react';
import { AkashaIndexRail } from './components/AkashaIndexRail';
import { AmbientForest } from './components/AmbientForest';
import { BackCover } from './components/BackCover';
import { BookCover } from './components/BookCover';
import { CoverEditorDrawer } from './components/CoverEditorDrawer';
import { ForestJournalView } from './components/ForestJournalView';
import { PageEditorDrawer } from './components/PageEditorDrawer';
import { PhotoLightboxModal } from './components/PhotoLightboxModal';
import { INITIAL_BOOK_STATE } from './data/initialBook';
import type {
  BookCoverMeta,
  BookState,
  BookTab,
  MemoryPhoto,
  MemorySpread,
} from './types/book';
import {
  addPhotoToSpread,
  addSpread,
  buildBookViews,
  deletePhotoFromSpread,
  deleteSpreadById,
  getChapterStartViewIndex,
  getTotalGalleryPages,
  loadBookState,
  parseImportedBookState,
  PHOTOS_PER_GALLERY_PAGE,
  reorderPhotoInSpread,
  saveBookState,
  serializeBookState,
  updateCoverMeta,
  updatePhotoInSpread,
  updateSpread,
} from './utils/bookStore';

type FlipDirection = 'next' | 'prev' | null;

export default function App() {
  const [book, setBook] = useState<BookState>(() => loadBookState(INITIAL_BOOK_STATE));
  const [viewIndex, setViewIndex] = useState<number>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' || params.get('tab') === 'gallery') {
      return 1;
    }
    return 0;
  });
  const [bookTab, setBookTab] = useState<BookTab>(() => {
    const tab = new URLSearchParams(window.location.search).get('tab');
    return tab === 'gallery' ? 'gallery' : 'story';
  });
  const [galleryPageIndex, setGalleryPageIndex] = useState(0);
  const [isPresenting, setIsPresenting] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('view') === 'share';
  });
  const [flipDirection, setFlipDirection] = useState<FlipDirection>(null);
  const [turnSeq, setTurnSeq] = useState(0);

  const [editorOpen, setEditorOpen] = useState(false);
  const [coverEditorOpen, setCoverEditorOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    photoId: string;
    startInEdit: boolean;
  } | null>(null);
  const [toastText, setToastText] = useState('');
  const toastTimerRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const showNotice = useCallback((message: string) => {
    setToastText(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastText('');
      toastTimerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const persistBook = useCallback(
    (next: BookState, notice?: string) => {
      setBook(next);
      const ok = saveBookState(next);
      if (!ok) {
        showNotice('瀏覽器空間不足，請改用較小圖片');
      } else if (notice) {
        showNotice(notice);
      }
    },
    [showNotice],
  );

  const views = useMemo(() => buildBookViews(book), [book]);
  const totalViews = views.length;
  const safeViewIndex = Math.max(0, Math.min(totalViews - 1, viewIndex));
  const currentView = views[safeViewIndex];

  const isCover = currentView.kind === 'cover';
  const isBackCover = currentView.kind === 'back';
  const activeSpreadIdx =
    currentView.kind === 'chapter' ? currentView.spreadIndex : null;
  const activeSpread =
    activeSpreadIdx !== null ? book.spreads[activeSpreadIdx] : null;

  const navigateTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalViews - 1, target));
      if (clamped === safeViewIndex) return;
      setFlipDirection(clamped > safeViewIndex ? 'next' : 'prev');
      setTurnSeq((s) => s + 1);
      setViewIndex(clamped);
    },
    [safeViewIndex, totalViews],
  );

  const handleSelectChapter = useCallback(
    (spreadIdx: number) => {
      const target = getChapterStartViewIndex(views, spreadIdx);
      setBookTab('story');
      setGalleryPageIndex(0);
      navigateTo(target);
    },
    [navigateTo, views],
  );

  const handleOpenBook = () => {
    setBookTab('story');
    setGalleryPageIndex(0);
    navigateTo(1);
  };

  const handleEnterSharing = () => {
    setEditorOpen(false);
    setCoverEditorOpen(false);
    setLightboxState(null);
    setIsPresenting(true);
  };

  const handleExitSharing = () => {
    setIsPresenting(false);
  };

  const hasOpenModal = editorOpen || coverEditorOpen || Boolean(lightboxState);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (hasOpenModal) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || (isPresenting && e.key === ' ')) {
        e.preventDefault();
        navigateTo(safeViewIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        navigateTo(safeViewIndex - 1);
      } else if (isPresenting && e.key === 'Escape') {
        setIsPresenting(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [hasOpenModal, isPresenting, navigateTo, safeViewIndex]);

  const handleSaveSpread = (patch: {
    chapterLabel: string;
    seasonLabel: string;
    orbTitle: string;
    orbMood: MemorySpread['orbMood'];
    orbDateRange: string;
    title: string;
    body: string;
    stickyNote: MemorySpread['stickyNote'];
  }) => {
    if (!activeSpread) return;
    const next = updateSpread(book, activeSpread.id, (spread) => ({
      ...spread,
      ...patch,
      isTemplate: false,
    }));
    persistBook(next, '已儲存本頁內容');
    setEditorOpen(false);
  };

  const handleSaveCover = (patch: Partial<BookCoverMeta>) => {
    const next = updateCoverMeta(book, patch);
    persistBook(next, '已儲存封面與封底文字');
    setCoverEditorOpen(false);
  };

  const handleDeleteSpread = () => {
    if (!activeSpread) return;
    const { nextState, changed } = deleteSpreadById(book, activeSpread.id);
    if (!changed) {
      showNotice('至少需要保留一個章節書頁');
      return;
    }
    const nextViews = buildBookViews(nextState);
    const fallbackSpreadIdx = Math.max(0, (activeSpreadIdx ?? 1) - 1);
    persistBook(nextState, '已刪除此書頁');
    setEditorOpen(false);
    setViewIndex(getChapterStartViewIndex(nextViews, fallbackSpreadIdx));
  };

  const handleAddSpread = () => {
    const { nextState } = addSpread(book);
    const nextViews = buildBookViews(nextState);
    const newStartIdx = getChapterStartViewIndex(
      nextViews,
      nextState.spreads.length - 1,
    );
    persistBook(nextState, '已新增空白預留書頁');
    setBookTab('story');
    setFlipDirection('next');
    setTurnSeq((s) => s + 1);
    setViewIndex(newStartIdx);
  };

  const handleAddPhotoToCurrent = () => {
    if (!activeSpread) return;
    const next = addPhotoToSpread(book, activeSpread.id, {
      title: '新的照片',
      caption: '',
      story: '',
      date: '',
      location: '',
      sketchVariant: 'acorn',
      isPlaceholder: true,
    });
    const updatedSpread = next.spreads.find((s) => s.id === activeSpread.id);
    const totalCount = updatedSpread?.photos.length ?? 1;
    const createdPhoto = updatedSpread?.photos[totalCount - 1];
    persistBook(next);
    setGalleryPageIndex(Math.floor((totalCount - 1) / PHOTOS_PER_GALLERY_PAGE));
    if (createdPhoto) {
      setLightboxState({ photoId: createdPhoto.id, startInEdit: true });
    }
  };

  const handleSavePhoto = (photoId: string, patch: Partial<MemoryPhoto>) => {
    if (!activeSpread) return;
    const next = updatePhotoInSpread(book, activeSpread.id, photoId, patch);
    persistBook(next, '已儲存照片');
  };

  const handleDeletePhoto = (photoId: string) => {
    if (!activeSpread) return;
    const next = deletePhotoFromSpread(book, activeSpread.id, photoId);
    const updatedSpread = next.spreads.find((s) => s.id === activeSpread.id);
    const nextTotalPages = getTotalGalleryPages(updatedSpread?.photos.length ?? 0);
    setGalleryPageIndex((prev) => Math.min(prev, nextTotalPages - 1));
    persistBook(next, '已移除照片');
    setLightboxState(null);
  };

  const handleReorderPhoto = (fromIndex: number, toIndex: number) => {
    if (!activeSpread || fromIndex === toIndex) return;
    const next = reorderPhotoInSpread(book, activeSpread.id, fromIndex, toIndex);
    persistBook(next, '已調整照片順序');
    if (bookTab === 'gallery') {
      setGalleryPageIndex(Math.floor(toIndex / PHOTOS_PER_GALLERY_PAGE));
    }
  };

  const handleExportBackup = () => {
    try {
      const json = serializeBookState(book);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${book.cover.year || '2026'}-${book.cover.title || '年度回顧'}-備份.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showNotice('已匯出整本書與照片備份');
    } catch {
      showNotice('匯出失敗，請再試一次');
    }
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const restored = parseImportedBookState(text, INITIAL_BOOK_STATE);
      if (!restored) {
        showNotice('備份檔格式不正確');
        return;
      }
      persistBook(restored, '已匯入整本書與所有照片');
      setGalleryPageIndex(0);
      setViewIndex(0);
    } catch {
      showNotice('讀取備份檔失敗');
    }
  };

  const flipClassName =
    flipDirection === 'next'
      ? 'animate-flip-next'
      : flipDirection === 'prev'
        ? 'animate-flip-prev'
        : '';

  const bottomBarMaxWidth = isBackCover
    ? 'max-w-[560px]'
    : isPresenting
      ? 'max-w-[1220px]'
      : 'max-w-[1180px]';

  return (
    <div className="relative flex min-h-screen flex-col text-[#4e3d2d]">
      <AmbientForest />

      {/* Minimal corner utility buttons: Cover return (when open) + Sharing toggle */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3 sm:px-6">
        <div>
          {!isCover && (
            <button
              type="button"
              onClick={() => navigateTo(0)}
              aria-label="回到封面"
              className="storybook-btn-paper pointer-events-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] px-3.5 py-1.5 text-xs font-medium"
            >
              <Book className="h-3.5 w-3.5 text-[#546b4f]" aria-hidden="true" />
              <span>回到封面</span>
            </button>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {!isPresenting ? (
            <>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportBackup}
                className="hidden"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                title="匯入先前下載的 JSON 備份檔"
                aria-label="匯入備份檔"
                className="storybook-btn-paper inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-medium"
              >
                <Upload className="h-3.5 w-3.5 text-[#546b4f]" aria-hidden="true" />
                <span className="hidden sm:inline">匯入備份</span>
              </button>
              <button
                type="button"
                onClick={handleExportBackup}
                title="將全部章節、文字、照片與順序下載成備份檔"
                aria-label="匯出備份檔"
                className="storybook-btn-paper inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-medium"
              >
                <Download className="h-3.5 w-3.5 text-[#546b4f]" aria-hidden="true" />
                <span className="hidden sm:inline">匯出備份</span>
              </button>
              <button
                type="button"
                onClick={handleEnterSharing}
                className="storybook-btn-moss inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] px-4 py-1.5 text-xs font-semibold tracking-wider"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                開始分享
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleExitSharing}
              className="storybook-btn-paper inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] px-3.5 py-1.5 text-xs font-medium"
            >
              <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
              返回編輯
            </button>
          )}
        </div>
      </div>

      {/* Main Stage: Book Cover -> Open Forest Journal -> Back Cover */}
      <main
        className={`book-stage relative z-10 flex flex-1 flex-col items-center justify-center px-3 pb-4 pt-14 sm:px-12 ${
          isCover ? 'lg:pt-10' : 'lg:pl-20 lg:pr-14 lg:pt-12'
        }`}
      >
        <div key={`${safeViewIndex}-${turnSeq}`} className="w-full">
          {isCover && (
            <BookCover
              cover={book.cover}
              isPresenting={isPresenting}
              onOpenBook={handleOpenBook}
              onEditCover={() => setCoverEditorOpen(true)}
              flipClassName={flipClassName}
            />
          )}

          {currentView.kind === 'chapter' && (
            <ForestJournalView
              bookTitle={book.cover.title}
              spreads={book.spreads}
              spreadIndex={currentView.spreadIndex}
              subPageIndex={currentView.subPageIndex}
              totalSubPages={currentView.totalSubPages}
              layout={currentView.layout}
              leftPageNum={currentView.viewIndex * 2 - 1}
              rightPageNum={currentView.viewIndex * 2}
              activeTab={bookTab}
              galleryPageIndex={galleryPageIndex}
              isPresenting={isPresenting}
              flipClassName={flipClassName}
              onChangeTab={(tab) => {
                setBookTab(tab);
                if (tab === 'gallery') {
                  setGalleryPageIndex(0);
                }
              }}
              onChangeGalleryPage={setGalleryPageIndex}
              onSelectChapter={handleSelectChapter}
              onGoHome={() => navigateTo(0)}
              onGoBackCover={() => navigateTo(totalViews - 1)}
              onOpenPhoto={(photoId) =>
                setLightboxState({ photoId, startInEdit: false })
              }
              onEditSpread={() => setEditorOpen(true)}
              onAddSpread={handleAddSpread}
              onAddPhoto={handleAddPhotoToCurrent}
              onReorderPhoto={handleReorderPhoto}
            />
          )}

          {isBackCover && (
            <BackCover
              cover={book.cover}
              isPresenting={isPresenting}
              onReturnCover={() => navigateTo(0)}
              onEditCover={() => setCoverEditorOpen(true)}
              flipClassName={flipClassName}
            />
          )}
        </div>

        {/* Bottom bar: Prev at book bottom-left, Dots centered in place, Next at book bottom-right */}
        {!isCover && (
          <div
            className={`mx-auto grid w-full ${bottomBarMaxWidth} grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 ${
              isPresenting ? 'mt-3' : 'mt-4'
            }`}
          >
            <button
              type="button"
              disabled={safeViewIndex === 0}
              onClick={() => navigateTo(safeViewIndex - 1)}
              aria-label="上一頁"
              className="storybook-btn-paper inline-flex min-h-[38px] justify-self-start items-center justify-center gap-1 whitespace-nowrap rounded-[5px] px-3.5 py-1.5 text-xs font-medium text-[#4e3d2d] transition-colors disabled:cursor-not-allowed disabled:opacity-35 sm:px-4 sm:text-[13px]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>上一頁</span>
            </button>

            <AkashaIndexRail
              spreads={book.spreads}
              isCover={isCover}
              isBackCover={isBackCover}
              activeSpreadIndex={activeSpreadIdx}
              onGoCover={() => navigateTo(0)}
              onGoBackCover={() => navigateTo(totalViews - 1)}
              onSelectChapter={handleSelectChapter}
            />

            <button
              type="button"
              disabled={safeViewIndex === totalViews - 1}
              onClick={() => navigateTo(safeViewIndex + 1)}
              aria-label="下一頁"
              className="storybook-btn-paper inline-flex min-h-[38px] justify-self-end items-center justify-center gap-1 whitespace-nowrap rounded-[5px] px-3.5 py-1.5 text-xs font-medium text-[#4e3d2d] transition-colors disabled:cursor-not-allowed disabled:opacity-35 sm:px-4 sm:text-[13px]"
            >
              <span>下一頁</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </main>

      {/* Quiet inline save feedback */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-[4px] border border-[#3f533b] bg-[#546b4f] px-4 py-2 text-xs font-medium text-[#f6f1e6] shadow-md"
        >
          {toastText}
        </div>
      )}

      {/* Editors & Lightbox */}
      {!isPresenting && editorOpen && activeSpread && (
        <PageEditorDrawer
          spread={activeSpread}
          canDelete={book.spreads.length > 1}
          onSave={handleSaveSpread}
          onDeleteSpread={handleDeleteSpread}
          onClose={() => setEditorOpen(false)}
        />
      )}

      {!isPresenting && coverEditorOpen && (
        <CoverEditorDrawer
          cover={book.cover}
          onSave={handleSaveCover}
          onClose={() => setCoverEditorOpen(false)}
        />
      )}

      {lightboxState && activeSpread && (
        <PhotoLightboxModal
          photos={activeSpread.photos}
          activePhotoId={lightboxState.photoId}
          chapterLabel={activeSpread.chapterLabel}
          orbTitle={activeSpread.orbTitle}
          orbMood={activeSpread.orbMood}
          startInEdit={lightboxState.startInEdit}
          isPresenting={isPresenting}
          onSelectPhoto={(photoId) =>
            setLightboxState({ photoId, startInEdit: false })
          }
          onSavePhoto={handleSavePhoto}
          onDeletePhoto={handleDeletePhoto}
          onMovePhoto={handleReorderPhoto}
          onClose={() => setLightboxState(null)}
        />
      )}
    </div>
  );
}
