import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number;
  /** Section name shown next to the counter, e.g. "Term 2" */
  label?: string;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({ images, index, label, onIndexChange, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const image = images[index];
  const count = images.length;

  const prev = useCallback(() => onIndexChange((index - 1 + count) % count), [index, count, onIndexChange]);
  const next = useCallback(() => onIndexChange((index + 1) % count), [index, count, onIndexChange]);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Tab') {
        // Keep focus inside the dialog
        const buttons = dialogRef.current?.querySelectorAll('button');
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const active = document.activeElement;
        const outside = !dialogRef.current?.contains(active);
        if (e.shiftKey ? active === first || outside : active === last || outside) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  // Lock page scroll and move focus into the dialog. The parent restores focus in onClose.
  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  // Preload neighbours so browsing feels instant
  useEffect(() => {
    [images[(index + 1) % count], images[(index - 1 + count) % count]].forEach((img) => {
      if (img) new Image().src = img.src;
    });
  }, [index, count, images]);

  if (!image) return null;

  const navButton =
    'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 md:w-12 md:h-12 bg-surface text-ink-black flex items-center justify-center hover:bg-bit-green transition-colors';

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}${label ? ` from ${label}` : ''}`}
      className="on-dark fixed inset-0 z-[100] bg-ink-black/95 flex flex-col text-white"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 md:px-6 py-3 type-small">
        <span aria-live="polite">
          {label && <span className="font-bold">{label}, </span>}
          photo {index + 1} of {count}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="w-11 h-11 bg-surface text-ink-black flex items-center justify-center hover:bg-bit-green transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Image */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 md:px-20 pb-4">
        {count > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className={`${navButton} left-2 md:left-6`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          onClick={(e) => e.stopPropagation()}
          className="cut-a max-w-full max-h-full object-contain"
        />
        {count > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className={`${navButton} right-2 md:right-6`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="px-4 md:px-6 pb-5 text-center type-small" onClick={(e) => e.stopPropagation()}>
        {image.caption && <span className="inline-block bg-bit-green text-ink-black font-bold px-2 mr-3 cut-a">{image.caption}</span>}
        <span>{image.alt}</span>
      </div>
    </div>
  );
}
