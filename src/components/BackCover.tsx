import { ArrowLeft } from 'lucide-react';
import { BACK_COVER_LEAF_URL } from '../data/initialBook';
import type { BookCoverMeta } from '../types/book';

interface BackCoverProps {
  cover: BookCoverMeta;
  isPresenting?: boolean;
  onReturnCover: () => void;
  onEditCover?: () => void;
  flipClassName?: string;
}

export function BackCover({
  cover,
  isPresenting = false,
  onReturnCover,
  onEditCover,
  flipClassName = '',
}: BackCoverProps) {
  return (
    <section
      aria-label="森林手札封底"
      className={`mx-auto flex w-full flex-col items-center ${
        isPresenting ? 'max-w-[500px]' : 'max-w-[468px]'
      } ${flipClassName}`}
    >
      {/* Closed book back cover (mirrored spine on right, stacked cream pages on left & bottom) */}
      <div className="relative w-full">
        {/* Seamless L-shaped stacked cotton page block peeking on left & bottom */}
        <div
          aria-hidden="true"
          className="page-block-outer pointer-events-none absolute -bottom-2.5 -left-2.5 right-1.5 top-1.5 rounded-l-[9px] rounded-br-[6px]"
        >
          <div className="book-edge-left absolute inset-y-[3px] left-0 w-3.5 rounded-l-[7px]" />
          <div className="book-edge-bottom absolute inset-x-[3px] bottom-0 h-3 rounded-b-[7px]" />
          <div
            className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-[8px]"
            style={{
              background:
                'linear-gradient(225deg, transparent 42%, rgba(96, 76, 56, 0.25) 50%, rgba(162, 140, 112, 0.28) 100%)',
            }}
          />
        </div>

        {/* Main closed back cover cloth face with single fallen leaf */}
        <div
          role="button"
          tabIndex={0}
          onClick={onReturnCover}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onReturnCover();
            }
          }}
          aria-label="合上書本回到封面"
          className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-l-[10px] rounded-r-[6px] border border-[#4a5c46]/80 bg-[#52664f] shadow-[0_24px_48px_rgba(52,44,34,0.28),0_6px_16px_rgba(52,44,34,0.16)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#546b4f]"
        >
          {/* Full-bleed hand-drawn sage watercolor cloth cover with ONE serene fallen leaf */}
          <img
            src={BACK_COVER_LEAF_URL}
            alt="蓋上的森林手札封底，靜靜放著一片手繪落葉"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center transition-transform duration-500 group-hover:scale-[1.06]"
          />

          {/* Subtle cloth-paper blind-embossed inner hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 right-10 top-4 rounded-[3px] border border-[#f2ead8]/38 sm:right-11"
          />

          {/* Mirrored bark-brown stitched spine along the RIGHT side */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-7 border-l border-[#3d3023]/45 bg-[#695440]/92 shadow-[inset_4px_0_10px_rgba(40,30,20,0.28)] sm:w-8"
          >
            <div className="absolute inset-y-6 left-1/2 w-px -translate-x-1/2 border-r border-dashed border-[#e8dec6]/55" />
          </div>

          {/* Minimal quiet closing caption along bottom only — NO summary numbers */}
          <div className="relative z-10 flex h-full flex-col items-center justify-end pb-7 pl-6 pr-11 text-center sm:pb-8 sm:pl-7 sm:pr-12">
            <p className="font-book text-sm tracking-[0.16em] text-[#f5efe0]/92 drop-shadow-[0_1px_2px_rgba(32,42,30,0.45)]">
              {cover.year} · {cover.title}
            </p>
            <span className="storybook-btn-paper mt-3 inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-[4px] px-5 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#3d4f39]">
              <ArrowLeft className="h-3.5 w-3.5 text-[#546b4f]" aria-hidden="true" />
              回到封面
            </span>
          </div>
        </div>
      </div>

      {!isPresenting && onEditCover && (
        <div className="mt-5 inline-flex items-center justify-center rounded-[4px] border border-[#c8bca4]/75 bg-[#f2ede2]/90 px-4 py-1.5 text-xs tracking-[0.08em] text-[#5e4d3c] shadow-[0_2px_8px_rgba(58,48,36,0.1)]">
          <button
            type="button"
            onClick={onEditCover}
            className="font-medium text-[#41573c] underline underline-offset-4 transition-colors hover:text-[#2f402b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f]"
          >
            編輯封面與封底
          </button>
        </div>
      )}
    </section>
  );
}
