import { BookOpen } from 'lucide-react';
import { COVER_ORB_ART_URL } from '../data/initialBook';
import type { BookCoverMeta } from '../types/book';

interface BookCoverProps {
  cover: BookCoverMeta;
  isPresenting?: boolean;
  onOpenBook: () => void;
  onEditCover?: () => void;
  flipClassName?: string;
}

export function BookCover({
  cover,
  isPresenting = false,
  onOpenBook,
  onEditCover,
  flipClassName = '',
}: BookCoverProps) {
  return (
    <section
      aria-label="森林手札封面"
      className={`mx-auto flex w-full flex-col items-center ${
        isPresenting ? 'max-w-[500px]' : 'max-w-[468px]'
      } ${flipClassName}`}
    >
      {/* Tactile hand-bound illustrated cloth hardcover book */}
      <div className="relative w-full">
        {/* Seamless L-shaped stacked cotton page block peeking beneath the closed cover */}
        <div
          aria-hidden="true"
          className="page-block-outer pointer-events-none absolute -bottom-2.5 -right-2.5 left-1.5 top-1.5 rounded-r-[9px] rounded-bl-[6px]"
        >
          <div className="book-edge-right absolute inset-y-[3px] right-0 w-3.5 rounded-r-[7px]" />
          <div className="book-edge-bottom absolute inset-x-[3px] bottom-0 h-3 rounded-b-[7px]" />
          <div
            className="absolute bottom-0 right-0 h-5 w-5 rounded-br-[8px]"
            style={{
              background:
                'linear-gradient(135deg, transparent 42%, rgba(96, 76, 56, 0.25) 50%, rgba(162, 140, 112, 0.28) 100%)',
            }}
          />
        </div>

        {/* Main clickable book cover face */}
        <div
          role="button"
          tabIndex={0}
          onClick={onOpenBook}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenBook();
            }
          }}
          aria-label={`翻開 ${cover.title} 手札`}
          className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-l-[6px] rounded-r-[10px] border border-[#4a5c46]/80 bg-[#52664f] shadow-[0_24px_48px_rgba(52,44,34,0.28),0_6px_16px_rgba(52,44,34,0.16)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#546b4f]"
        >
          {/* Full-bleed hand-drawn watercolor botanical wreath & memory orb cover illustration */}
          <img
            src={COVER_ORB_ART_URL}
            alt="手繪水彩森林手札封面：藤蔓與蕨葉環繞著微亮的金色記憶球"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-center transition-transform duration-500 group-hover:scale-[1.11]"
          />

          {/* Subtle cloth-paper texture tint top & bottom for clear warm cream ink legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[32%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(64, 82, 60, 0.56) 0%, rgba(64, 82, 60, 0.22) 60%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
            style={{
              background:
                'linear-gradient(to top, rgba(58, 74, 54, 0.62) 0%, rgba(58, 74, 54, 0.22) 60%, transparent 100%)',
            }}
          />

          {/* Hand-bound warm bark-brown cloth spine with stitched cream thread ticks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-7 border-r border-[#3d3023]/45 bg-[#695440]/92 shadow-[inset_-4px_0_10px_rgba(40,30,20,0.28)] sm:w-8"
          >
            <div className="absolute inset-y-6 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[#e8dec6]/55" />
          </div>

          {/* Muted terracotta woven cloth ribbon bookmark peeking from top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-0 h-11 w-3.5 bg-[#9f5d4b] shadow-sm"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
          />

          {/* Subtle double hairline cream inner frame printed on cloth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-10 right-4 top-4 rounded-[3px] border border-[#f2ead8]/45 sm:left-11"
          />

          {/* Editable cover typography layered cleanly on top & bottom calm areas */}
          <div className="relative z-10 flex h-full flex-col items-center justify-between py-7 pl-11 pr-6 text-center sm:py-8 sm:pl-12 sm:pr-7">
            <div className="flex flex-col items-center">
              <p
                className="text-sm font-medium tracking-[0.28em] text-[#f6efd9] tabular-nums drop-shadow-[0_1px_2px_rgba(32,42,30,0.5)]"
                style={{ fontFamily: 'var(--font-display-num)' }}
              >
                {cover.year}
              </p>
              <h1
                className={`font-book mt-1 text-balance font-bold tracking-[0.18em] text-[#fbf7ec] drop-shadow-[0_2px_4px_rgba(30,42,28,0.52)] ${
                  isPresenting ? 'text-4xl sm:text-[42px]' : 'text-3xl sm:text-[38px]'
                }`}
              >
                {cover.title}
              </h1>
            </div>

            <div className="flex flex-col items-center gap-3">
              <p className="text-xs tracking-[0.14em] text-[#f3ece0] drop-shadow-[0_1px_2px_rgba(30,40,28,0.5)] sm:text-[13px]">
                {cover.subtitle}
              </p>
              <span className="storybook-btn-paper inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-[4px] px-6 py-2 text-sm font-semibold tracking-[0.12em] text-[#3d4f39] transition-transform group-hover:scale-[1.03]">
                <BookOpen className="h-4 w-4 text-[#546b4f]" aria-hidden="true" />
                翻開手札
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle unboxed caption & edit link directly below the closed book */}
      <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-[4px] border border-[#c8bca4]/75 bg-[#f2ede2]/90 px-4 py-1.5 text-xs tracking-[0.08em] text-[#5e4d3c] shadow-[0_2px_8px_rgba(58,48,36,0.1)]">
        <span>{cover.keeperName}</span>
        {!isPresenting && onEditCover && (
          <>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onEditCover}
              className="font-medium text-[#41573c] underline underline-offset-4 transition-colors hover:text-[#2f402b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f]"
            >
              編輯封面與封底
            </button>
          </>
        )}
      </div>
    </section>
  );
}
