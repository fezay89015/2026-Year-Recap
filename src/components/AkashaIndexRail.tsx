import type { MemorySpread } from '../types/book';

interface AkashaIndexRailProps {
  spreads: MemorySpread[];
  isCover: boolean;
  isBackCover: boolean;
  activeSpreadIndex: number | null;
  onGoCover: () => void;
  onGoBackCover: () => void;
  onSelectChapter: (spreadIndex: number) => void;
}

export function AkashaIndexRail({
  spreads,
  isCover,
  isBackCover,
  activeSpreadIndex,
  onGoCover,
  onGoBackCover,
  onSelectChapter,
}: AkashaIndexRailProps) {
  return (
    <nav
      aria-label="書頁章節點選導覽"
      className="storybook-btn-paper relative flex max-w-full items-center justify-center rounded-[6px] px-3 py-1.5 sm:px-5"
    >
      <div
        className="relative flex items-center gap-2.5 px-2 sm:gap-3.5"
        role="group"
        aria-label="書頁跳轉"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-[#cbbda3]"
        />

        {/* Cover diamond */}
        <button
          type="button"
          onClick={onGoCover}
          aria-label="前往封面"
          aria-current={isCover ? 'page' : undefined}
          title="前往封面"
          className="relative flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f]"
        >
          <span
            aria-hidden="true"
            className={`rotate-45 border transition-colors ${
              isCover
                ? 'h-2.5 w-2.5 border-[#3f533b] bg-[#546b4f]'
                : 'h-2 w-2 border-[#9a866c] bg-[#f2ede2] hover:bg-[#d8ceba]'
            }`}
          />
        </button>

        {/* Chapter dots — clicking always flips to Page 1 of that chapter */}
        {spreads.map((spread, idx) => {
          const active = !isCover && !isBackCover && activeSpreadIndex === idx;
          const ariaLabel = `前往${spread.chapterLabel}第 1 頁：${spread.orbTitle}`;
          return (
            <button
              key={spread.id}
              type="button"
              onClick={() => onSelectChapter(idx)}
              aria-label={ariaLabel}
              aria-current={active ? 'page' : undefined}
              title={ariaLabel}
              className="relative flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f]"
            >
              <span
                aria-hidden="true"
                className={`rounded-full border transition-all ${
                  active
                    ? 'h-3 w-3 border-[#3f533b] bg-[#546b4f]'
                    : 'h-2 w-2 border-[#9a866c] bg-[#f2ede2] hover:bg-[#c9bfa9]'
                }`}
              />
            </button>
          );
        })}

        {/* Back cover diamond */}
        <button
          type="button"
          onClick={onGoBackCover}
          aria-label="前往封底"
          aria-current={isBackCover ? 'page' : undefined}
          title="前往封底"
          className="relative flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f]"
        >
          <span
            aria-hidden="true"
            className={`rotate-45 border transition-colors ${
              isBackCover
                ? 'h-2.5 w-2.5 border-[#3f533b] bg-[#546b4f]'
                : 'h-2 w-2 border-[#9a866c] bg-[#f2ede2] hover:bg-[#d8ceba]'
            }`}
          />
        </button>
      </div>
    </nav>
  );
}
