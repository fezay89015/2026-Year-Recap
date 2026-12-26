import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Edit3,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PRESET_ILLUSTRATIONS } from '../data/initialBook';
import type { MemoryPhoto, OrbMood, SketchVariant } from '../types/book';
import { readAndCompressImage } from '../utils/imageUpload';
import { BotanicalSketchCard, GoldenOrbBadge } from './BotanicalIllustrations';

interface PhotoLightboxModalProps {
  photos: MemoryPhoto[];
  activePhotoId: string;
  chapterLabel: string;
  orbTitle: string;
  orbMood: OrbMood;
  startInEdit?: boolean;
  isPresenting?: boolean;
  onSelectPhoto: (photoId: string) => void;
  onSavePhoto: (photoId: string, patch: Partial<MemoryPhoto>) => void;
  onDeletePhoto: (photoId: string) => void;
  onMovePhoto?: (fromIndex: number, toIndex: number) => void;
  onClose: () => void;
}

export function PhotoLightboxModal({
  photos,
  activePhotoId,
  chapterLabel,
  orbTitle,
  orbMood,
  startInEdit = false,
  isPresenting = false,
  onSelectPhoto,
  onSavePhoto,
  onDeletePhoto,
  onMovePhoto,
  onClose,
}: PhotoLightboxModalProps) {
  const activeIndex = Math.max(
    0,
    photos.findIndex((p) => p.id === activePhotoId),
  );
  const photo = photos[activeIndex];

  const [isEditing, setIsEditing] = useState(startInEdit && !isPresenting);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [imageError, setImageError] = useState(false);

  const [title, setTitle] = useState(photo?.title ?? '');
  const [story, setStory] = useState(photo?.story ?? photo?.caption ?? '');
  const [imageUrl, setImageUrl] = useState<string | undefined>(photo?.imageUrl);
  const [sketchVariant, setSketchVariant] = useState<SketchVariant | undefined>(
    photo?.sketchVariant,
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!photo) return;
    setTitle(photo.title);
    setStory(photo.story || photo.caption || '');
    setImageUrl(photo.imageUrl);
    setSketchVariant(photo.sketchVariant);
    setImageError(false);
    setIsZoomed(false);
    setConfirmDelete(false);
    setUploadError('');
    setIsEditing(startInEdit && !isPresenting);
  }, [photo, startInEdit, isPresenting]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (!isEditing && e.key === 'ArrowLeft' && photos.length > 1) {
        const prevIdx = (activeIndex - 1 + photos.length) % photos.length;
        onSelectPhoto(photos[prevIdx].id);
      } else if (!isEditing && e.key === 'ArrowRight' && photos.length > 1) {
        const nextIdx = (activeIndex + 1) % photos.length;
        onSelectPhoto(photos[nextIdx].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, isEditing, isFullscreen, onClose, onSelectPhoto, photos]);

  if (!photo) return null;

  const showImage = Boolean(isEditing ? imageUrl : photo.imageUrl) && !imageError;
  const displayUrl = isEditing ? imageUrl : photo.imageUrl;
  const displaySketch = isEditing ? sketchVariant : photo.sketchVariant;
  const displayStory = (photo.story || photo.caption || '').trim();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const compressed = await readAndCompressImage(file);
      setImageUrl(compressed);
      setSketchVariant(undefined);
      setImageError(false);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '圖片讀取失敗。');
    }
    e.target.value = '';
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanStory = story.trim();
    onSavePhoto(photo.id, {
      title: title.trim() || '未命名照片',
      caption: '',
      story: cleanStory,
      date: '',
      location: '',
      imageUrl,
      sketchVariant,
      isPlaceholder: false,
    });
    setIsEditing(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`照片檢視：${photo.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101812]/88 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`paper-surface relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl border border-[#b99f72] shadow-[0_32px_72px_rgba(5,10,6,0.75)] md:grid md:grid-cols-[1.22fr_0.78fr] ${
          isPresenting ? 'max-w-5xl' : 'max-w-4xl'
        }`}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉照片視窗"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#cbb792] bg-[#faf4e6]/95 text-[#2c2218] shadow-sm transition-colors hover:bg-[#efe3c8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89b3c]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Left side: Uncropped full original image view — click to launch full-screen lightbox */}
        <div className="relative flex flex-col items-center justify-center border-b border-[#d4c6ae] bg-[#e9e3d5] p-4 sm:p-6 md:border-b-0 md:border-r">
          <div className="sketch-pressed-frame relative flex h-[44vh] w-full items-center justify-center bg-[#f2ede2] p-2.5 sm:h-[52vh] sm:p-3.5 md:h-[64vh] md:max-h-[600px]">
            {showImage ? (
              <button
                type="button"
                onClick={() => {
                  if (!isEditing) {
                    setIsZoomed(false);
                    setIsFullscreen(true);
                  }
                }}
                disabled={isEditing}
                aria-label={`全螢幕放大檢視：${title || photo.title}`}
                title={isEditing ? undefined : '點擊全螢幕放大檢視'}
                className={`group relative flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f] ${
                  isEditing ? 'cursor-default' : 'cursor-zoom-in'
                }`}
              >
                <img
                  src={displayUrl}
                  alt={title || photo.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className={`max-h-full max-w-full object-contain ${
                    displayUrl?.includes('/storybook_')
                      ? 'mix-blend-multiply brightness-[1.09] contrast-[1.06]'
                      : ''
                  }`}
                />
                {!isEditing && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-[#2e241b]/72 px-2.5 py-1 text-[11px] font-medium text-[#f5efe0] shadow-sm transition-opacity duration-200 group-hover:bg-[#2e241b]/88"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    放大
                  </span>
                )}
              </button>
            ) : (
              <div className="h-full w-full max-w-[420px]">
                <BotanicalSketchCard
                  variant={displaySketch ?? 'fern'}
                  title={isEditing ? '從右側上傳照片或選擇插畫' : photo.title}
                  isPlaceholder={photo.isPlaceholder && !isEditing && !isPresenting}
                />
              </div>
            )}
          </div>

          {/* Photo prev / next switcher */}
          {photos.length > 1 && !isEditing && (
            <div className="mt-4 flex items-center gap-4 text-xs text-[#5d4b3a]">
              <button
                type="button"
                onClick={() =>
                  onSelectPhoto(photos[(activeIndex - 1 + photos.length) % photos.length].id)
                }
                aria-label="上一張照片"
                className="storybook-btn-paper inline-flex min-h-[34px] items-center gap-1 rounded-[4px] px-3 py-1"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                上一張
              </button>
              <span className="tabular-nums">
                {activeIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => onSelectPhoto(photos[(activeIndex + 1) % photos.length].id)}
                aria-label="下一張照片"
                className="storybook-btn-paper inline-flex min-h-[34px] items-center gap-1 rounded-[4px] px-3 py-1"
              >
                下一張
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Right side: Simplified Title + One-line Note OR Edit Form */}
        <div
          className={`flex max-h-[45vh] flex-col overflow-y-auto md:max-h-[90vh] ${
            isPresenting ? 'p-7 sm:p-9' : 'p-6 sm:p-7'
          }`}
        >
          <div className="flex items-center gap-2 pr-8 text-xs text-[#5c4f3d]">
            <GoldenOrbBadge mood={orbMood} size="sm" />
            <span className="shrink-0 whitespace-nowrap">{chapterLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{orbTitle}</span>
          </div>

          {!isEditing ? (
            <>
              <h2
                className={`font-book mt-4 text-balance font-bold leading-snug text-[#2c2218] ${
                  isPresenting ? 'text-2xl sm:text-3xl' : 'text-2xl'
                }`}
              >
                {photo.title}
              </h2>

              <div className="mt-4 h-px w-full bg-[#d4c2a2]/70" aria-hidden="true" />

              <p
                className={`mt-4 text-[#3a2f22] ${
                  isPresenting ? 'text-[16px] leading-[1.9]' : 'text-[14.5px] leading-[1.85]'
                }`}
              >
                {displayStory || '（尚無內文）'}
              </p>

              {!isPresenting && (
                <div className="mt-auto flex flex-col gap-3 pt-6">
                  {photos.length > 1 && onMovePhoto && (
                    <div className="flex items-center justify-between gap-2 rounded-md border border-[#d4c6ae]/80 bg-[#f1ebde] px-3 py-2 text-xs text-[#594736]">
                      <span className="tabular-nums">
                        順序：第 {activeIndex + 1} / {photos.length} 張
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={activeIndex === 0}
                          onClick={() => onMovePhoto(activeIndex, activeIndex - 1)}
                          aria-label="將此照片往前移動一位"
                          className="inline-flex min-h-[28px] items-center gap-0.5 rounded border border-[#cbbda3] bg-[#faf6ee] px-2 py-0.5 font-medium hover:bg-[#e5dcc9] disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          往前
                        </button>
                        <button
                          type="button"
                          disabled={activeIndex >= photos.length - 1}
                          onClick={() => onMovePhoto(activeIndex, activeIndex + 1)}
                          aria-label="將此照片往後移動一位"
                          className="inline-flex min-h-[28px] items-center gap-0.5 rounded border border-[#cbbda3] bg-[#faf6ee] px-2 py-0.5 font-medium hover:bg-[#e5dcc9] disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          往後
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#4b694f]/60 bg-[#4b694f] px-4 py-2 text-xs font-semibold text-[#faf4e6] transition-colors hover:bg-[#3d5740] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b694f]"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      編輯照片
                    </button>

                    {!confirmDelete ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-[#7b4332] transition-colors hover:bg-[#7b4332]/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      移除
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onDeletePhoto(photo.id)}
                        className="rounded-md bg-[#8a3c29] px-3 py-1.5 text-xs font-semibold text-[#fff8ee] hover:bg-[#723020]"
                      >
                        確定移除
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="rounded-md border border-[#cbb792] px-2.5 py-1.5 text-xs text-[#5c4f3d]"
                      >
                        取消
                      </button>
                    </div>
                  )}
                  </div>
                </div>
              )}
            </>
          ) : (
            <form onSubmit={handleSave} className="mt-4 flex flex-col gap-4">
              {/* Upload custom image or pick built-in illustration */}
              <div>
                <p className="text-xs font-semibold text-[#473828]">上傳照片</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#4b694f] bg-[#e6eedf] px-3.5 py-1.5 text-xs font-medium text-[#2c422d] hover:bg-[#d8e5ce]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    上傳本機照片
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
                {uploadError && (
                  <p className="mt-1.5 text-xs text-[#8a3c29]">{uploadError}</p>
                )}

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {PRESET_ILLUSTRATIONS.map((preset) => {
                    const selected = preset.imageUrl
                      ? imageUrl === preset.imageUrl
                      : !imageUrl && sketchVariant === preset.sketchVariant;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setImageUrl(preset.imageUrl);
                          setSketchVariant(preset.sketchVariant);
                          setImageError(false);
                        }}
                        className={`rounded border px-2 py-1 text-[11px] transition-colors ${
                          selected
                            ? 'border-[#4b694f] bg-[#4b694f] text-[#faf4e6]'
                            : 'border-[#cbb792] bg-[#f7f0de] text-[#4b3e2e] hover:border-[#8f7a56]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#473828]">
                標題
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="為這張照片下個標題"
                  className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-medium text-[#473828]">
                一句內文
                <textarea
                  rows={3}
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="寫下一句你想記住的話或當時的心情"
                  className="rounded-md border border-[#c7b38e] bg-[#fffdf8] px-3 py-2 text-sm leading-relaxed text-[#2c2218] focus:border-[#4b694f] focus:outline-none"
                />
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="min-h-[40px] rounded-md border border-[#cbb792] px-4 py-2 text-xs font-medium text-[#5c4f3d] hover:bg-[#efe3c8]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-md bg-[#4b694f] px-5 py-2 text-xs font-semibold text-[#faf4e6] hover:bg-[#3d5740]"
                >
                  儲存變更
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* True full-screen dark lightbox overlay */}
      {isFullscreen && showImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`全螢幕燈箱檢視：${photo.title}`}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#0d130e]/95 p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsFullscreen(false);
              setIsZoomed(false);
            }
          }}
        >
          {/* Top-right controls: zoom toggle + close */}
          <div className="fixed right-4 top-4 z-[62] flex items-center gap-2 sm:right-6 sm:top-5">
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? '縮小回原尺寸' : '放大檢視細節'}
              title={isZoomed ? '縮小' : '放大'}
              className="flex h-10 items-center gap-1.5 rounded-full border border-[#f2ede2]/25 bg-[#1b241c]/88 px-3.5 text-xs font-medium text-[#f2ede2] transition-colors hover:bg-[#2c3a2e]"
            >
              {isZoomed ? (
                <>
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  <span>縮小</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  <span>放大</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsFullscreen(false);
                setIsZoomed(false);
              }}
              aria-label="關閉全螢幕燈箱"
              title="關閉"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f2ede2]/25 bg-[#1b241c]/88 text-[#f2ede2] transition-colors hover:bg-[#2c3a2e]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Left / Right photo browsing arrows */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPhoto(
                    photos[(activeIndex - 1 + photos.length) % photos.length].id,
                  );
                }}
                aria-label="燈箱上一張"
                className="fixed left-3 top-1/2 z-[62] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#f2ede2]/25 bg-[#1b241c]/85 text-[#f2ede2] transition-colors hover:bg-[#2c3a2e] sm:left-5"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPhoto(photos[(activeIndex + 1) % photos.length].id);
                }}
                aria-label="燈箱下一張"
                className="fixed right-3 top-1/2 z-[62] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#f2ede2]/25 bg-[#1b241c]/85 text-[#f2ede2] transition-colors hover:bg-[#2c3a2e] sm:right-5"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}

          {/* Centered uncropped original image — scrollable only when zoomed */}
          <div
            className={`flex max-h-[82vh] max-w-[94vw] ${
              isZoomed
                ? 'items-start justify-start overflow-auto p-4'
                : 'items-center justify-center overflow-hidden'
            }`}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsFullscreen(false);
                setIsZoomed(false);
              }
            }}
          >
            <img
              src={photo.imageUrl}
              alt={photo.title}
              referrerPolicy="no-referrer"
              onClick={() => setIsZoomed((z) => !z)}
              className={`m-auto rounded-[3px] shadow-[0_24px_64px_rgba(0,0,0,0.65)] transition-transform duration-200 ${
                photo.imageUrl?.includes('/storybook_') ? 'bg-[#f2ede2] p-3' : ''
              } ${
                isZoomed
                  ? 'max-h-none max-w-none cursor-zoom-out sm:w-[78vw] md:w-[68vw]'
                  : 'max-h-[80vh] max-w-[90vw] cursor-zoom-in object-contain'
              }`}
            />
          </div>

          {/* Minimal caption at bottom */}
          <div className="mt-4 max-w-2xl px-6 text-center text-[#f2ede2]">
            <p className="font-book text-sm font-semibold tracking-wide sm:text-base">
              {photo.title}
              {photos.length > 1 && (
                <span className="ml-2.5 text-xs font-normal text-[#f2ede2]/65 tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </span>
              )}
            </p>
            {displayStory && (
              <p className="mt-1 text-xs leading-relaxed text-[#f2ede2]/78 sm:text-[13px]">
                {displayStory}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
