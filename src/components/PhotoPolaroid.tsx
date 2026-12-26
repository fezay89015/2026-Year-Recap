import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { MemoryPhoto, TapeStyle } from '../types/book';
import { BotanicalSketchCard } from './BotanicalIllustrations';

const TAPE_CLASS: Record<TapeStyle, string> = {
  sage: 'washi-tape-sage',
  gold: 'washi-tape-gold',
  brown: 'washi-tape-brown',
};

interface PhotoPolaroidProps {
  photo: MemoryPhoto;
  onOpen: (photoId: string) => void;
  compact?: boolean;
  gridTile?: boolean;
  isPresenting?: boolean;
  photoIndex?: number;
  totalPhotos?: number;
  isDragging?: boolean;
  isDragTarget?: boolean;
  onDragStartTile?: (index: number) => void;
  onDragEnterTile?: (index: number) => void;
  onDropOnTile?: (targetIndex: number) => void;
  onDragEndTile?: () => void;
  onMoveTile?: (fromIndex: number, toIndex: number) => void;
}

export function PhotoPolaroid({
  photo,
  onOpen,
  gridTile = false,
  isPresenting = false,
  photoIndex,
  totalPhotos = 0,
  isDragging = false,
  isDragTarget = false,
  onDragStartTile,
  onDragEnterTile,
  onDropOnTile,
  onDragEndTile,
  onMoveTile,
}: PhotoPolaroidProps) {
  const [imageError, setImageError] = useState(false);
  const tape = TAPE_CLASS[photo.tape] ?? TAPE_CLASS.gold;
  const showImage = Boolean(photo.imageUrl) && !imageError;
  const isPrePainted = Boolean(photo.imageUrl?.includes('/storybook_'));
  const oneLineText = (photo.story || photo.caption || '').trim();

  const canReorder =
    gridTile &&
    !isPresenting &&
    typeof photoIndex === 'number' &&
    totalPhotos > 1 &&
    Boolean(onMoveTile);

  if (gridTile) {
    return (
      <div
        draggable={canReorder}
        onDragStart={(e) => {
          if (!canReorder || typeof photoIndex !== 'number') return;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(photoIndex));
          onDragStartTile?.(photoIndex);
        }}
        onDragOver={(e) => {
          if (!canReorder || typeof photoIndex !== 'number') return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          onDragEnterTile?.(photoIndex);
        }}
        onDrop={(e) => {
          if (!canReorder || typeof photoIndex !== 'number') return;
          e.preventDefault();
          onDropOnTile?.(photoIndex);
        }}
        onDragEnd={() => {
          onDragEndTile?.();
        }}
        className={`group/tile relative flex h-full flex-col pt-1.5 transition-all duration-200 hover:z-20 hover:!rotate-0 hover:scale-[1.02] ${
          isDragging ? 'opacity-45 scale-[0.97]' : ''
        } ${
          isDragTarget
            ? 'z-30 rounded-[4px] ring-2 ring-[#546b4f] ring-offset-2 ring-offset-[#f2ede2]'
            : ''
        }`}
        style={{ transform: `rotate(${(photo.tiltDeg * 0.45).toFixed(2)}deg)` }}
      >
        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-0 z-10 h-3 w-12 -translate-x-1/2 -rotate-1 rounded-[1px] ${tape}`}
        />

        {/* Quick-reorder arrows on hover/focus in edit mode */}
        {canReorder && typeof photoIndex === 'number' && (
          <div className="absolute right-2 top-2.5 z-20 flex items-center gap-0.5 opacity-0 transition-opacity duration-150 group-hover/tile:opacity-100 focus-within:opacity-100">
            <button
              type="button"
              disabled={photoIndex === 0}
              onClick={(e) => {
                e.stopPropagation();
                onMoveTile?.(photoIndex, photoIndex - 1);
              }}
              aria-label={`往前移動「${photo.title}」`}
              title="往前移"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#cfc1a8] bg-[#faf6ee]/95 text-[#4e3d2d] shadow-sm transition-colors hover:bg-[#e5dcc9] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={photoIndex >= totalPhotos - 1}
              onClick={(e) => {
                e.stopPropagation();
                onMoveTile?.(photoIndex, photoIndex + 1);
              }}
              aria-label={`往後移動「${photo.title}」`}
              title="往後移"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#cfc1a8] bg-[#faf6ee]/95 text-[#4e3d2d] shadow-sm transition-colors hover:bg-[#e5dcc9] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => onOpen(photo.id)}
          aria-label={`查看照片：${photo.title}`}
          className={`group relative flex h-full w-full flex-col rounded-[2px] border border-[#cfc1a8] bg-[#f7f3ea] p-1.5 pb-2 text-left shadow-[0_2px_7px_rgba(68,54,40,0.1)] transition-shadow hover:shadow-[0_5px_12px_rgba(68,54,40,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f] ${
            canReorder ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
        >
          <div className="relative min-h-0 flex-1 w-full overflow-hidden rounded-[1px] bg-[#f2ede2]">
            {showImage ? (
              <img
                src={photo.imageUrl}
                alt={photo.title}
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.05] ${
                  isPrePainted
                    ? 'scale-[1.08] object-contain mix-blend-multiply brightness-[1.09] contrast-[1.06]'
                    : 'object-cover'
                }`}
              />
            ) : (
              <BotanicalSketchCard
                variant={photo.sketchVariant ?? 'fern'}
                title={!isPresenting && photo.isPlaceholder ? '點擊上傳' : photo.title}
                isPlaceholder={!isPresenting && photo.isPlaceholder}
              />
            )}

            <span
              aria-hidden="true"
              className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#4e3d2d]/60 text-[#f6f1e6] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <Maximize2 className="h-3 w-3" />
            </span>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-1.5 px-0.5">
            <h3 className="font-book truncate text-[12px] font-semibold leading-tight text-[#4e3d2d]">
              {photo.title}
            </h3>
            {canReorder && typeof photoIndex === 'number' && (
              <span className="shrink-0 text-[10px] text-[#8d7a64] tabular-nums">
                #{photoIndex + 1}
              </span>
            )}
          </div>
        </button>
      </div>
    );
  }

  return (
    <div
      className="relative pt-2.5 transition-transform duration-200 hover:z-20 hover:!rotate-0 hover:scale-[1.02]"
      style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
    >
      <span
        aria-hidden="true"
        className={`absolute -top-0.5 left-5 z-10 h-4 w-12 -rotate-6 rounded-[1px] ${tape}`}
      />
      <span
        aria-hidden="true"
        className={`absolute -top-0.5 right-5 z-10 h-4 w-12 rotate-[7deg] rounded-[1px] ${tape}`}
      />

      <button
        type="button"
        onClick={() => onOpen(photo.id)}
        aria-label={`查看照片：${photo.title}`}
        className={`group relative flex w-full flex-col rounded-[2px] border border-[#cfc1a8] bg-[#f7f3ea] text-left shadow-[0_3px_10px_rgba(68,54,40,0.12)] transition-shadow hover:shadow-[0_6px_16px_rgba(68,54,40,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#546b4f] ${
          isPresenting ? 'p-2.5 pb-3.5' : 'p-2 pb-3'
        }`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1px] bg-[#f2ede2]">
          {showImage ? (
            <img
              src={photo.imageUrl}
              alt={photo.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                isPrePainted
                  ? 'scale-[1.04] object-contain mix-blend-multiply brightness-[1.09] contrast-[1.06]'
                  : 'object-cover'
              }`}
            />
          ) : (
            <BotanicalSketchCard
              variant={photo.sketchVariant ?? 'fern'}
              title={!isPresenting && photo.isPlaceholder ? '點擊上傳照片' : photo.title}
              isPlaceholder={!isPresenting && photo.isPlaceholder}
            />
          )}

          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#4e3d2d]/60 text-[#f6f1e6] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-2 flex flex-col gap-0.5 px-0.5">
          <h3 className="font-book truncate text-[14px] font-semibold leading-snug text-[#4e3d2d]">
            {photo.title}
          </h3>
          {oneLineText && (
            <p className="truncate text-xs leading-relaxed text-[#725f4b]">
              {oneLineText}
            </p>
          )}
        </div>
      </button>
    </div>
  );
}
