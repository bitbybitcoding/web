import { useEffect, useRef, useState, type ReactNode } from 'react';
import { canAnimate } from '../../lib/useInView';
import { cn } from '../../lib/utils';
import { Container } from '../ui';

export interface Step {
  id: string;
  content: ReactNode;
}

/**
 * A picture that stays put while short texts scroll past it and change it.
 *
 *   <ScrollFigure steps={[{ id: 'all', content: <p>...</p> }]} finalStep={0}>
 *     {(step) => <MovingSquares squares={layouts[step]} ... />}
 *   </ScrollFigure>
 *
 * The render function fills the stage (a box of fixed height), so make its root `h-full`. On a phone the
 * stage sticks on top; keep each step's text to a few lines so it fits under it.
 *
 * With reduced motion, no IntersectionObserver or a very short screen there is no scrolling effect: the stage
 * shows `finalStep`, the complete picture, followed by all the texts. Printing does the same. Say in the texts anything that
 * only another step draws.
 */
export function ScrollFigure({
  steps,
  finalStep,
  children,
  className,
  stageClassName,
}: {
  steps: Step[];
  finalStep: number;
  children: (step: number) => ReactNode;
  className?: string;
  /** Extra classes for the sticky stage, such as its background on a coloured section. */
  stageClassName?: string;
}) {
  // A screen too short for the stage and a few lines of text gets the still version
  const [live] = useState(() => canAnimate() && window.innerHeight >= 500);
  const [step, setStep] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!live) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!stage.current) return;
      const wide = window.matchMedia('(min-width: 1024px)').matches;
      // The text nearest the reading line is the current one: mid screen beside the stage, just under it on a phone
      const bottom = stage.current.getBoundingClientRect().bottom;
      const line = wide ? window.innerHeight * 0.6 : bottom + (window.innerHeight - bottom) * 0.55;
      let next = 0;
      texts.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) next = i;
      });
      setStep(next);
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
  }, [live]);

  const complete = <div className="h-[24rem] lg:h-[34rem]">{children(finalStep)}</div>;

  if (!live) {
    return (
      <Container className={className}>
        <div data-stage="" data-step={finalStep}>
          {complete}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {steps.map((s) => (
            <div key={s.id} className="break-inside-avoid">
              {s.content}
            </div>
          ))}
        </div>
      </Container>
    );
  }

  return (
    <Container className={cn('lg:grid lg:grid-cols-12 lg:gap-10 print:block', className)}>
      <div
        ref={stage}
        data-stage=""
        data-step={step}
        className={cn(
          'sticky top-32 z-10 h-[clamp(17rem,52svh,27rem)] bg-surface border-b border-ink-black/10 lg:border-0 py-3 lg:order-2 lg:col-span-8 lg:self-start lg:h-[calc(100svh-9rem)] lg:max-h-[44rem] lg:bg-transparent print:hidden',
          stageClassName,
        )}
      >
        {children(step)}
      </div>
      <div className="hidden print:block">{complete}</div>
      <div className="lg:order-1 lg:col-span-4 print:mt-8">
        {steps.map((s, i) => (
          <div
            key={s.id}
            className="min-h-[calc(100svh-8rem-clamp(17rem,52svh,27rem))] pt-6 lg:min-h-[75vh] lg:pt-[30vh] print:min-h-0 print:pt-4"
          >
            <div
              ref={(el) => {
                texts.current[i] = el;
              }}
              data-step-text={i}
            >
              {s.content}
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
