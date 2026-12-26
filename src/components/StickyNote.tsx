import type { StickyNoteData, StickyTone, TapeStyle } from '../types/book';

const NOTE_SURFACE: Record<StickyTone, { bg: string; border: string; heading: string; text: string }> = {
  sage: {
    bg: 'bg-[#e7ecdc]',
    border: 'border-[#c4ceb2]',
    heading: 'text-[#44593e]',
    text: 'text-[#3e4838]',
  },
  honey: {
    bg: 'bg-[#f4e9ca]',
    border: 'border-[#ddcda0]',
    heading: 'text-[#6e542a]',
    text: 'text-[#4b3b24]',
  },
  parchment: {
    bg: 'bg-[#efe4d2]',
    border: 'border-[#d3c1a6]',
    heading: 'text-[#644933]',
    text: 'text-[#483628]',
  },
};

const TAPE_CLASS: Record<TapeStyle, string> = {
  sage: 'washi-tape-sage',
  gold: 'washi-tape-gold',
  brown: 'washi-tape-brown',
};

interface StickyNoteProps {
  note: StickyNoteData;
  isPresenting?: boolean;
  onEditClick?: () => void;
}

export function StickyNote({ note, isPresenting = false, onEditClick }: StickyNoteProps) {
  const tone = NOTE_SURFACE[note.tone] ?? NOTE_SURFACE.sage;
  const tape = TAPE_CLASS[note.tape] ?? TAPE_CLASS.gold;

  return (
    <div
      className={`relative mt-4 pt-2.5 ${isPresenting ? 'max-w-[430px]' : 'max-w-[390px]'}`}
      style={{ transform: `rotate(${note.tiltDeg}deg)` }}
    >
      {/* Translucent matte watercolor washi tape */}
      <span
        aria-hidden="true"
        className={`absolute left-1/2 top-0 z-10 h-4.5 w-20 -translate-x-1/2 -rotate-1 rounded-[1px] ${tape}`}
      />

      <div
        className={`relative rounded-[2px] border shadow-[0_3px_8px_rgba(68,54,40,0.09)] transition-transform duration-200 hover:scale-[1.01] ${
          isPresenting ? 'px-5 py-4' : 'px-5 py-3.5'
        } ${tone.bg} ${tone.border}`}
      >
        {/* Soft hand-ruled notebook lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-2.5 top-9 opacity-30"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent, transparent 24px, rgba(112,92,70,0.28) 25px)',
          }}
        />

        <div className="relative flex items-center justify-between gap-2">
          <p
            className={`font-book font-semibold tracking-[0.06em] ${
              isPresenting ? 'text-sm' : 'text-xs'
            } ${tone.heading}`}
          >
            {note.heading || '小便條'}
          </p>
          {!isPresenting && onEditClick && (
            <button
              type="button"
              onClick={onEditClick}
              className="rounded px-1.5 py-0.5 text-[11px] font-medium text-[#6f5a44] underline-offset-2 hover:text-[#3e2f20] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f]"
            >
              編輯
            </button>
          )}
        </div>

        <p
          className={`font-book relative mt-1.5 whitespace-pre-line ${
            isPresenting ? 'text-[15.5px] leading-7' : 'text-[13.5px] leading-6'
          } ${tone.text}`}
        >
          {note.content || '點擊右上角「編輯」寫下一句給自己的便條。'}
        </p>
      </div>
    </div>
  );
}
