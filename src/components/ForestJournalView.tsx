import {
  ChevronLeft,
  ChevronRight,
  Edit3,
  Feather,
  Images,
  Maximize2,
  Plus,
  X,
} from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';
import type {
  BookTab,
  ChapterBlock,
  ChapterPageLayout,
  MemorySpread,
} from '../types/book';
import {
  getGalleryPagePhotos,
  PHOTOS_PER_GALLERY_PAGE,
  toRomanNumeral,
} from '../utils/bookStore';
import { BotanicalSketchCard } from './BotanicalIllustrations';
import { PhotoPolaroid } from './PhotoPolaroid';
import { StickyNote } from './StickyNote';

interface ForestJournalViewProps {
  bookTitle: string;
  spreads: MemorySpread[];
  spreadIndex: number;
  subPageIndex: number;
  totalSubPages: number;
  layout: ChapterPageLayout;
  leftPageNum: number;
  rightPageNum: number;
  activeTab: BookTab;
  galleryPageIndex: number;
  isPresenting: boolean;
  flipClassName?: string;
  onChangeTab: (tab: BookTab) => void;
  onChangeGalleryPage: (pageIndex: number) => void;
  onSelectChapter: (spreadIndex: number) => void;
  onGoHome: () => void;
  onGoBackCover: () => void;
  onOpenPhoto: (photoId: string) => void;
  onEditSpread: () => void;
  onAddSpread: () => void;
  onAddPhoto: () => void;
  onReorderPhoto: (fromIndex: number, toIndex: number) => void;
}

function isPreFeatheredWatercolor(url?: string): boolean {
  if (!url) return false;
  return url.includes('/storybook_');
}

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#3f3023]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function renderChapterBlocks(blocks: ChapterBlock[], isFirstSubPage: boolean) {
  if (blocks.length === 0) return null;

  return (
    <div className="space-y-2.5">
      {blocks.map((block, idx) => {
        if (block.type === 'h3') {
          return (
            <h2
              key={idx}
              className={`font-book border-b border-[#d4c6ae]/75 pb-1 text-[16.5px] font-bold tracking-wide text-[#42573e] ${
                idx === 0 ? 'mt-0' : 'mt-3.5'
              }`}
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === 'label') {
          // Treat longer standalone bold lines as emphatic closing statements
          const isLongStatement = block.text.length > 14;
          if (isLongStatement) {
            return (
              <p
                key={idx}
                className="text-[13.5px] font-bold leading-[1.72] tracking-[0.02em] text-[#3d4f38]"
              >
                {block.text}
              </p>
            );
          }
          return (
            <p
              key={idx}
              className={`flex items-center gap-1.5 text-[13.5px] font-bold tracking-[0.06em] text-[#4e3b2a] ${
                idx === 0 ? 'mt-0' : 'mt-2.5'
              }`}
            >
              <span aria-hidden="true" className="text-[10px] text-[#5c7554]">
                ✦
              </span>
              <span>{block.text}</span>
            </p>
          );
        }

        if (block.type === 'bullet') {
          return (
            <div
              key={idx}
              className="flex items-start gap-2 pl-0.5 text-[13px] leading-[1.7] text-[#524032]"
            >
              <span
                aria-hidden="true"
                className="mt-[0.58em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#647a5b]"
              />
              <p className="min-w-0 flex-1">{renderInlineBold(block.text)}</p>
            </div>
          );
        }

        return (
          <p
            key={idx}
            className={`${
              isFirstSubPage ? 'text-[13.5px] leading-[1.72]' : 'text-[13.5px] leading-[1.74]'
            } text-[#524032]`}
          >
            {renderInlineBold(block.text)}
          </p>
        );
      })}
    </div>
  );
}

const RING_SIZE = 36;
const RING_RADIUS = 16.4;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ForestJournalView({
  bookTitle,
  spreads,
  spreadIndex,
  subPageIndex,
  totalSubPages,
  layout,
  leftPageNum,
  rightPageNum,
  activeTab,
  galleryPageIndex,
  isPresenting,
  flipClassName = '',
  onChangeTab,
  onChangeGalleryPage,
  onSelectChapter,
  onGoHome,
  onGoBackCover,
  onOpenPhoto,
  onEditSpread,
  onAddSpread,
  onAddPhoto,
  onReorderPhoto,
}: ForestJournalViewProps) {
  const spread = spreads[spreadIndex];
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedPhotoIdx(0);
    setImageError(false);
    setDraggingIndex(null);
    setDragOverIndex(null);
  }, [spreadIndex]);

  useEffect(() => {
    setDraggingIndex(null);
    setDragOverIndex(null);
  }, [galleryPageIndex, activeTab]);

  useEffect(() => {
    setImageError(false);
  }, [selectedPhotoIdx]);

  if (!spread) return null;

  const featuredPhoto =
    spread.photos[selectedPhotoIdx] ?? spread.photos[0] ?? null;

  const gallerySlice = getGalleryPagePhotos(spread.photos, galleryPageIndex);
  const leftGalleryPhotos = gallerySlice.items.slice(0, 4);
  const rightGalleryPhotos = gallerySlice.items.slice(4, PHOTOS_PER_GALLERY_PAGE);
  const hasMultipleGalleryPages = gallerySlice.totalPages > 1;

  const leftTabs: Array<{
    id: BookTab;
    label: string;
    icon: typeof Feather;
    activeBg: string;
    idleBg: string;
  }> = [
    {
      id: 'story',
      label: '書頁故事',
      icon: Feather,
      activeBg: 'bg-[#9f5d4b] text-[#faf4ea] border-[#824939]',
      idleBg: 'bg-[#b37e6d]/90 text-[#f7efe4] border-[#8f5e4f]/70 hover:bg-[#9f5d4b]',
    },
    {
      id: 'gallery',
      label: '典藏相簿',
      icon: Images,
      activeBg: 'bg-[#587f7c] text-[#faf4ea] border-[#426562]',
      idleBg: 'bg-[#739693]/90 text-[#f4f7f5] border-[#537471]/70 hover:bg-[#587f7c]',
    },
  ];

  const hasFeaturedImage = Boolean(featuredPhoto?.imageUrl) && !imageError;
  const isPrePainted = isPreFeatheredWatercolor(featuredPhoto?.imageUrl);
  const hasStoryText =
    layout.leftBlocks.length > 0 || layout.rightBlocks.length > 0;

  return (
    <article
      aria-label={`${spread.chapterLabel} ${spread.title}`}
      className={`relative mx-auto w-full ${
        isPresenting ? 'max-w-[1220px]' : 'max-w-[1180px]'
      } ${flipClassName}`}
    >
      {/* Left-edge stacked matte cloth bookmark tabs */}
      <div
        role="tablist"
        aria-label="手札分頁切換"
        className="relative z-20 mb-2 flex items-center justify-center gap-2 lg:absolute lg:-left-[50px] lg:top-[96px] lg:mb-0 lg:flex-col lg:items-end lg:gap-2.5"
      >
        {leftTabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              title={tab.label}
              onClick={() => onChangeTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 rounded-[4px] border px-3.5 py-2 text-xs font-medium shadow-[0_2px_6px_rgba(62,48,36,0.16)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f] lg:h-[58px] lg:rounded-l-[6px] lg:rounded-r-none lg:border-r-0 lg:px-0 ${
                active
                  ? `${tab.activeBg} lg:w-[54px]`
                  : `${tab.idleBg} lg:w-[44px]`
              }`}
            >
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              <span className="lg:sr-only">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Outer cloth hardcover binding board with delicate inner overhang */}
      <div className="storybook-cover-rim relative z-10 rounded-[12px] border border-[#514131]/85 p-2 pb-2.5 sm:p-2.5 sm:pb-3">
        {/* Top overhanging paper title tab & quiet [✕] return-to-cover button */}
        <div className="relative -mt-5 mb-1.5 flex items-center justify-between px-2 sm:-mt-6 sm:mb-0 sm:px-5">
          <div className="inline-flex items-center gap-2 rounded-t-[6px] rounded-b-[2px] border border-[#b5a284] bg-[#f2ede2] px-4 py-1 text-xs font-semibold tracking-[0.14em] text-[#4e3d2d] shadow-[0_2px_6px_rgba(58,48,36,0.16)] sm:px-5 sm:py-1.5">
            <span aria-hidden="true" className="text-[#546b4f]">
              ✦
            </span>
            <span>{bookTitle}</span>
          </div>

          <button
            type="button"
            onClick={onGoHome}
            aria-label="合上手札回到封面"
            title="回到封面"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#b5a284] bg-[#f2ede2] text-[#594635] shadow-[0_2px_5px_rgba(58,48,36,0.16)] transition-colors hover:bg-[#e5dcc9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Continuous multi-tiered stacked page block envelope */}
        <div className="page-block-outer relative rounded-[7px] px-[3px] pb-[6px] pt-[1px] sm:px-[4px] sm:pb-[8px] sm:pt-[1px]">
          <div
            aria-hidden="true"
            className="page-block-mid-side pointer-events-none absolute inset-y-[3px] left-0 w-[13px] rounded-l-[6px] sm:inset-y-[4px] sm:w-[15px]"
          />
          <div
            aria-hidden="true"
            className="page-block-mid-side-right pointer-events-none absolute inset-y-[3px] right-0 w-[13px] rounded-r-[6px] sm:inset-y-[4px] sm:w-[15px]"
          />
          <div
            aria-hidden="true"
            className="page-block-mid-bottom pointer-events-none absolute inset-x-[4px] bottom-0 h-[10px] rounded-b-[6px] sm:inset-x-[6px] sm:h-[11px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 rounded-bl-[7px]"
            style={{
              background:
                'linear-gradient(225deg, transparent 44%, rgba(108, 86, 62, 0.24) 50%, rgba(164, 142, 114, 0.28) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 rounded-br-[7px]"
            style={{
              background:
                'linear-gradient(135deg, transparent 44%, rgba(108, 86, 62, 0.24) 50%, rgba(164, 142, 114, 0.28) 100%)',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 hidden h-[11px] w-14 -translate-x-1/2 lg:block"
            style={{
              background:
                'radial-gradient(ellipse 50% 95% at 50% 100%, rgba(76, 58, 40, 0.34) 0%, rgba(110, 88, 64, 0.14) 52%, transparent 80%)',
            }}
          />

          {/* Secondary lifted inner sheet tier hugging directly beneath the top spread */}
          <div className="relative z-10 rounded-[5px] border border-[#bfb096]/90 bg-[#ebe4d4] px-[4px] pb-[3px] shadow-[0_2px_4px_rgba(68,52,36,0.18)] sm:px-[5px] sm:pb-[4px]">
            {/* Open Two-Page Matte Cotton Paper Spread */}
            <div className="relative overflow-hidden rounded-[4px] border border-[#cabba1] bg-[#f2ede2] shadow-[0_1px_2px_rgba(72,56,40,0.12)]">
              {/* Top Roman-numeral chapter ribbon with circular pie/ring reading progress */}
              <div className="relative z-20 flex items-center justify-center gap-2 border-b border-[#d6c9b2] bg-[#ede6d6]/95 px-4 py-2 sm:gap-3.5">
                <button
                  type="button"
                  disabled={spreadIndex === 0}
                  onClick={() => onSelectChapter(spreadIndex - 1)}
                  aria-label="上一章"
                  title="跳至上一章第一頁"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#c5b598] bg-[#f5f0e4] text-[#5e4a38] transition-colors hover:border-[#8e785a] hover:bg-[#eae1ce] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <div
                  className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
                  role="group"
                  aria-label="章節切換"
                >
                  {spreads.map((item, idx) => {
                    const isActive = idx === spreadIndex;
                    const roman = toRomanNumeral(idx + 1);
                    const progressRatio = isActive
                      ? (subPageIndex + 1) / Math.max(1, totalSubPages)
                      : idx < spreadIndex
                        ? 1
                        : 0;
                    const dashOffset = RING_CIRCUMFERENCE * (1 - progressRatio);
                    const ringStroke = isActive ? '#4f694a' : '#8b9d84';
                    const tooltip =
                      isActive && totalSubPages > 1
                        ? `${item.chapterLabel} · ${item.orbTitle}（第 ${subPageIndex + 1} / ${totalSubPages} 頁）`
                        : `${item.chapterLabel} · ${item.orbTitle}（前往第 1 頁）`;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectChapter(idx)}
                        aria-label={tooltip}
                        aria-current={isActive ? 'page' : undefined}
                        title={tooltip}
                        className={`relative flex h-9 w-9 items-center justify-center rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f] ${
                          isActive
                            ? 'bg-[#fbf8f0] text-[#3a4b35]'
                            : 'bg-[#f2ede2]/85 text-[#7d6a54] hover:text-[#4e3d2d]'
                        }`}
                        style={{ fontFamily: 'var(--font-display-num)' }}
                      >
                        <svg
                          viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                          aria-hidden="true"
                        >
                          <circle
                            cx={RING_SIZE / 2}
                            cy={RING_SIZE / 2}
                            r={RING_RADIUS}
                            fill="none"
                            stroke="#d4c6ae"
                            strokeWidth="2.1"
                          />
                          {progressRatio > 0 && (
                            <circle
                              cx={RING_SIZE / 2}
                              cy={RING_SIZE / 2}
                              r={RING_RADIUS}
                              fill="none"
                              stroke={ringStroke}
                              strokeWidth={isActive ? '2.8' : '2.1'}
                              strokeLinecap="round"
                              strokeDasharray={RING_CIRCUMFERENCE}
                              strokeDashoffset={dashOffset}
                              className="transition-[stroke-dashoffset] duration-300 ease-out"
                            />
                          )}
                        </svg>
                        <span
                          className={`relative z-10 ${
                            isActive ? 'text-[15px] font-bold' : 'text-[13.5px]'
                          }`}
                        >
                          {roman}
                        </span>
                      </button>
                    );
                  })}

                  {!isPresenting && (
                    <button
                      type="button"
                      onClick={onAddSpread}
                      title="新增一頁空白章節"
                      aria-label="新增一頁空白章節"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-[#a6957b] text-[#6d5b45] transition-colors hover:border-[#546b4f] hover:bg-[#e5e9da] hover:text-[#3e5239]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    spreadIndex < spreads.length - 1
                      ? onSelectChapter(spreadIndex + 1)
                      : onGoBackCover()
                  }
                  aria-label={spreadIndex < spreads.length - 1 ? '下一章' : '前往封底'}
                  title={
                    spreadIndex < spreads.length - 1
                      ? '跳至下一章第一頁'
                      : '前往封底'
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#c5b598] bg-[#f5f0e4] text-[#5e4a38] transition-colors hover:border-[#8e785a] hover:bg-[#eae1ce]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Fixed-height Two-Page Spread Grid — ZERO scrollbars allowed inside any page */}
              <div className="relative grid grid-cols-1 lg:h-[550px] lg:grid-cols-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#52402e]/15 to-transparent lg:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-px -translate-x-1/2 bg-[#7a644e]/25 lg:block"
                />

                {/* LEFT PAGE */}
                <div className="paper-page-left relative flex min-h-0 flex-col justify-between overflow-hidden px-6 py-4 sm:px-7 sm:py-5 lg:pr-9">
                  {activeTab === 'story' && layout.isFirstSubPage && (
                    <div className="my-auto flex flex-col items-center">
                      <div className="sketch-pressed-frame relative w-full max-w-[444px] bg-[#f2ede2] p-3.5 sm:p-4">
                        {featuredPhoto ? (
                          <button
                            type="button"
                            onClick={() => onOpenPhoto(featuredPhoto.id)}
                            aria-label={`放大查看照片故事：${featuredPhoto.title}`}
                            className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#546b4f]"
                          >
                            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#f2ede2]">
                              {hasFeaturedImage ? (
                                isPrePainted ? (
                                  <img
                                    src={featuredPhoto.imageUrl}
                                    alt={featuredPhoto.title}
                                    referrerPolicy="no-referrer"
                                    onError={() => setImageError(true)}
                                    className="h-full w-full scale-[1.06] object-contain object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.09]"
                                    style={{
                                      filter: 'brightness(1.09) contrast(1.06)',
                                      maskImage:
                                        'radial-gradient(ellipse 46% 45% at 50% 50%, black 76%, rgba(0,0,0,0.45) 90%, transparent 99%)',
                                      WebkitMaskImage:
                                        'radial-gradient(ellipse 46% 45% at 50% 50%, black 76%, rgba(0,0,0,0.45) 90%, transparent 99%)',
                                    }}
                                  />
                                ) : (
                                  <div className="relative flex h-full w-full items-center justify-center p-1">
                                    <img
                                      src={featuredPhoto.imageUrl}
                                      alt={featuredPhoto.title}
                                      referrerPolicy="no-referrer"
                                      onError={() => setImageError(true)}
                                      className="max-h-full max-w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                  </div>
                                )
                              ) : (
                                <BotanicalSketchCard
                                  variant={featuredPhoto.sketchVariant ?? 'fern'}
                                  title={featuredPhoto.title}
                                  isPlaceholder={
                                    !isPresenting && featuredPhoto.isPlaceholder
                                  }
                                />
                              )}

                              <span
                                aria-hidden="true"
                                className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#4e3d2d]/60 text-[#f6f1e6] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                              </span>
                            </div>

                            <div className="mt-2 px-1">
                              <p className="font-book truncate text-[15px] font-semibold text-[#4e3d2d]">
                                {featuredPhoto.title}
                              </p>
                              {(featuredPhoto.story || featuredPhoto.caption) && (
                                <p className="mt-0.5 truncate text-[12px] text-[#7a6753]">
                                  {featuredPhoto.story || featuredPhoto.caption}
                                </p>
                              )}
                            </div>
                          </button>
                        ) : (
                          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center p-6 text-center">
                            <p className="font-book text-sm text-[#76624e]">
                              尚無插畫或照片
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-3 flex w-full max-w-[444px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {spread.photos.slice(0, 3).map((ph, idx) => {
                            const active = idx === selectedPhotoIdx;
                            return (
                              <button
                                key={ph.id}
                                type="button"
                                onClick={() => setSelectedPhotoIdx(idx)}
                                className={`max-w-[140px] truncate text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f] ${
                                  active
                                    ? 'font-semibold text-[#3f523a] underline decoration-[#546b4f] decoration-[1.5px] underline-offset-4'
                                    : 'text-[#7c6954] hover:text-[#4e3d2d]'
                                }`}
                              >
                                {ph.title}
                              </button>
                            );
                          })}
                          {spread.photos.length > 3 && (
                            <button
                              type="button"
                              onClick={() => onChangeTab('gallery')}
                              className="text-xs text-[#587f7c] underline-offset-4 hover:underline"
                            >
                              全部 {spread.photos.length} 張
                            </button>
                          )}
                        </div>

                        {!isPresenting && (
                          <button
                            type="button"
                            onClick={onAddPhoto}
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#4a6144] hover:text-[#33462e] hover:underline hover:underline-offset-4"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            貼上照片
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'story' && !layout.isFirstSubPage && (
                    <div
                      className="flex min-h-0 flex-1 flex-col"
                      data-story-column="left"
                    >
                      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#d4c6ae]/70 pb-1.5 text-xs text-[#7a6651]">
                        <span className="truncate tracking-[0.08em]">
                          {spread.chapterLabel} · {spread.title}
                        </span>
                        <span className="shrink-0 text-[11px] tabular-nums">
                          {spread.orbDateRange}
                        </span>
                      </div>
                      <div className="min-h-0 flex-1">
                        {renderChapterBlocks(layout.leftBlocks, false)}
                      </div>
                    </div>
                  )}

                  {activeTab === 'gallery' && (
                    <div className="flex min-h-0 flex-1 flex-col">
                      <div className="mb-2.5 flex items-baseline justify-between gap-2">
                        <h2 className="font-book text-lg font-bold text-[#4e3d2d]">
                          {spread.chapterLabel} · 典藏相簿
                        </h2>
                        <span className="text-[11px] text-[#7a6753] tabular-nums">
                          共 {spread.photos.length} 張
                          {hasMultipleGalleryPages
                            ? ` · 相簿 ${gallerySlice.pageIndex + 1} / ${gallerySlice.totalPages} 頁`
                            : ''}
                        </span>
                      </div>

                      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3">
                        {Array.from({ length: 4 }).map((_, slotIdx) => {
                          const photo = leftGalleryPhotos[slotIdx];
                          const globalIndex =
                            gallerySlice.pageIndex * PHOTOS_PER_GALLERY_PAGE + slotIdx;
                          if (photo) {
                            return (
                              <PhotoPolaroid
                                key={photo.id}
                                photo={photo}
                                onOpen={onOpenPhoto}
                                gridTile
                                isPresenting={isPresenting}
                                photoIndex={globalIndex}
                                totalPhotos={spread.photos.length}
                                isDragging={draggingIndex === globalIndex}
                                isDragTarget={
                                  dragOverIndex === globalIndex &&
                                  draggingIndex !== null &&
                                  draggingIndex !== globalIndex
                                }
                                onDragStartTile={setDraggingIndex}
                                onDragEnterTile={setDragOverIndex}
                                onDropOnTile={(targetIdx) => {
                                  if (
                                    draggingIndex !== null &&
                                    draggingIndex !== targetIdx
                                  ) {
                                    onReorderPhoto(draggingIndex, targetIdx);
                                  }
                                  setDraggingIndex(null);
                                  setDragOverIndex(null);
                                }}
                                onDragEndTile={() => {
                                  setDraggingIndex(null);
                                  setDragOverIndex(null);
                                }}
                                onMoveTile={onReorderPhoto}
                              />
                            );
                          }
                          if (!isPresenting) {
                            return (
                              <button
                                key={`left-empty-${slotIdx}`}
                                type="button"
                                onClick={onAddPhoto}
                                className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-[3px] border border-dashed border-[#c3b397] bg-[#ede7d9]/55 text-xs text-[#8a755f] transition-colors hover:border-[#546b4f] hover:bg-[#e4eadb]/65 hover:text-[#41573c]"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                                <span>新增照片</span>
                              </button>
                            );
                          }
                          return <div key={`left-blank-${slotIdx}`} aria-hidden="true" />;
                        })}
                      </div>
                    </div>
                  )}

                  {/* Minimal left page footer */}
                  <div className="mt-3 flex shrink-0 items-center justify-between border-t border-[#d4c6ae]/70 pt-2 text-[11.5px] text-[#7b6853]">
                    <span className="truncate">{spread.orbTitle}</span>
                    <span
                      className="text-sm font-medium tabular-nums"
                      style={{ fontFamily: 'var(--font-display-num)' }}
                    >
                      {leftPageNum}
                    </span>
                  </div>
                </div>

                <div className="h-px w-full bg-[#d4c6ae] lg:hidden" aria-hidden="true" />

                {/* RIGHT PAGE */}
                <div className="paper-page-right relative flex min-h-0 flex-col justify-between overflow-hidden px-6 py-4 sm:px-7 sm:py-5 lg:pl-9">
                  {activeTab === 'story' && layout.isFirstSubPage && (
                    <div
                      className="flex min-h-0 flex-1 flex-col"
                      data-story-column="right"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#796551]">
                        <div className="flex items-center gap-2 tracking-[0.1em]">
                          <span>{spread.chapterLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{spread.seasonLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{spread.orbDateRange}</span>
                        </div>
                        <span className="text-[11px] tracking-wide tabular-nums">
                          {totalSubPages > 1
                            ? `第 ${subPageIndex + 1} / ${totalSubPages} 頁`
                            : `第 ${spreadIndex + 1} / ${spreads.length} 章`}
                        </span>
                      </div>

                      <h1 className="font-book mt-1.5 text-balance text-2xl font-bold leading-snug tracking-wide text-[#4e3d2d] sm:text-[26px]">
                        {spread.title}
                      </h1>

                      <div className="my-2.5 flex items-center gap-2" aria-hidden="true">
                        <span className="h-px flex-1 bg-[#cbbca2]" />
                        <span className="text-[10px] text-[#9b8464]">✦</span>
                        <span className="h-px w-12 bg-[#cbbca2]" />
                      </div>

                      <div className="min-h-0 flex-1">
                        {hasStoryText ? (
                          renderChapterBlocks(layout.rightBlocks, true)
                        ) : (
                          <p className="text-[13.5px] leading-[1.78] text-[#8a7661]">
                            {isPresenting
                              ? '這一頁尚未填入故事文字。'
                              : '點擊「編輯本頁」，寫下屬於這一章的文字與心情。'}
                          </p>
                        )}

                        {layout.showStickyNoteOnRight && (
                          <StickyNote
                            note={spread.stickyNote}
                            isPresenting={isPresenting}
                            onEditClick={onEditSpread}
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'story' && !layout.isFirstSubPage && (
                    <div
                      className="flex min-h-0 flex-1 flex-col"
                      data-story-column="right"
                    >
                      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#d4c6ae]/70 pb-1.5 text-xs text-[#7a6651]">
                        <span className="tracking-[0.08em]">
                          {spread.chapterLabel} · 續頁
                        </span>
                        <span className="text-[11px] tabular-nums">
                          第 {subPageIndex + 1} / {totalSubPages} 頁
                        </span>
                      </div>
                      <div className="min-h-0 flex-1">
                        {layout.rightBlocks.length > 0 ? (
                          renderChapterBlocks(layout.rightBlocks, false)
                        ) : (
                          <div className="flex h-full items-center justify-center text-center">
                            <p className="font-book text-sm tracking-[0.14em] text-[#9a866f]">
                              — {spread.chapterLabel} 完 —
                            </p>
                          </div>
                        )}

                        {layout.showStickyNoteOnRight && (
                          <StickyNote
                            note={spread.stickyNote}
                            isPresenting={isPresenting}
                            onEditClick={onEditSpread}
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'gallery' && (
                    <div className="flex min-h-0 flex-1 flex-col">
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#7a6753]">
                            {!isPresenting && spread.photos.length > 1
                              ? '拖曳可調整順序 · 點開檢視原圖'
                              : '點開照片可檢視原圖'}
                          </span>
                          {hasMultipleGalleryPages && (
                            <div
                              className="inline-flex items-center gap-1 rounded-[4px] border border-[#cbbda3] bg-[#f4efe4] px-1 py-0.5 text-[11px] text-[#534232]"
                              role="group"
                              aria-label="相簿內部翻頁"
                            >
                              <button
                                type="button"
                                disabled={gallerySlice.pageIndex === 0}
                                onClick={() =>
                                  onChangeGalleryPage(gallerySlice.pageIndex - 1)
                                }
                                aria-label="相簿上一頁"
                                className="flex h-5 w-5 items-center justify-center rounded hover:bg-[#e5dcc9] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="px-1 tabular-nums">
                                {gallerySlice.pageIndex + 1} / {gallerySlice.totalPages}
                              </span>
                              <button
                                type="button"
                                disabled={
                                  gallerySlice.pageIndex >= gallerySlice.totalPages - 1
                                }
                                onClick={() =>
                                  onChangeGalleryPage(gallerySlice.pageIndex + 1)
                                }
                                aria-label="相簿下一頁"
                                className="flex h-5 w-5 items-center justify-center rounded hover:bg-[#e5dcc9] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </div>
                        {!isPresenting && (
                          <button
                            type="button"
                            onClick={onAddPhoto}
                            className="inline-flex min-h-[28px] items-center gap-1 rounded-[4px] border border-[#546b4f]/50 bg-[#e6ebdc] px-2.5 py-0.5 text-[11px] font-medium text-[#3b4f36] hover:bg-[#dae3cc]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                            新增照片
                          </button>
                        )}
                      </div>

                      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3">
                        {Array.from({ length: 4 }).map((_, slotIdx) => {
                          const photo = rightGalleryPhotos[slotIdx];
                          const globalIndex =
                            gallerySlice.pageIndex * PHOTOS_PER_GALLERY_PAGE +
                            4 +
                            slotIdx;
                          if (photo) {
                            return (
                              <PhotoPolaroid
                                key={photo.id}
                                photo={photo}
                                onOpen={onOpenPhoto}
                                gridTile
                                isPresenting={isPresenting}
                                photoIndex={globalIndex}
                                totalPhotos={spread.photos.length}
                                isDragging={draggingIndex === globalIndex}
                                isDragTarget={
                                  dragOverIndex === globalIndex &&
                                  draggingIndex !== null &&
                                  draggingIndex !== globalIndex
                                }
                                onDragStartTile={setDraggingIndex}
                                onDragEnterTile={setDragOverIndex}
                                onDropOnTile={(targetIdx) => {
                                  if (
                                    draggingIndex !== null &&
                                    draggingIndex !== targetIdx
                                  ) {
                                    onReorderPhoto(draggingIndex, targetIdx);
                                  }
                                  setDraggingIndex(null);
                                  setDragOverIndex(null);
                                }}
                                onDragEndTile={() => {
                                  setDraggingIndex(null);
                                  setDragOverIndex(null);
                                }}
                                onMoveTile={onReorderPhoto}
                              />
                            );
                          }
                          if (!isPresenting) {
                            return (
                              <button
                                key={`right-empty-${slotIdx}`}
                                type="button"
                                onClick={onAddPhoto}
                                className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-[3px] border border-dashed border-[#c3b397] bg-[#ede7d9]/55 text-xs text-[#8a755f] transition-colors hover:border-[#546b4f] hover:bg-[#e4eadb]/65 hover:text-[#41573c]"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                                <span>新增照片</span>
                              </button>
                            );
                          }
                          return <div key={`right-blank-${slotIdx}`} aria-hidden="true" />;
                        })}
                      </div>
                    </div>
                  )}

                  {/* Right page footer */}
                  <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#d4c6ae]/70 pt-2">
                    <div className="flex items-center gap-3">
                      {!isPresenting && activeTab === 'story' && (
                        <button
                          type="button"
                          onClick={onEditSpread}
                          className="storybook-btn-paper inline-flex min-h-[34px] items-center gap-1.5 rounded-[4px] px-3.5 py-1 text-xs font-medium"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          編輯本頁
                        </button>
                      )}
                      <span
                        className="text-sm font-medium text-[#7b6853] tabular-nums"
                        style={{ fontFamily: 'var(--font-display-num)' }}
                      >
                        {rightPageNum}
                      </span>
                    </div>

                    {activeTab === 'story' && featuredPhoto && layout.isFirstSubPage && (
                      <button
                        type="button"
                        onClick={() => onOpenPhoto(featuredPhoto.id)}
                        className="storybook-btn-moss inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] px-5 py-1.5 text-xs font-semibold tracking-wider sm:text-[13px]"
                      >
                        查看照片故事
                      </button>
                    )}

                    {activeTab === 'gallery' && (
                      <button
                        type="button"
                        onClick={() => onChangeTab('story')}
                        className="storybook-btn-moss inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] px-5 py-1.5 text-xs font-semibold tracking-wider sm:text-[13px]"
                      >
                        返回書頁故事
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
