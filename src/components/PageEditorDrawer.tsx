import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import type { MemorySpread, OrbMood, StickyTone, TapeStyle } from '../types/book';
import { GoldenOrbBadge } from './BotanicalIllustrations';

interface PageEditorDrawerProps {
  spread: MemorySpread;
  canDelete: boolean;
  onSave: (patch: {
    chapterLabel: string;
    seasonLabel: string;
    orbTitle: string;
    orbMood: OrbMood;
    orbDateRange: string;
    title: string;
    body: string;
    stickyNote: MemorySpread['stickyNote'];
  }) => void;
  onDeleteSpread: () => void;
  onClose: () => void;
}

const MOOD_OPTIONS: { value: OrbMood; label: string }[] = [
  { value: 'amber', label: '琥珀金' },
  { value: 'moss', label: '苔光綠金' },
  { value: 'honey', label: '暖蜜金' },
  { value: 'copper', label: '楓銅金' },
];

const NOTE_TONES: { value: StickyTone; label: string }[] = [
  { value: 'sage', label: '鼠尾草綠' },
  { value: 'honey', label: '暖蜜黃' },
  { value: 'parchment', label: '牛皮紙褐' },
];

const TAPE_OPTIONS: { value: TapeStyle; label: string }[] = [
  { value: 'gold', label: '金箔膠帶' },
  { value: 'sage', label: '森綠膠帶' },
  { value: 'brown', label: '棕麻膠帶' },
];

export function PageEditorDrawer({
  spread,
  canDelete,
  onSave,
  onDeleteSpread,
  onClose,
}: PageEditorDrawerProps) {
  const [chapterLabel, setChapterLabel] = useState(spread.chapterLabel);
  const [seasonLabel, setSeasonLabel] = useState(spread.seasonLabel);
  const [orbTitle, setOrbTitle] = useState(spread.orbTitle);
  const [orbMood, setOrbMood] = useState<OrbMood>(spread.orbMood);
  const [orbDateRange, setOrbDateRange] = useState(spread.orbDateRange);
  const [title, setTitle] = useState(spread.title);
  const [body, setBody] = useState(spread.body);
  const [noteHeading, setNoteHeading] = useState(spread.stickyNote.heading);
  const [noteContent, setNoteContent] = useState(spread.stickyNote.content);
  const [noteTone, setNoteTone] = useState<StickyTone>(spread.stickyNote.tone);
  const [noteTape, setNoteTape] = useState<TapeStyle>(spread.stickyNote.tape);
  const [confirmDelete, setConfirmDelete] = useState(false);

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
      chapterLabel: chapterLabel.trim() || '新章節',
      seasonLabel: seasonLabel.trim() || '拾光',
      orbTitle: orbTitle.trim() || '金色記憶球',
      orbMood,
      orbDateRange: orbDateRange.trim() || '2026',
      title: title.trim() || '未命名大標題',
      body: body.trim(),
      stickyNote: {
        ...spread.stickyNote,
        heading: noteHeading.trim() || '小便條',
        content: noteContent.trim(),
        tone: noteTone,
        tape: noteTape,
      },
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="編輯本頁內容"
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
            <GoldenOrbBadge mood={orbMood} size="sm" />
            <h2 className="font-book text-lg font-bold text-[#2c2218]">編輯本頁內容</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉編輯面板"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5c4f3d] hover:bg-[#e9dec4] hover:text-[#2c2218]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Chapter & Memory Orb section */}
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#4b694f]">
              章節與金色記憶球
            </p>
            <div className="grid grid-cols-3 gap-2">
              <label className="flex flex-col gap-1 text-xs text-[#544636]">
                章節
                <input
                  type="text"
                  value={chapterLabel}
                  onChange={(e) => setChapterLabel(e.target.value)}
                  className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-2.5 py-1.5 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs text-[#544636]">
                季節標籤
                <input
                  type="text"
                  value={seasonLabel}
                  onChange={(e) => setSeasonLabel(e.target.value)}
                  className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-2.5 py-1.5 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs text-[#544636]">
                時間區間
                <input
                  type="text"
                  value={orbDateRange}
                  onChange={(e) => setOrbDateRange(e.target.value)}
                  className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-2.5 py-1.5 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              記憶球名稱
              <input
                type="text"
                value={orbTitle}
                onChange={(e) => setOrbTitle(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap gap-1.5">
              {MOOD_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setOrbMood(opt.value)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors ${
                    orbMood === opt.value
                      ? 'border-[#b88b32] bg-[#f4e5bd] font-semibold text-[#2c2218]'
                      : 'border-[#d3c19e] bg-[#faf4e6] text-[#5c4f3d] hover:border-[#b88b32]'
                  }`}
                >
                  <GoldenOrbBadge mood={opt.value} size="sm" className="h-3 w-3" />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-[#d8c7a6]/70" />

          {/* Main Heading & Body */}
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#4b694f]">
              右頁標題與內文
            </p>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              大標題
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="font-book rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-base font-semibold text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              內文（空一行可分段）
              <textarea
                rows={6}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm leading-relaxed text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
          </div>

          <div className="h-px w-full bg-[#d8c7a6]/70" />

          {/* Sticky Note */}
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#4b694f]">
              便條紙內容與紙色
            </p>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              便條小標
              <input
                type="text"
                value={noteHeading}
                onChange={(e) => setNoteHeading(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-[#544636]">
              便條內文
              <textarea
                rows={3}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm leading-relaxed text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap gap-1.5">
              {NOTE_TONES.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setNoteTone(opt.value)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                    noteTone === opt.value
                      ? 'border-[#4b694f] bg-[#4b694f] font-medium text-[#faf4e6]'
                      : 'border-[#d3c19e] bg-[#faf4e6] text-[#5c4f3d]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TAPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setNoteTape(opt.value)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                    noteTape === opt.value
                      ? 'border-[#b88b32] bg-[#f4e5bd] font-medium text-[#2c2218]'
                      : 'border-[#d3c19e] bg-[#faf4e6] text-[#5c4f3d]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {canDelete && (
            <div className="border-t border-[#d8c7a6]/70 pt-4">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-[#7b4332] hover:bg-[#7b4332]/10"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  刪除此書頁
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#7b4332]">確定刪除此章節書頁？</span>
                  <button
                    type="button"
                    onClick={onDeleteSpread}
                    className="rounded bg-[#8a3c29] px-3 py-1 text-xs font-semibold text-[#fff8ee]"
                  >
                    確定刪除
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded border border-[#c7b38e] px-2.5 py-1 text-xs text-[#5c4f3d]"
                  >
                    取消
                  </button>
                </div>
              )}
            </div>
          )}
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
            儲存本頁
          </button>
        </div>
      </form>
    </div>
  );
}
