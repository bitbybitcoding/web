import { GraduationCap, Heart, Star, Users, type LucideIcon } from 'lucide-react';

/**
 * Impact survey results. Shared by the homepage and the Impact page so the
 * numbers can never disagree. Update here when new survey data comes in.
 */
export const impactCohort = 'April–June 2026';
export const impactSampleSize = 15;

export interface ImpactStat {
  /** Numeric value, animated by <CountUp /> */
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: LucideIcon;
  /** Tailwind classes for the icon tile on the Impact page */
  color: string;
}

export const impactStats: ImpactStat[] = [
  {
    value: 80,
    suffix: '%',
    label: 'First-time coders',
    description: `Of ${impactCohort} students surveyed had never coded before`,
    icon: Users,
    color: 'bg-primary text-on-primary',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Increased confidence',
    description: 'Every student surveyed reported more confidence in coding',
    icon: Heart,
    color: 'bg-tertiary text-on-primary',
  },
  {
    value: 87,
    suffix: '%',
    label: 'Want to continue',
    description: 'Of students surveyed want to continue learning with BbB',
    icon: Star,
    color: 'bg-bit-green text-ink-black',
  },
  {
    value: 93,
    suffix: '%',
    label: 'More likely to pursue coding',
    description: 'Of students surveyed are more likely to pursue coding pathways',
    icon: GraduationCap,
    color: 'bg-secondary text-on-primary',
  },
];
