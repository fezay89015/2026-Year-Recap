import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BotanicalDivider, GoldenOrbBadge } from './BotanicalIllustrations';

interface AboutModalProps {
  onClose: () => void;
}

export function AboutModal({ onClose }: AboutModalProps) {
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
      aria-label="關於拾光林間"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121a14]/78 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="paper-surface relative w-full max-w-md rounded-xl border border-[#bfa67a] p-7 text-center shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉關於視窗"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-[#5c4f3d] hover:bg-[#e8dcc2]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <GoldenOrbBadge mood="amber" size="lg" className="mx-auto" />
        <h2 className="font-book mt-4 text-xl font-bold text-[#2c2218]">
          關於這本森林記憶書
        </h2>
        <BotanicalDivider className="mx-auto mt-3 w-36" />

        <div className="mt-4 space-y-2.5 text-left text-sm leading-7 text-[#3f3325]">
          <p>
            每一顆金色記憶球都代表今年的一段篇章。你可以使用下方的翻頁按鈕或鍵盤左右方向鍵，像翻閱繪本一樣瀏覽四季故事。
          </p>
          <p>
            每一頁都預留了大標題、內文、手寫便條紙與貼照片的相框；點擊照片可以放大閱讀詳細說明，也能隨時上傳自己的照片。
          </p>
          <p className="text-xs text-[#6a5a44]">
            所有修改與上傳的照片都會自動保存在你的裝置瀏覽器裡，並可從「目錄」匯出備份檔案。
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 min-h-[40px] rounded-md bg-[#4b694f] px-6 py-2 text-sm font-semibold text-[#faf4e6] hover:bg-[#3d5740]"
        >
          知道了
        </button>
      </div>
    </div>
  );
}
