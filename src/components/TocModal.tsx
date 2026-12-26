import { useEffect, useRef, useState } from 'react';
import { Download, Plus, RotateCcw, Upload, X } from 'lucide-react';
import type { BookState } from '../types/book';
import { GoldenOrbBadge } from './BotanicalIllustrations';

interface TocModalProps {
  book: BookState;
  currentViewIndex: number;
  isPresenting?: boolean;
  onJump: (viewIndex: number) => void;
  onAddSpread: () => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => { ok: boolean; message: string };
  onResetBook: () => void;
  onClose: () => void;
}

export function TocModal({
  book,
  currentViewIndex,
  isPresenting = false,
  onJump,
  onAddSpread,
  onExportJson,
  onImportJson,
  onResetBook,
  onClose,
}: TocModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = onImportJson(text);
      setImportMessage({ ok: result.ok, text: result.message });
    } catch {
      setImportMessage({ ok: false, text: '無法讀取檔案內容。' });
    }
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="目錄與書頁管理"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121a14]/78 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="paper-surface relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#bfa67a] shadow-[0_28px_64px_rgba(6,10,7,0.72)]">
        <div className="flex items-center justify-between border-b border-[#d5c3a1] px-6 py-4">
          <div>
            <h2 className="font-book text-xl font-bold text-[#2c2218]">書頁目錄</h2>
            <p className="text-xs text-[#6a5a44]">
              {isPresenting ? '點選任一章節即可直接翻頁' : '點選任一章節翻頁，或新增空白預留書頁'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉目錄"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#5c4f3d] hover:bg-[#e8dcc2] hover:text-[#2c2218]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="divide-y divide-[#d8c7a6]/65">
            <button
              type="button"
              onClick={() => {
                onJump(0);
                onClose();
              }}
              className={`flex w-full items-center justify-between gap-4 rounded-md px-3 py-3 text-left transition-colors hover:bg-[#efe3c8] ${
                currentViewIndex === 0 ? 'bg-[#efe3c8]/90 font-semibold' : ''
              }`}
            >
              <span className="font-book text-sm text-[#2c2218]">封面 · {book.cover.title}</span>
              <span className="text-xs text-[#6a5a44] tabular-nums">{book.cover.year}</span>
            </button>

            {book.spreads.map((spread, idx) => {
              const targetView = idx + 1;
              const isCurrent = currentViewIndex === targetView;
              return (
                <button
                  key={spread.id}
                  type="button"
                  onClick={() => {
                    onJump(targetView);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-4 rounded-md px-3 py-3.5 text-left transition-colors hover:bg-[#efe3c8] ${
                    isCurrent ? 'bg-[#e7ecd9]/85' : ''
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <GoldenOrbBadge mood={spread.orbMood} size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#6a5a44]">
                        {spread.chapterLabel} · {spread.seasonLabel}
                      </p>
                      <p className="font-book truncate text-sm font-semibold text-[#2c2218]">
                        {spread.title}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right text-xs text-[#6a5a44] tabular-nums">
                    <span>{spread.photos.length} 張</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>第 {idx * 2 + 1} 頁</span>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                onJump(book.spreads.length + 1);
                onClose();
              }}
              className={`flex w-full items-center justify-between gap-4 rounded-md px-3 py-3 text-left transition-colors hover:bg-[#efe3c8] ${
                currentViewIndex === book.spreads.length + 1 ? 'bg-[#efe3c8]/90 font-semibold' : ''
              }`}
            >
              <span className="font-book text-sm text-[#2c2218]">封底 · 年度結語與統計</span>
              <span className="text-xs text-[#6a5a44]">尾聲</span>
            </button>
          </div>
        </div>

        {!isPresenting && (
        <div className="space-y-3 border-t border-[#d5c3a1] bg-[#f4ebd6]/90 px-6 py-4">
          {importMessage && (
            <p
              className={`text-xs font-medium ${
                importMessage.ok ? 'text-[#39573b]' : 'text-[#8a3c29]'
              }`}
            >
              {importMessage.text}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => {
                onAddSpread();
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#4b694f] px-4 py-2 text-xs font-semibold text-[#faf4e6] transition-colors hover:bg-[#3d5740]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              新增預留書頁
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#c3ad85] bg-[#faf4e6] px-3 py-1.5 text-xs font-medium text-[#3c3022] hover:bg-[#eee2c6]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                匯出備份
              </button>
              <button
                type="button"
                onClick={() => importRef.current?.click()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#c3ad85] bg-[#faf4e6] px-3 py-1.5 text-xs font-medium text-[#3c3022] hover:bg-[#eee2c6]"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                匯入備份
              </button>
              <input
                ref={importRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#7b4332] hover:bg-[#7b4332]/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  重設範例
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onResetBook();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="rounded-md bg-[#8a3c29] px-2.5 py-1.5 text-xs font-semibold text-[#fff8ee]"
                  >
                    確定重設
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-md border border-[#cbb792] px-2 py-1.5 text-xs text-[#5c4f3d]"
                  >
                    取消
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
