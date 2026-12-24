import { useCallback, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const options = [
  { path: '/apply', label: 'Apply as Student' },
  { path: '/tutor', label: 'Apply as Tutor' },
];

/** 'hover' closes when the mouse leaves; 'pinned' (clicked, tapped or keyed) stays open. */
export type ApplyMode = 'closed' | 'hover' | 'pinned';

export function ApplyMenu({ mode, onChange }: { mode: ApplyMode; onChange: (mode: ApplyMode) => void }) {
  const { pathname } = useLocation();
  const open = mode !== 'closed';
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pointer = useRef('');
  const closeTimer = useRef<number | undefined>(undefined);

  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);
  useEffect(() => cancelClose, [cancelClose]);

  const change = (next: ApplyMode) => {
    cancelClose();
    onChange(next);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => {
      cancelClose();
      onChange('closed');
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      close();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    // Clicks inside an embedded form never reach this document; the window only loses focus.
    const onWindowBlur = () => {
      if (document.activeElement instanceof HTMLIFrameElement) close();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, onChange, cancelClose]);

  return (
    <div
      ref={rootRef}
      className="relative hidden sm:block"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        cancelClose();
        if (mode === 'closed') onChange('hover');
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse' || mode !== 'hover') return;
        cancelClose();
        closeTimer.current = window.setTimeout(() => {
          // Keep it open for someone who has tabbed into it.
          if (!rootRef.current?.querySelector(':focus-visible')) onChange('closed');
        }, 150);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) change('closed');
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="btn btn-solid min-h-11 px-5 py-2 text-base"
        aria-expanded={open}
        aria-controls="apply-menu"
        onPointerDown={(e) => {
          pointer.current = e.pointerType;
        }}
        onClick={(e) => {
          // detail is 0 for Enter and Space. A second mouse click never closes, so a double click is safe.
          const mouse = e.detail > 0 && pointer.current === 'mouse';
          change(mode === 'pinned' && !mouse ? 'closed' : 'pinned');
        }}
      >
        Apply
        <ChevronDown aria-hidden="true" className={cn('w-4 h-4 transition-transform', open && 'rotate-180')} />
      </button>

      {/* The top padding bridges the space under the button, so the mouse can reach the links. */}
      <div id="apply-menu" hidden={!open} className="absolute right-0 top-full pt-2">
        <ul className="w-56 bg-white border border-ink-black/15 py-1">
          {options.map((option) => {
            const current = pathname === option.path;
            return (
              <li key={option.path}>
                <Link
                  to={option.path}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => change('closed')}
                  className="flex min-h-12 items-center whitespace-nowrap px-4 text-base hover:bg-bit-green focus-visible:-outline-offset-[3px]"
                >
                  <span className={cn('px-0.5', current && 'here font-bold')}>{option.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
