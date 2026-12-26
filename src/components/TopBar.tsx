import { Play } from 'lucide-react';

interface TopBarProps {
  bookTitle: string;
  onGoCover: () => void;
  onOpenToc: () => void;
  onOpenOrbs: () => void;
  onOpenAbout: () => void;
  onStartSharing: () => void;
}

export function TopBar({
  bookTitle,
  onGoCover,
  onOpenToc,
  onOpenOrbs,
  onOpenAbout,
  onStartSharing,
}: TopBarProps) {
  return (
    <header className="relative z-30 flex items-center justify-between gap-4 border-b border-[#d9b25d]/30 bg-[#0d2017]/78 px-4 py-3 backdrop-blur-md sm:gap-8 sm:px-8 sm:py-3.5">
      {/* Zone 1: Single-line brand wordmark with subtle gold diamond */}
      <button
        type="button"
        onClick={onGoCover}
        className="font-book inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-semibold tracking-wider text-[#fbf2d8] transition-colors hover:text-[#f2cf78] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7be63] sm:text-xl"
      >
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 rotate-45 border border-[#f5d581] bg-[#c99636]/75"
        />
        {bookTitle}
      </button>

      {/* Zone 2: Clean single-line navigation links */}
      <nav
        aria-label="主導覽"
        className="flex min-w-0 items-center gap-3 text-[13px] font-medium text-[#e9dec4]/92 sm:gap-6 sm:text-sm"
      >
        <button
          type="button"
          onClick={onGoCover}
          className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#e7be63]/80 hover:text-[#fff6dd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7be63]"
        >
          封面
        </button>
        <button
          type="button"
          onClick={onOpenToc}
          className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#e7be63]/80 hover:text-[#fff6dd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7be63]"
        >
          目錄
        </button>
        <button
          type="button"
          onClick={onOpenOrbs}
          className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#e7be63]/80 hover:text-[#fff6dd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7be63]"
        >
          記憶球
        </button>
        <button
          type="button"
          onClick={onOpenAbout}
          className="hidden shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#e7be63]/80 hover:text-[#fff6dd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7be63] sm:inline-block"
        >
          關於
        </button>
      </nav>

      {/* Zone 3: Single primary action to enter full-stage sharing view */}
      <button
        type="button"
        onClick={onStartSharing}
        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#f5d581]/75 bg-gradient-to-b from-[#d8aa44] to-[#b88627] px-3.5 py-2 text-xs font-semibold text-[#1a130b] shadow-sm transition-all hover:from-[#e4b852] hover:to-[#c79331] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d581] sm:px-5 sm:text-sm"
      >
        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        開始分享
      </button>
    </header>
  );
}
