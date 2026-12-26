import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';
import { Section } from '../ui';

/**
 * A chapter of a report: a `Section` whose anchor clears the navigation and the report bar.
 * Its `id` must be listed in the ReportBar's chapters.
 *
 *   <Chapter id="income" title="Household income" tone="tint">...</Chapter>
 */
export function Chapter({ className, ...props }: ComponentProps<typeof Section> & { id: string }) {
  return <Section {...props} className={cn('scroll-mt-32', className)} />;
}
