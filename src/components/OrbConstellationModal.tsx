import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { MemoryOrbSummary } from '../types/book';
import {
  AstrolabeHalo,
  BotanicalDivider,
  BrassCorner,
  GoldenOrbBadge,
} from './BotanicalIllustrations';

interface OrbConstellationModalProps {
  orbs: MemoryOrbSummary[];
  currentViewIndex: number;
  onSelectOrb: (viewIndex: number) => void;
  onClose: () => void;
}

export function OrbConstellationModal({
  orbs,
  currentViewIndex,
  onSelectOrb,
  onClose,
}: OrbConstellationModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="金色記憶球總覽"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09140e]/90 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="grimoire-leather relative max-h-[88vh] w-full max-w-4xl overflow-hidden overflow-y-auto rounded-xl border border-[#b0863a]/80 px-6 py-8 shadow-[0_34px_76px_rgba(3,8,5,0.85)] sm:px-10 sm:py-10">
        {/* Subtle centered Akasha astrolabe rings behind orb grid */}
        <AstrolabeHalo className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-40" />

        <BrassCorner className="absolute left-2.5 top-2.5 h-12 w-12" />
        <BrassCorner className="absolute right-2.5 top-2.5 h-12 w-12 rotate-90" />
        <BrassCorner className="absolute bottom-2.5 left-2.5 h-12 w-12 -rotate-90" />
        <BrassCorner className="absolute bottom-2.5 right-2.5 h-12 w-12 rotate-180" />

        <button
          type="button"
          onClick={onClose}
          aria-label="關閉記憶球總覽"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#e7be63]/45 bg-[#11241a]/85 text-[#f4e8ca] transition-colors hover:border-[#f2d079] hover:bg-[#1f3b2c]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative text-center">
          <p className="text-xs tracking-[0.26em] text-[#f0cb72]">阿卡西林間星圖</p>
          <h2 className="font-book mt-1.5 text-2xl font-bold text-[#fbf2d8] sm:text-3xl">
            金色記憶球總覽
          </h2>
          <BotanicalDivider className="mx-auto mt-3 w-56 opacity-90" />
          <p className="mt-2 text-xs text-[#dfd1b0]/85 sm:text-sm">
            點選任意一顆發光的記憶球，即可翻開對應的年度章節
          </p>
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orbs.map((orb) => {
            const isCurrent = orb.viewIndex === currentViewIndex;
            return (
              <button
                key={orb.spreadId}
                type="button"
                onClick={() => {
                  onSelectOrb(orb.viewIndex);
                  onClose();
                }}
                className={`group relative flex flex-col items-center rounded-lg border px-5 py-6 text-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2cf78] ${
                  isCurrent
                    ? 'border-[#f0cb72]/90 bg-[#1c392a]/92 shadow-[0_0_24px_rgba(231,190,99,0.28)]'
                    : 'border-[#c9a863]/35 bg-[#11251b]/82 hover:border-[#e7be63]/75 hover:bg-[#1a3426]/90'
                }`}
              >
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full border transition-colors ${
                      isCurrent
                        ? 'border-[#f2d079]/75'
                        : 'border-[#e7be63]/28 group-hover:border-[#f0cb72]/60'
                    }`}
                  />
                  <GoldenOrbBadge
                    mood={orb.orbMood}
                    size="lg"
                    className="relative transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <p className="mt-3 text-[11px] tracking-[0.14em] text-[#efd07b]">
                  {orb.chapterLabel} · {orb.seasonLabel}
                </p>
                <h3 className="font-book mt-1 text-base font-bold text-[#fbf2d8]">
                  {orb.orbTitle}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#dfd1b0]/80">
                  {orb.headline}
                </p>
                <p className="mt-3 text-[11px] text-[#cbbd9a]/80 tabular-nums">
                  {orb.orbDateRange} · {orb.photoCount} 張照片
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
