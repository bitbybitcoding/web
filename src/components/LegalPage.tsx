import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '../lib/utils';
import { Container } from './ui';

/**
 * The shared layout of the five policy documents. The wording lives in each page;
 * only the contents list is added here (marked data-chrome).
 */

export type ContentsEntry = readonly [id: string, label: string];

// Styles for the plain elements inside a document, so the text needs no classes of its own.
const prose = cn(
  'min-w-0 max-w-[38rem] break-words',
  '[&_p]:mb-4 [&_strong]:font-bold',
  '[&_a]:font-semibold [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-[0.2em] [&_a]:decoration-primary-container',
  '[&_a:hover]:bg-bit-green',
);

export function LegalPage({
  label,
  title,
  lead,
  meta,
  contents,
  footnote,
  children,
}: {
  /** The document family, shown quietly under the title */
  label?: string;
  title: string;
  lead: string;
  meta?: ReactNode;
  contents: ContentsEntry[];
  footnote: ReactNode;
  children: ReactNode;
}) {
  const current = useCurrentSection(contents);
  const list = (
    <ol>
      {contents.map(([id, name]) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={current === id ? 'location' : undefined}
            className="flex min-h-11 lg:min-h-0 items-center py-1.5 leading-snug hover:underline underline-offset-4"
          >
            <span className={cn(current === id && 'here font-bold')}>{name}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <Container className="pt-12 md:pt-20 pb-20">
      <header className="flex flex-col border-b border-ink-black/15 pb-8 md:pb-10">
        {label && <p className="order-last mt-1 type-small muted">{label}</p>}
        <h1 className="type-page max-w-[18ch]">{title}</h1>
        <p className="type-lead mt-5 max-w-[52ch] muted">{lead}</p>
        {meta && <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 type-small muted">{meta}</div>}
      </header>

      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-20">
        <div data-chrome className="pt-6 lg:pt-10">
          <details className="lg:hidden border-b border-ink-black/15 pb-2">
            <summary className="flex min-h-11 cursor-pointer items-center font-bold">Contents</summary>
            <nav aria-label="Contents" className="type-small pt-1">
              {list}
            </nav>
          </details>
          <nav
            aria-label="Contents"
            className="hidden lg:block sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 pb-4 type-small"
          >
            <p className="mb-2 font-bold">Contents</p>
            {list}
          </nav>
        </div>

        <div className={cn(prose, 'pt-8 lg:pt-10')}>
          {children}
          <div className="mt-14 border-t border-ink-black/15 pt-6 type-small muted">{footnote}</div>
        </div>
      </div>
    </Container>
  );
}

/** The last section whose heading has passed the top third of the window. */
function useCurrentSection(contents: ContentsEntry[]) {
  const [current, setCurrent] = useState(contents[0]?.[0]);
  useEffect(() => {
    const update = () => {
      let found = contents[0]?.[0];
      for (const [id] of contents) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 3) found = id;
      }
      setCurrent(found);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [contents]);
  return current;
}

export function LegalSection({
  id,
  title,
  level = 2,
  children,
}: {
  id: string;
  title: string;
  level?: 2 | 3;
  children: ReactNode;
}) {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 pt-10 first:pt-0">
      <Heading
        id={`${id}-title`}
        className={cn('font-display font-semibold leading-tight mb-5 text-balance', level === 2 ? 'text-[1.625rem]' : 'text-[1.375rem]')}
      >
        {title}
      </Heading>
      {children}
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="font-bold text-[1.1875rem] leading-snug mt-8 mb-3">{children}</h3>;
}

/** A list marked with small cut squares. */
export function Bullets({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cn('mb-4 space-y-2', className)}>
      {items.map((item, i) => (
        <li key={i} className="relative pl-5">
          <span aria-hidden="true" className="cut-square absolute left-0 top-[0.6em] w-2 h-2 bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A real sequence, numbered. The number is text so it can be copied with the step. */
export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="mb-5">
      {items.map((item, i) => (
        <li key={item} className="flex gap-4 border-t border-ink-black/15 py-3">
          <span className="w-5 shrink-0 font-display font-semibold text-xl leading-[1.35] text-primary">{i + 1}</span>
          <p className="!mb-0">{item}</p>
        </li>
      ))}
    </ol>
  );
}

/** Something set apart from the running text. `warn` for matters of safety and discipline. */
export function Note({ warn, className, children }: { warn?: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'mb-5 border-l-4 px-4 py-4 sm:px-5 [&>p:last-child]:!mb-0 [&>ul:last-child]:!mb-0',
        warn ? 'border-tertiary bg-tertiary-fixed/40' : 'border-primary bg-tint',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function VersionHistory({ entries }: { entries: { version: string; date: string; note: string; current?: boolean }[] }) {
  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.version} className="flex gap-4 border-t border-ink-black/15 py-4">
          <span className="w-10 shrink-0 font-bold">{entry.version}</span>
          <div>
            <p className="!mb-1 font-bold">
              {entry.date}
              {entry.current && (
                <>
                  {' '}
                  <span className="ml-2 bg-bit-green px-1.5 type-small font-normal">Current</span>
                </>
              )}
            </p>
            <p className="!mb-0 type-small muted">{entry.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
