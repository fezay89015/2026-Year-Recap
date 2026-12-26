import {
  BookOpen,
  Compass,
  List,
  PencilLine,
  Play,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import type { BookCoverMeta, MemorySpread } from '../types/book';
import { getSpreadCompletionRatio, toRomanNumeral } from '../utils/bookStore';
import {
  BotanicalSketchCard,
  ChapterCrestIcon,
  CheckSealBadge,
  GoldenOrbBadge,
} from './BotanicalIllustrations';

interface EventHubHomeProps {
  cover: BookCoverMeta;
  spreads: MemorySpread[];
  stats: {
    orbCount: number;
    photoCount: number;
    filledPhotoCount: number;
    noteCount: number;
  };
  questStats: {
    completed: number;
    total: number;
  };
  isPresenting: boolean;
  onOpenChapter: (spreadIndex: number) => void;
  onOpenQuests: () => void;
  onOpenOrbs: () => void;
  onOpenToc: () => void;
  onOpenAbout: () => void;
  onEditCover: () => void;
  onStartSharing: () => void;
  onExitSharing: () => void;
  flipClassName?: string;
}

const BANNER_ACCENT: Record<MemorySpread['orbMood'], { topWash: string; ribbon: string; bar: string }> = {
  moss: {
    topWash: 'from-[#dce9cc] via-[#eef3e2] to-[#f8f2e2]',
    ribbon: 'bg-[#3e5e3b] border-[#d9b45c]',
    bar: 'from-[#88b468] to-[#567c44]',
  },
  amber: {
    topWash: 'from-[#f4e4bc] via-[#faf0d6] to-[#f9f3e5]',
    ribbon: 'bg-[#7d581d] border-[#f0cf7b]',
    bar: 'from-[#f0c764] to-[#b88224]',
  },
  copper: {
    topWash: 'from-[#f1dcc6] via-[#f8ebdd] to-[#faf4e8]',
    ribbon: 'bg-[#754024] border-[#e6ae73]',
    bar: 'from-[#e0955a] to-[#a35429]',
  },
  honey: {
    topWash: 'from-[#eee4c8] via-[#f6efe0] to-[#faf4e6]',
    ribbon: 'bg-[#5c4a26] border-[#e3c06c]',
    bar: 'from-[#e8bd61] to-[#a87c29]',
  },
};

export function EventHubHome({
  cover,
  spreads,
  stats,
  questStats,
  isPresenting,
  onOpenChapter,
  onOpenQuests,
  onOpenOrbs,
  onOpenToc,
  onOpenAbout,
  onEditCover,
  onStartSharing,
  onExitSharing,
  flipClassName = '',
}: EventHubHomeProps) {
  // Highlight the middle banner (or index 2 if 5 spreads) like PDF page 2's hierarchical center plaque
  const defaultFocus = spreads.length >= 3 ? Math.floor((spreads.length - 1) / 2) : 0;
  const [focusedIdx, setFocusedIdx] = useState<number>(defaultFocus);

  const totalProgressPct =
    questStats.total > 0 ? Math.round((questStats.completed / questStats.total) * 100) : 0;

  return (
    <section
      aria-label="森林魔法典藏館活動首頁"
      className={`relative mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-between px-4 py-4 sm:px-7 sm:py-5 ${flipClassName}`}
    >
      {/* Top Game-Event Title Seal & Action Controls (NOT a generic website navbar) */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#e3be68]/75 bg-[#11241a]/90 shadow-[0_6px_18px_rgba(4,10,7,0.52)]">
            <GoldenOrbBadge mood="amber" size="md" />
          </div>
          <div>
            <div className="flex items-baseline gap-2.5">
              <h1 className="font-book text-2xl font-bold tracking-[0.14em] text-[#fbf2d8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] sm:text-[28px]">
                {cover.title}
              </h1>
              <span
                className="text-sm font-medium tracking-[0.2em] text-[#f0cb72] tabular-nums"
                style={{ fontFamily: 'var(--font-display-num)' }}
              >
                {cover.year}
              </span>
            </div>
            <p className="text-[11px] tracking-[0.16em] text-[#dcd0b2]/85 sm:text-xs">
              {cover.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isPresenting && (
            <>
              <button
                type="button"
                onClick={onEditCover}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#d6b261]/45 bg-[#11241a]/82 px-3.5 py-1.5 text-xs font-medium text-[#f2e4c2] transition-colors hover:border-[#f0cb72]/85 hover:bg-[#1e3a2b]"
              >
                <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">編輯封面</span>
              </button>
              <button
                type="button"
                onClick={onOpenAbout}
                className="hidden min-h-[38px] items-center whitespace-nowrap rounded-full border border-[#d6b261]/35 bg-[#11241a]/78 px-3.5 py-1.5 text-xs font-medium text-[#e4d6b5] transition-colors hover:border-[#f0cb72]/80 hover:text-[#fff6dc] sm:inline-flex"
              >
                說明
              </button>
            </>
          )}

          {!isPresenting ? (
            <button
              type="button"
              onClick={onStartSharing}
              className="event-btn-primary inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider sm:px-5 sm:text-sm"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#f3cf73]" aria-hidden="true" />
              開始分享
            </button>
          ) : (
            <button
              type="button"
              onClick={onExitSharing}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#d9b25d]/45 bg-[#0e2218]/85 px-4 py-1.5 text-xs font-medium text-[#f4e8ca] shadow-md backdrop-blur-md transition-colors hover:border-[#f0cb72]/85 hover:bg-[#193527]"
            >
              <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
              返回編輯
            </button>
          )}
        </div>
      </header>

      {/* Center Stage: Left Vertical Narrow Menu Strip + Hanging Vertical Chapter Banners */}
      <div className="relative z-10 my-auto flex flex-col items-center gap-5 py-4 lg:flex-row lg:items-center lg:gap-7 lg:py-2">
        {/* Left Narrow Vertical Ornate Function Menu (PDF p.3: 左側直向功能選單) */}
        <aside
          aria-label="活動功能選單"
          className="event-side-rail flex flex-row items-center gap-2 rounded-2xl p-2 lg:w-[88px] lg:flex-col lg:gap-3 lg:px-2 lg:py-4"
        >
          <button
            type="button"
            aria-current="page"
            className="flex flex-col items-center gap-1 rounded-xl border border-[#e7be63]/70 bg-[#254534] px-2.5 py-2 text-[#fbf1d4] shadow-[0_0_12px_rgba(231,190,99,0.25)] transition-colors lg:w-full"
          >
            <Compass className="h-4 w-4 text-[#f2cf78]" aria-hidden="true" />
            <span className="whitespace-nowrap text-[10px] font-semibold tracking-wider">總覽</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenChapter(0)}
            className="flex flex-col items-center gap-1 rounded-xl border border-transparent px-2.5 py-2 text-[#e0d2b0] transition-colors hover:border-[#d6b261]/45 hover:bg-[#1d382a] hover:text-[#fff6dc] lg:w-full"
          >
            <BookOpen className="h-4 w-4 text-[#d8b766]" aria-hidden="true" />
            <span className="whitespace-nowrap text-[10px] font-medium tracking-wider">手札</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuests}
            className="flex flex-col items-center gap-1 rounded-xl border border-transparent px-2.5 py-2 text-[#e0d2b0] transition-colors hover:border-[#d6b261]/45 hover:bg-[#1d382a] hover:text-[#fff6dc] lg:w-full"
          >
            <ScrollText className="h-4 w-4 text-[#d8b766]" aria-hidden="true" />
            <span className="whitespace-nowrap text-[10px] font-medium tracking-wider">清單</span>
          </button>

          <button
            type="button"
            onClick={onOpenOrbs}
            className="flex flex-col items-center gap-1 rounded-xl border border-transparent px-2.5 py-2 text-[#e0d2b0] transition-colors hover:border-[#d6b261]/45 hover:bg-[#1d382a] hover:text-[#fff6dc] lg:w-full"
          >
            <Sparkles className="h-4 w-4 text-[#d8b766]" aria-hidden="true" />
            <span className="whitespace-nowrap text-[10px] font-medium tracking-wider">記憶球</span>
          </button>

          <button
            type="button"
            onClick={onOpenToc}
            className="flex flex-col items-center gap-1 rounded-xl border border-transparent px-2.5 py-2 text-[#e0d2b0] transition-colors hover:border-[#d6b261]/45 hover:bg-[#1d382a] hover:text-[#fff6dc] lg:w-full"
          >
            <List className="h-4 w-4 text-[#d8b766]" aria-hidden="true" />
            <span className="whitespace-nowrap text-[10px] font-medium tracking-wider">目錄</span>
          </button>
        </aside>

        {/* Central Hierarchical Hanging Vertical Chapter Banners (PDF p.1-2) */}
        <div className="relative flex w-full flex-1 flex-col items-center">
          {/* Decorative horizontal display rod / brass arch line behind hanging rings on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-[14px] hidden h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#e2be6c]/75 to-transparent lg:block"
          />

          <div
            className={`grid w-full gap-4 sm:gap-5 ${
              spreads.length <= 4
                ? 'grid-cols-2 md:grid-cols-4'
                : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
            } items-stretch lg:items-start lg:pt-2`}
          >
            {spreads.slice(0, 5).map((spread, idx) => {
              const roman = toRomanNumeral(idx + 1);
              const completion = getSpreadCompletionRatio(spread);
              const accent = BANNER_ACCENT[spread.orbMood] ?? BANNER_ACCENT.amber;
              const isFocused = focusedIdx === idx;
              const leadPhoto = spread.photos.find((p) => Boolean(p.imageUrl)) ?? spread.photos[0];
              const isMiddle = idx === defaultFocus && spreads.length >= 3;

              return (
                <div
                  key={spread.id}
                  onMouseEnter={() => setFocusedIdx(idx)}
                  className="relative flex h-full flex-col items-center"
                >
                  {/* Fixed brass suspension ring seated directly on the horizontal rod + variable cord length */}
                  <div className="hidden flex-col items-center lg:flex" aria-hidden="true">
                    <span
                      className={`z-10 h-3.5 w-3.5 rounded-full border-2 bg-[#102118] shadow-sm transition-colors ${
                        isFocused ? 'border-[#f5d882]' : 'border-[#d4ae58]'
                      }`}
                    />
                    <span
                      className={`w-[1.5px] bg-[#d6b261]/80 transition-all duration-300 ${
                        isFocused ? 'h-3' : isMiddle ? 'h-5' : 'h-7'
                      }`}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenChapter(idx)}
                    onFocus={() => setFocusedIdx(idx)}
                    aria-label={`打開${spread.chapterLabel}：${spread.orbTitle}`}
                    className={`event-banner-card group relative flex h-full w-full flex-col overflow-hidden rounded-t-[20px] rounded-b-[14px] border-2 p-2.5 text-center transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d581] ${
                      isFocused
                        ? 'event-banner-active z-20 border-[#e9c467] lg:scale-[1.03]'
                        : 'border-[#9e7c3e]/80 opacity-[0.94] hover:opacity-100 hover:border-[#e6be62]'
                    }`}
                  >
                    {/* Inner antique-gold hairline border */}
                    <div
                      className={`relative flex flex-1 flex-col items-center overflow-hidden rounded-t-[14px] rounded-b-[10px] border border-[#c8ae7b]/80 bg-gradient-to-b px-2.5 pb-4 pt-3 ${accent.topWash}`}
                    >
                      {/* Top Roman numeral header plaque */}
                      <div className="relative flex w-full items-center justify-center">
                        <span
                          className="font-semibold tracking-[0.2em] text-[#5e4626] tabular-nums"
                          style={{ fontFamily: 'var(--font-display-num)' }}
                        >
                          {roman}
                        </span>
                        <span className="mx-1.5 text-[10px] text-[#a08454]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[11px] font-medium tracking-widest text-[#52432e]">
                          {spread.seasonLabel}
                        </span>
                        {completion.isComplete && (
                          <CheckSealBadge className="absolute right-0 h-4.5 w-4.5" />
                        )}
                      </div>

                      {/* Vertical arched illustration window */}
                      <div className="relative mt-2.5 aspect-[4/4.6] w-full overflow-hidden rounded-t-[60px] rounded-b-[8px] border border-[#b99b63] bg-[#efe6d2] shadow-inner">
                        {leadPhoto?.imageUrl ? (
                          <img
                            src={leadPhoto.imageUrl}
                            alt={spread.orbTitle}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <BotanicalSketchCard
                            variant={leadPhoto?.sketchVariant ?? 'fern'}
                            title={spread.isTemplate ? '待填入' : spread.orbTitle}
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241b11]/28 via-transparent to-transparent"
                        />
                      </div>

                      {/* Floating chapter crest overlapping the bottom edge of the illustration arch */}
                      <div className="relative -mt-6 flex items-center justify-center">
                        <ChapterCrestIcon
                          mood={spread.orbMood}
                          isTemplate={spread.isTemplate}
                          className="h-12 w-12 drop-shadow-[0_3px_6px_rgba(32,22,12,0.28)] transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      {/* Chapter ribbon nameplate */}
                      <div
                        className={`mt-2 w-full rounded-sm border px-2 py-1 text-[12px] font-semibold tracking-wider text-[#fcf4de] shadow-sm ${accent.ribbon}`}
                      >
                        <span className="block truncate">{spread.orbTitle}</span>
                      </div>

                      {/* Quiet headline snippet with balanced wrapping */}
                      <p className="font-book mt-2.5 line-clamp-2 text-balance text-[12px] font-semibold leading-snug text-[#2f2419]">
                        {spread.title}
                      </p>

                      {/* Bottom real completion progress bar (matching PDF p.2) */}
                      <div className="mt-auto w-full pt-3">
                        <div className="h-1.5 w-full overflow-hidden rounded-full border border-[#b89f72]/70 bg-[#dfd2b6]">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${accent.bar}`}
                            style={{ width: `${completion.percent}%` }}
                          />
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-[#64523b] tabular-nums">
                          <span>{spread.orbDateRange}</span>
                          <span>
                            {completion.filled}/{completion.total} 相片
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {spreads.length > 5 && (
            <button
              type="button"
              onClick={onOpenToc}
              className="mt-3 text-xs text-[#f0cb72] underline-offset-4 hover:underline"
            >
              檢視全部 {spreads.length} 個章節目錄 →
            </button>
          )}
        </div>
      </div>

      {/* Bottom Event Progress Bar & Primary Deep-Green Gold-Bordered Button (PDF p.2 & 4) */}
      <footer className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#d9b25d]/25 pt-3">
        <div className="flex flex-wrap items-center gap-3 rounded-full border border-[#d6b261]/35 bg-[#0e2118]/86 px-4 py-2 text-xs text-[#efe3c5] shadow-md backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-[#f0cb72]" aria-hidden="true" />
          <span className="font-medium tracking-wide">年度典藏進度</span>
          <div className="h-2 w-28 overflow-hidden rounded-full border border-[#b89548]/60 bg-[#1a3125] sm:w-36">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#e5bc5b] to-[#a7cf7c] transition-all duration-500"
              style={{ width: `${totalProgressPct}%` }}
            />
          </div>
          <span className="text-[#f0cb72] tabular-nums">
            {questStats.completed}/{questStats.total} 項紀錄
          </span>
          <span aria-hidden="true" className="hidden text-[#9c8c6c] sm:inline">
            ·
          </span>
          <span className="hidden text-[#dcd0b0]/85 tabular-nums sm:inline">
            {stats.filledPhotoCount}/{stats.photoCount} 張照片已典藏
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs tracking-wider text-[#dcd0b0]/80 md:inline">
            {cover.keeperName}
          </span>
          <button
            type="button"
            onClick={() => onOpenChapter(0)}
            className="event-btn-primary inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full px-6 py-2 text-sm font-semibold tracking-wider"
          >
            <BookOpen className="h-4 w-4 text-[#f2cf78]" aria-hidden="true" />
            翻開森林手札
          </button>
        </div>
      </footer>
    </section>
  );
}
