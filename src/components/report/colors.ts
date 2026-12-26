import type { ClassGroup } from '../../data/attendance';
import type { CoverTone } from '../../data/reports';

/** SVG fill and HTML swatch of each programme. Term 3 is white with an ink edge. Teal is for marks only, never text. */
export const groupFill: Record<ClassGroup, string> = {
  bootcamp: 'fill-tertiary-container',
  term1: 'fill-primary',
  partner: 'fill-ink-black',
  term2: 'fill-bit-teal',
  term3: 'fill-white stroke-ink-black [stroke-width:1.5px]',
};

export const groupSwatch: Record<ClassGroup, string> = {
  bootcamp: 'bg-tertiary-container',
  term1: 'bg-primary',
  partner: 'bg-ink-black',
  term2: 'bg-bit-teal',
  term3: 'bg-white shadow-[inset_0_0_0_1.5px_#1a1a1a]',
};

/** "No" and "never came": an outline only. */
export const noSwatch = 'bg-transparent shadow-[inset_0_0_0_1.5px_#7b7487]';
export const noFill = 'fill-none stroke-outline [stroke-width:1.5px]';

/** Page colours of each cover, and the fill of each mark in its squares (see Cover in data/reports). */
export const coverTones: Record<CoverTone, { page: string; fills: Record<string, string> }> = {
  lime: {
    page: 'bg-bit-green text-ink-black',
    fills: {
      C: 'fill-tertiary-container stroke-ink-black',
      P: 'fill-primary stroke-ink-black',
      K: 'fill-ink-black stroke-ink-black',
      T: 'fill-bit-teal stroke-ink-black',
      W: 'fill-white stroke-ink-black',
    },
  },
  purple: { page: 'bg-primary text-white on-dark', fills: { F: 'fill-bit-green', V: 'fill-white' } },
  tint: { page: 'bg-tint text-ink-black', fills: { P: 'fill-primary', o: 'fill-none stroke-primary [stroke-width:1.5px]' } },
  coral: {
    page: 'bg-tertiary-fixed-dim text-ink-black',
    fills: { C: 'fill-tertiary-container', o: 'fill-none stroke-ink-black [stroke-width:1.5px]' },
  },
};
