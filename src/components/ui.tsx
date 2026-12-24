import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../lib/useInView';
import { cn } from '../lib/utils';

type Tone = 'paper' | 'white' | 'tint' | 'purple' | 'ink' | 'lime';

const tones: Record<Tone, string> = {
  paper: 'bg-surface text-ink-black',
  white: 'bg-white text-ink-black',
  tint: 'bg-tint text-ink-black',
  purple: 'bg-primary text-white on-dark',
  ink: 'bg-ink-black text-white on-dark',
  lime: 'bg-bit-green text-ink-black',
};

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('max-w-container mx-auto px-5 sm:px-8', className)}>{children}</div>;
}

/** Opening of every inside page: left aligned, no label above the title. */
export function PageHeader({
  title,
  lead,
  tone = 'paper',
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  tone?: Tone;
  children?: ReactNode;
}) {
  return (
    <header className={cn(tones[tone], 'pt-14 pb-10 md:pt-24 md:pb-16')}>
      <Container>
        <h1 className="type-page max-w-[18ch]">{title}</h1>
        {lead && <p className="type-lead mt-5 md:mt-7 max-w-[58ch] muted">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  );
}

export function Section({
  title,
  lead,
  tone = 'paper',
  id,
  className,
  children,
}: {
  title?: ReactNode;
  lead?: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={cn(tones[tone], 'py-16 md:py-24 scroll-mt-20', className)}>
      <Container>
        {title && <h2 className="type-section max-w-[22ch]">{title}</h2>}
        {lead && <p className="type-body mt-4 max-w-[62ch] muted">{lead}</p>}
        {children && <div className={cn((title || lead) && 'mt-10 md:mt-14')}>{children}</div>}
      </Container>
    </section>
  );
}

type ButtonVariant = 'solid' | 'lime' | 'outline';

// Full class names, so Tailwind can see them and keep the styles.
const buttonClasses: Record<ButtonVariant, string> = { solid: 'btn-solid', lime: 'btn-lime', outline: 'btn-outline' };
const cutClasses = { a: 'cut-a', b: 'cut-b', c: 'cut-c' };

/** A link that looks like a button. `to` for pages on this site, `href` for anything else. */
export function ButtonLink({
  to,
  href,
  variant = 'solid',
  className,
  children,
}: {
  to?: string;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  const classes = cn('btn', buttonClasses[variant], className);
  if (to) return <Link to={to} className={classes}>{children}</Link>;
  const external = href?.startsWith('http');
  return (
    <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
    </a>
  );
}

/** Photo with slightly uneven, hand-cut edges. Always pass the file's real width and height. */
export function Photo({
  src,
  alt,
  width,
  height,
  caption,
  cut = 'a',
  eager = false,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
  cut?: 'a' | 'b' | 'c';
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('block w-full h-auto object-cover', cutClasses[cut], imgClassName)}
      />
      {caption && <figcaption className="type-small mt-3 muted">{caption}</figcaption>}
    </figure>
  );
}

/** A whole group of squares lands within this, however many there are. */
const LANDING_MS = 1200;
const FALL_MS = 420; // as in .square-drop

/**
 * `of` squares, the first `count` of them filled. Decoration: say the numbers in text nearby.
 * With `animate`, they land one by one when the group scrolls into view.
 */
export function Squares({
  count,
  of,
  animate = false,
  className,
  squareClassName,
}: {
  count: number;
  of: number;
  animate?: boolean;
  className?: string;
  squareClassName: string;
}) {
  const { ref, animates, seen } = useInView<HTMLDivElement>(animate);
  const step = Math.min(16, (LANDING_MS - FALL_MS) / Math.max(of - 1, 1));

  return (
    <div ref={ref} aria-hidden="true" data-squares="" className={cn('flex flex-wrap', className)}>
      {Array.from({ length: of }, (_, i) => (
        <span
          key={i}
          className={cn(
            'cut-square',
            squareClassName,
            i < count ? 'bg-primary' : 'bg-primary-fixed-dim/60',
            animates && (seen ? 'square-drop' : 'invisible print:visible'),
          )}
          style={animates && seen ? { animationDelay: `${Math.round(i * step)}ms` } : undefined}
        />
      ))}
    </div>
  );
}

/** A count drawn as squares, e.g. 45 of 47. Use for small groups instead of a percentage. */
export function BitCount({ count, of, label, animate }: { count: number; of: number; label: string; animate?: boolean }) {
  return (
    <div>
      <p className="type-item">
        {label}: <span className="whitespace-nowrap">{count} of {of}</span>
      </p>
      <Squares count={count} of={of} animate={animate} className="mt-3 gap-1" squareClassName="w-3.5 h-3.5" />
    </div>
  );
}
