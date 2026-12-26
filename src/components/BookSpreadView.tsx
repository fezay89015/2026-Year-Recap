import { Edit3, Plus } from 'lucide-react';
import type { MemorySpread } from '../types/book';
import { BotanicalDivider, BrassCorner, GoldenOrbBadge } from './BotanicalIllustrations';
import { PhotoPolaroid } from './PhotoPolaroid';
import { StickyNote } from './StickyNote';

interface BookSpreadViewProps {
  spread: MemorySpread;
  spreadIndex: number;
  totalSpreads: number;
  isPresenting?: boolean;
  flipClassName?: string;
  onOpenPhoto: (photoId: string) => void;
  onEditSpread: () => void;
  onAddPhoto: () => void;
  onOpenOrbs: () => void;
}

export function BookSpreadView({
  spread,
  spreadIndex,
  totalSpreads,
  isPresenting = false,
  flipClassName = '',
  onOpenPhoto,
  onEditSpread,
  onAddPhoto,
  onOpenOrbs,
}: BookSpreadViewProps) {
  const leftPageNum = spreadIndex * 2 + 1;
  const rightPageNum = spreadIndex * 2 + 2;
  const paragraphs = spread.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article
      aria-label={`${spread.chapterLabel} ${spread.title}`}
      className={`relative mx-auto w-full ${
        isPresenting ? 'max-w-[1320px]' : 'max-w-[1160px]'
      } ${flipClassName}`}
    >
      {/* Deep emerald-velvet outer Akasha grimoire cradle */}
      <div className="relative rounded-xl border border-[#9b7635]/85 bg-gradient-to-br from-[#133022] via-[#0e2319] to-[#1e1a12] p-2.5 shadow-[0_34px_76px_rgba(4,10,7,0.74),0_12px_28px_rgba(4,10,7,0.55),inset_0_1px_0_rgba(245,213,129,0.22)] sm:p-4 sm:pb-5">
        <BrassCorner className="absolute left-1.5 top-1.5 z-20 h-11 w-11 sm:h-14 sm:w-14" />
        <BrassCorner className="absolute right-1.5 top-1.5 z-20 h-11 w-11 rotate-90 sm:h-14 sm:w-14" />
        <BrassCorner className="absolute bottom-1.5 left-1.5 z-20 h-11 w-11 -rotate-90 sm:h-14 sm:w-14" />
        <BrassCorner className="absolute bottom-1.5 right-1.5 z-20 h-11 w-11 rotate-180 sm:h-14 sm:w-14" />

        {/* Subtle golden silk bookmark ribbon at center spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-30 hidden h-12 w-3.5 -translate-x-1/2 bg-gradient-to-b from-[#efd07a] via-[#cb9730] to-[#986a18] shadow-md lg:block"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
        />

        {/* Thicker layered 3D gilt stacked page edges on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-5 left-0.5 hidden w-3.5 rounded-l-sm book-edge-left opacity-95 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-5 right-0.5 hidden w-3.5 rounded-r-sm book-edge-right opacity-95 sm:block"
        />

        {/* Layered 3D lower gilt page block bevel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-1.5 hidden h-2 rounded-b-sm book-edge-bottom opacity-95 sm:block"
        />

        {/* Two-page spread surface */}
        <div
          className={`relative z-10 grid grid-cols-1 overflow-hidden rounded-[6px] border border-[#c7ab75] shadow-[inset_0_0_0_1px_rgba(255,248,224,0.45),0_4px_12px_rgba(12,18,13,0.38)] lg:grid-cols-2 ${
            isPresenting ? 'lg:min-h-[596px]' : 'lg:min-h-[580px]'
          }`}
        >
          {/* Center spine gutter crease shadow on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-9 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#3b2a19]/24 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-px -translate-x-1/2 bg-[#5a452e]/35 lg:block"
          />

          {/* LEFT PAGE: Chapter, Golden Memory Orb, Big Heading, Body Copy, Sticky Note */}
          <div
            className={`paper-page-left relative flex flex-col justify-between ${
              isPresenting
                ? 'px-7 py-6 sm:px-11 sm:py-7 lg:pr-12'
                : 'px-6 py-7 sm:px-10 sm:py-9 lg:pr-12'
            }`}
          >
            <div>
              {/* Chapter kicker & clickable memory orb seal */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className={`flex items-center gap-2 font-medium tracking-[0.12em] text-[#5a4f3c] ${
                    isPresenting ? 'text-sm' : 'text-xs'
                  }`}
                >
                  <span>{spread.chapterLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{spread.seasonLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{spread.orbDateRange}</span>
                </div>

                <button
                  type="button"
                  onClick={onOpenOrbs}
                  title={`打開記憶球總覽：${spread.orbTitle}`}
                  className={`inline-flex items-center gap-2 rounded-full border border-[#d6be86]/80 bg-[#f6ecd2]/80 px-3 py-1 font-medium text-[#544022] transition-colors hover:border-[#b88b32] hover:bg-[#fbf2dc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89b3c] ${
                    isPresenting ? 'text-xs' : 'text-[11px]'
                  }`}
                >
                  <GoldenOrbBadge mood={spread.orbMood} size="sm" />
                  <span className="max-w-[140px] truncate">{spread.orbTitle}</span>
                </button>
              </div>

              {/* Big Heading (大標題) */}
              <h1
                className={`font-book mt-4 text-balance font-bold tracking-wide text-[#2c2218] ${
                  isPresenting
                    ? 'text-3xl leading-[1.32] sm:text-[36px] lg:mt-5 lg:text-[40px] lg:leading-[1.28]'
                    : 'text-2xl leading-snug sm:text-[30px] sm:leading-[1.32]'
                }`}
              >
                {spread.title}
              </h1>

              <BotanicalDivider className={`mt-4 ${isPresenting ? 'w-52' : 'w-44'}`} />

              {/* Body Copy (內文) */}
              <div
                className={`text-[#3a2f22] ${
                  isPresenting
                    ? 'mt-4 space-y-3 text-[15.5px] leading-[1.88] sm:text-[16.5px]'
                    : 'mt-4 space-y-3.5 text-[14.5px] leading-[1.85] sm:text-[15px]'
                }`}
              >
                {paragraphs.length > 0 ? (
                  paragraphs.map((para, i) => <p key={i}>{para}</p>)
                ) : (
                  <p className="text-[#786a55]">
                    {isPresenting
                      ? '這一頁尚未填入故事文字。'
                      : '點擊「編輯本頁」，為這一章寫下屬於你的故事與心情。'}
                  </p>
                )}
              </div>

              {/* Sticky Note (便條紙) */}
              <StickyNote
                note={spread.stickyNote}
                isPresenting={isPresenting}
                onEditClick={onEditSpread}
              />
            </div>

            {/* Left page footer */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#c9b795]/50 pt-3 text-[11px] text-[#6d5d47]">
              {!isPresenting ? (
                <button
                  type="button"
                  onClick={onEditSpread}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-[#5d7a5e]/45 bg-[#e6eedf]/85 px-3 py-1 text-xs font-medium text-[#2f4530] transition-colors hover:border-[#4b694f] hover:bg-[#dae6d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b694f]"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  編輯本頁
                </button>
              ) : (
                <span className="text-xs">{spread.orbTitle}</span>
              )}

              <span
                className={`font-medium tabular-nums ${isPresenting ? 'text-base' : 'text-sm'}`}
                style={{ fontFamily: 'var(--font-display-num)' }}
              >
                {leftPageNum}
              </span>
            </div>
          </div>

          {/* Subtle horizontal fold separator on mobile */}
          <div className="h-px w-full bg-[#cbb895] lg:hidden" aria-hidden="true" />

          {/* RIGHT PAGE: Taped Scrapbook Photos */}
          <div
            className={`paper-page-right relative flex flex-col justify-between ${
              isPresenting
                ? 'px-7 py-6 sm:px-11 sm:py-7 lg:pl-12'
                : 'px-6 py-7 sm:px-10 sm:py-9 lg:pl-12'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`font-medium tracking-[0.12em] text-[#5a4f3c] ${
                    isPresenting ? 'text-xs sm:text-sm' : 'text-xs'
                  }`}
                >
                  {isPresenting
                    ? '點開照片可放大檢視故事'
                    : '拾光相片 · 點開照片閱讀詳細說明'}
                </p>

                {!isPresenting && (
                  <button
                    type="button"
                    onClick={onAddPhoto}
                    className="inline-flex min-h-[34px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#5d7a5e]/45 bg-[#e6eedf]/85 px-2.5 py-1 text-xs font-medium text-[#2f4530] transition-colors hover:border-[#4b694f] hover:bg-[#dae6d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b694f]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    貼上照片
                  </button>
                )}
              </div>

              {/* Photo grid with editorial staggered scrapbook layout */}
              {spread.photos.length === 0 ? (
                <div className="mt-8 flex min-h-[340px] flex-col items-center justify-center rounded-md border border-dashed border-[#bfa982] bg-[#f5ecda]/70 p-8 text-center">
                  <GoldenOrbBadge mood={spread.orbMood} size="lg" className="opacity-80" />
                  <p className="font-book mt-4 text-base font-semibold text-[#3f3122]">
                    這一頁還沒有貼上照片
                  </p>
                  {!isPresenting && (
                    <>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6b5c47]">
                        上傳自己的照片或挑選內建森林水彩插畫，並寫下背後的故事。
                      </p>
                      <button
                        type="button"
                        onClick={onAddPhoto}
                        className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#4b694f] px-4 py-2 text-xs font-semibold text-[#f8f3e6] transition-colors hover:bg-[#3f5942] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b694f]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        新增第一張照片
                      </button>
                    </>
                  )}
                </div>
              ) : spread.photos.length === 1 ? (
                <div
                  className={`mx-auto mt-6 space-y-6 ${
                    isPresenting ? 'max-w-[460px]' : 'max-w-[390px]'
                  }`}
                >
                  <PhotoPolaroid
                    photo={spread.photos[0]}
                    onOpen={onOpenPhoto}
                    isPresenting={isPresenting}
                  />
                  {!isPresenting && (
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={onAddPhoto}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-dashed border-[#b6a17a] bg-[#f4ebd6]/65 px-5 py-2 text-xs font-medium text-[#5c4f3d] transition-colors hover:border-[#4b694f] hover:bg-[#eaf0e2] hover:text-[#2f4530]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        在預留位置貼上第二張照片
                      </button>
                    </div>
                  )}
                </div>
              ) : spread.photos.length === 2 ? (
                <div
                  className={`grid gap-5 ${
                    isPresenting
                      ? 'my-auto grid-cols-1 items-start pt-8 sm:grid-cols-2 lg:gap-6 lg:pt-14'
                      : 'my-auto grid-cols-1 items-start pt-6 sm:grid-cols-2 lg:gap-5 lg:pt-12'
                  }`}
                >
                  <div
                    className={
                      isPresenting
                        ? 'w-full pt-2 sm:mt-4'
                        : 'w-full pt-1 sm:mt-2'
                    }
                  >
                    <PhotoPolaroid
                      photo={spread.photos[0]}
                      onOpen={onOpenPhoto}
                      isPresenting={isPresenting}
                    />
                  </div>
                  <div
                    className={
                      isPresenting
                        ? 'w-full sm:mt-16'
                        : 'w-full sm:mt-14'
                    }
                  >
                    <PhotoPolaroid
                      photo={spread.photos[1]}
                      onOpen={onOpenPhoto}
                      compact
                      isPresenting={isPresenting}
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {spread.photos.map((photo) => (
                    <PhotoPolaroid
                      key={photo.id}
                      photo={photo}
                      onOpen={onOpenPhoto}
                      compact
                      isPresenting={isPresenting}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right page footer */}
            <div className="mt-8 flex items-center justify-between border-t border-[#c9b795]/50 pt-3 text-[11px] text-[#6d5d47]">
              <span className={`tabular-nums ${isPresenting ? 'text-xs' : ''}`}>
                第 {spreadIndex + 1} / {totalSpreads} 章
              </span>
              <span
                className={`font-medium tabular-nums ${isPresenting ? 'text-base' : 'text-sm'}`}
                style={{ fontFamily: 'var(--font-display-num)' }}
              >
                {rightPageNum}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
