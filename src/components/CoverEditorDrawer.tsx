import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { BookCoverMeta } from '../types/book';
import { GoldenOrbBadge } from './BotanicalIllustrations';

interface CoverEditorDrawerProps {
  cover: BookCoverMeta;
  onSave: (patch: Partial<BookCoverMeta>) => void;
  onClose: () => void;
}

export function CoverEditorDrawer({ cover, onSave, onClose }: CoverEditorDrawerProps) {
  const [year, setYear] = useState(cover.year);
  const [title, setTitle] = useState(cover.title);
  const [subtitle, setSubtitle] = useState(cover.subtitle);
  const [keeperName, setKeeperName] = useState(cover.keeperName);
  const [closingTitle, setClosingTitle] = useState(cover.closingTitle);
  const [closingText, setClosingText] = useState(cover.closingText);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      year: year.trim() || '2026',
      title: title.trim() || '拾光林間',
      subtitle: subtitle.trim(),
      keeperName: keeperName.trim(),
      closingTitle: closingTitle.trim() || '年度尾聲',
      closingText: closingText.trim(),
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="編輯封面與封底"
      className="fixed inset-0 z-50 flex justify-end bg-[#121a14]/65 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="paper-surface flex h-full w-full max-w-md flex-col border-l border-[#bfa67a] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#d5c3a1] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <GoldenOrbBadge mood="amber" size="sm" />
            <h2 className="font-book text-lg font-bold text-[#2c2218]">編輯封面與封底</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉封面編輯面板"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5c4f3d] hover:bg-[#e9dec4] hover:text-[#2c2218]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#4b694f]">封面文字</p>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              年份
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm text-[#2c2218] tabular-nums focus:border-[#4b694f] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              書名
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="font-book rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-base font-semibold text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              副標題
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              記錄者署名
              <input
                type="text"
                value={keeperName}
                onChange={(e) => setKeeperName(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
          </div>

          <div className="h-px w-full bg-[#d8c7a6]/70" />

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#4b694f]">封底結語</p>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              結語標題
              <input
                type="text"
                value={closingTitle}
                onChange={(e) => setClosingTitle(e.target.value)}
                className="font-book rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-base font-semibold text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              結語內文
              <textarea
                rows={4}
                value={closingText}
                onChange={(e) => setClosingText(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm leading-relaxed text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#d5c3a1] bg-[#f5ecda]/85 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-md border border-[#cbb792] px-4 py-2 text-sm font-medium text-[#5c4f3d] hover:bg-[#ebe0c5]"
          >
            取消
          </button>
          <button
            type="submit"
            className="min-h-[42px] rounded-md bg-[#4b694f] px-6 py-2 text-sm font-semibold text-[#faf4e6] shadow-sm transition-colors hover:bg-[#3d5740]"
          >
            儲存設定
          </button>
        </div>
      </form>
    </div>
  );
}
