import { Link } from 'react-router-dom';
import { Users, Heart, GraduationCap, Target, TrendingUp, BookOpen, Rocket, Tent, Code2, Presentation, Sparkles, CalendarClock, ArrowRight, type LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';
import { currentTerm, nextTerm, type NextTerm } from '../data/currentTerm';
import { impactStats, impactCohort, impactSampleSize } from '../data/impactStats';
import { CountUp } from '../components/CountUp';
import { CommunityStories } from '../components/CommunityStories';


type Milestone = {
  date: string;
  event: string;
  description: string;
  icon: LucideIcon;
  current?: boolean;
};

const milestones: Milestone[] = [
  { date: 'January 2026', event: 'Bit by Bit Coding founded', description: 'A group of passionate computing students came together with a mission.', icon: Rocket },
  { date: 'March 2026', event: 'First Bootcamp', description: 'Held our inaugural bootcamp at CSM Academy International, introducing coding to prospective students.', icon: Tent },
  { date: 'April 2026', event: 'Term 1: First Python Cohort', description: 'Launched our first structured Python pathway with 20 students.', icon: Code2 },
  { date: 'July 2026', event: 'Term 2 Begins', description: 'Our second 12-week Python course kicked off, with weekly classes and mentor chats running through October.', icon: BookOpen },
  { date: 'October 2026', event: 'Term 2 Student Showcase', description: 'Students presented their final Python projects to judges, parents and peers to close out the term.', icon: Presentation },
  // The current term comes from src/data/currentTerm.ts. When a new term starts, move this entry
  // into the list above as a past milestone and update currentTerm.ts.
  {
    date: currentTerm.startMonth,
    event: `${currentTerm.name} Begins`,
    description: `Our ${currentTerm.name} cohort started on ${currentTerm.startDate} with the ${currentTerm.weeks}-week ${currentTerm.course} course.`,
    icon: Sparkles,
    current: true,
  },
];

const bentoItems = [
  { title: 'Free Forever', description: 'No fees, ever. We believe coding education is a right.', icon: Heart, size: 'large', color: 'bg-surface' },
  { title: 'Volunteer Run', description: '100% run by passionate volunteers who care about education.', icon: Users, size: 'small', color: 'bg-surface-container-low' },
  { title: 'Singapore Based', description: 'Proudly serving Singaporean youth aged 13–22.', icon: Target, size: 'small', color: 'bg-surface' },
  { title: 'Structured Pathways', description: 'Multi-year curriculum from Python fundamentals to advanced AI/ML, C++, and robotics.', icon: TrendingUp, size: 'large', color: 'bg-surface-container-low' },
  { title: 'Industry Mentors', description: 'Learn from experienced programmers, educators, and senior students.', icon: GraduationCap, size: 'medium', color: 'bg-surface' },
  { title: 'Real Projects', description: 'Build real applications, not just toy programs.', icon: BookOpen, size: 'medium', color: 'bg-surface-container-low' },
];

/** Wording of the next-term card at the end of the timeline, for each registration stage. */
function nextTermTeaser(term: NextTerm): { date: string; text: string; cta: string } {
  const starts = `Starts ${term.startMonth}`;
  const joinList = 'Join our mailing list to hear when sign-ups open for the term after.';
  switch (term.registration) {
    case 'open':
      return {
        date: starts,
        text: `Sign-ups are open for our next ${term.weeks}-week ${term.course} course.`,
        cta: 'Register now',
      };
    case 'full':
      return { date: starts, text: `${term.name} is full. ${joinList}`, cta: 'Get notified' };
    case 'closed':
      return { date: starts, text: `Registration has closed. ${joinList}`, cta: 'Get notified' };
    case 'upcoming':
      return {
        date: `Coming ${term.startMonth}`,
        text: 'The next chapter starts soon. Join our mailing list to hear the moment sign-ups open.',
        cta: 'Get notified',
      };
  }
}

export function ImpactPage() {
  const teaser = nextTerm && nextTermTeaser(nextTerm);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-4 md:gap-6 py-12 md:py-16 px-4 sm:px-6 max-w-container mx-auto">
        <h1 className="font-display text-[28px] sm:text-[36px] md:text-[48px] text-ink-black leading-tight">
          Our <span className="drawn-underline text-primary">Impact</span>
        </h1>
        <p className="text-on-surface-variant text-[16px] md:text-[18px] max-w-2xl leading-relaxed px-2 sm:px-0">
          Measurable outcomes from our {impactCohort} cohort. Every number represents a student
          whose life we&apos;re working to change through coding education.
        </p>
      </section>

      {/* Stats Grid */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-surface-container border-y-2 border-ink-black/10">
        <p className="text-center text-on-surface-variant font-label text-[12px] md:text-[13px] mb-6 md:mb-8">
          {impactCohort} cohort · n={impactSampleSize} students surveyed
        </p>
        <div className="max-w-container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {impactStats.map((stat, i) => (
            <div
              key={i}
              className={`bg-surface p-6 md:p-8 wiggly-border hard-shadow hover-wiggle transform ${
                i % 2 === 0 ? '-rotate-1' : 'rotate-1'
              }`}
            >
              <div className={`w-10 h-10 md:w-12 md:h-12 ${stat.color} wiggly-border-thin flex items-center justify-center mb-4`}>
                <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <CountUp value={stat.value} suffix={stat.suffix} className="block font-display text-[28px] sm:text-[32px] md:text-[36px] font-bold text-ink-black mb-1" />
              <div className="font-display text-[16px] md:text-[18px] font-bold text-ink-black mb-2">{stat.label}</div>
              <p className="text-on-surface-variant text-[12px] md:text-[13px] leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stories */}
      <CommunityStories />

      {/* Milestones */}
      <section className="py-14 md:py-20 px-4 sm:px-6">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">
              Our <span className="drawn-underline text-primary">Journey</span>
            </h2>
            <p className="text-on-surface-variant text-[14px] md:text-[16px] mt-3 max-w-xl mx-auto">
              From a small group of students with an idea to three terms of free coding classes.
            </p>
          </div>

          <ol className="relative max-w-4xl mx-auto">
            {/* Spine: left on mobile, centred on desktop */}
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-5 md:left-1/2 md:-translate-x-1/2 w-1 rounded-full bg-gradient-to-b from-primary-fixed via-primary-container to-primary"
            />
            {milestones.map((m, i) => {
              const right = i % 2 === 1;
              return (
                <li key={m.event} className={cn('relative pl-16 md:pl-0 pb-8 md:pb-10 last:pb-0 md:grid md:grid-cols-2 md:gap-x-24', i > 0 && 'md:-mt-20')}>
                  {/* Marker */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute left-5 md:left-1/2 top-3 -translate-x-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full border-2 border-ink-black flex items-center justify-center z-10 shadow-hard-sm',
                      m.current ? 'bg-bit-green text-ink-black' : 'bg-primary text-on-primary',
                    )}
                  >
                    {m.current && <span className="absolute inset-0 rounded-full bg-bit-green motion-safe:animate-ping opacity-60" />}
                    <m.icon className="relative w-5 h-5" />
                  </span>

                  <div
                    className={cn(
                      'relative p-5 md:p-6 wiggly-border hover-wiggle transition-transform',
                      right ? 'md:col-start-2' : 'md:col-start-1 md:text-right',
                      m.current ? 'bg-primary text-on-primary hard-shadow-lg' : 'bg-surface hard-shadow',
                    )}
                  >
                    {/* Connector to the spine (desktop) */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'hidden md:block absolute top-8 w-12 h-0.5 bg-ink-black',
                        right ? '-left-12' : '-right-12',
                      )}
                    />
                    <div className={cn('flex flex-wrap items-center gap-2', !right && 'md:justify-end')}>
                      <span
                        className={cn(
                          'text-[11px] md:text-[12px] font-label font-bold uppercase tracking-wider',
                          m.current ? 'text-bit-green' : 'text-primary',
                        )}
                      >
                        {m.date}
                      </span>
                      {m.current && (
                        <span className="bg-bit-green text-ink-black text-[10px] md:text-[11px] font-label font-bold uppercase tracking-wider px-2 py-0.5 border border-ink-black organic-blob-1">
                          Happening now
                        </span>
                      )}
                    </div>
                    <h3
                      className={cn(
                        'font-display text-[17px] md:text-[20px] font-bold mt-1 mb-2',
                        m.current ? 'text-on-primary' : 'text-ink-black',
                      )}
                    >
                      {m.event}
                    </h3>
                    <p
                      className={cn(
                        'text-[13px] md:text-[14px] leading-relaxed',
                        m.current ? 'text-on-primary/90' : 'text-on-surface-variant',
                      )}
                    >
                      {m.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Next term teaser (from src/data/currentTerm.ts) */}
          {nextTerm && teaser && (
            <div className="relative max-w-4xl mx-auto pt-10 md:pt-12">
              {/* Dashed continuation of the spine */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-5 md:left-1/2 -translate-x-1/2 h-14 md:h-16 border-l-4 border-dashed border-primary/40"
              />
              <div
                className={cn(
                  'relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-x-24',
                )}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-5 md:left-1/2 top-3 -translate-x-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full border-2 border-dashed border-primary bg-surface text-primary flex items-center justify-center z-10"
                >
                  <CalendarClock className="w-5 h-5" />
                </span>
                <div
                  className={cn(
                    'relative p-5 md:p-6 border-2 border-dashed border-primary/60 rounded-sketch bg-surface-container-low',
                    milestones.length % 2 === 1 ? 'md:col-start-2' : 'md:col-start-1 md:text-right',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'hidden md:block absolute top-8 w-12 border-t-2 border-dashed border-primary/60',
                      milestones.length % 2 === 1 ? '-left-12' : '-right-12',
                    )}
                  />
                  <span className="text-primary text-[11px] md:text-[12px] font-label font-bold uppercase tracking-wider">
                    {teaser.date}
                  </span>
                  <h3 className="font-display text-[17px] md:text-[20px] font-bold text-ink-black mt-1 mb-2">
                    {nextTerm.name}
                  </h3>
                  <p className="text-on-surface-variant text-[13px] md:text-[14px] leading-relaxed mb-4">
                    {teaser.text}
                  </p>
                  <Link
                    to="/apply"
                    className="inline-flex items-center gap-1.5 bg-bit-green text-ink-black font-label font-bold text-[12px] md:text-[13px] px-4 py-2 border-2 border-ink-black wiggly-border hard-shadow-sm hover-wiggle"
                  >
                    {teaser.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-14 md:py-20 px-4 sm:px-6 bg-surface-container-low border-y-2 border-ink-black/10">
        <div className="max-w-container mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">
              What Makes Us Different
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {bentoItems.map((item, i) => (
              <div
                key={i}
                className={`${item.color} p-6 md:p-8 wiggly-border hard-shadow hover-wiggle transform ${
                  i % 3 === 0 ? '-rotate-1' : i % 3 === 2 ? 'rotate-1' : ''
                } ${item.size === 'large' ? 'lg:col-span-2' : ''}`}
              >
                <item.icon className="w-7 h-7 md:w-8 md:h-8 text-primary mb-4" />
                <h3 className="font-display text-[18px] md:text-[20px] font-bold text-ink-black mb-2">{item.title}</h3>
                <p className="text-on-surface-variant text-[13px] md:text-[14px] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
