import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Container } from '../ui';

export interface ChapterLink {
  id: string;
  label: string;
}

/**
 * The slim bar that stays under the navigation: report name, current chapter, one square per chapter
 * filling as you pass it, and the list of contents.
 *
 *   <ReportBar title="Term 2" chapters={[{ id: 'attendance', label: 'Attendance' }]} />
 *
 * Put it straight after the cover, as a sibling of the chapters, so it stays stuck to the end.
 */
export function ReportBar({ title, chapters }: { title: string; chapters: ChapterLink[] }) {
  const [current, setCurrent] = useState(-1);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let next = -1;
      chapters.forEach((chapter, i) => {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= line) next = i;
      });
      setCurrent(next);
    };
    const queue = () => {
      frame = frame || requestAnimationFrame(measure);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [chapters]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <div
      ref={root}
      data-report-bar=""
      className="sticky top-[4.5rem] z-40 bg-surface text-ink-black border-b border-ink-black/15 print:hidden"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Container className="flex h-14 items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="type-small truncate">
            {/* On a phone the chapter needs the whole line */}
            <span className={cn('font-bold sm:mr-3', current >= 0 && 'max-sm:sr-only')}>{title}</span>
            {current >= 0 && <span className="muted">{chapters[current].label}</span>}
          </p>
          <div aria-hidden="true" className="mt-1 flex gap-[3px]">
            {chapters.map((chapter, i) => (
              <span
                key={chapter.id}
                data-filled={i <= current || undefined}
                className={cn('cut-square w-2 h-2', i <= current ? 'bg-primary' : 'bg-primary-fixed-dim/60')}
              />
            ))}
          </div>
        </div>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-bold type-small"
        >
          Contents
          <ChevronDown aria-hidden="true" className={cn('w-4 h-4', open && 'rotate-180')} />
        </button>
      </Container>
      <nav
        id={panelId}
        aria-label="Contents"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-ink-black/15 bg-surface max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain"
      >
        <Container className="py-3">
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {chapters.map((chapter, i) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  aria-current={i === current ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center gap-3 font-semibold"
                >
                  <span aria-hidden="true" className={cn('cut-square w-2.5 h-2.5', i <= current ? 'bg-primary' : 'bg-primary-fixed-dim/60')} />
                  <span className={cn(i === current && 'here')}>{chapter.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </nav>
    </div>
  );
}
