import { Link } from 'react-router-dom';
import { BitCount, ButtonLink, Container, PageHeader, Section, Squares } from '../components/ui';
import { CommunityStories } from '../components/CommunityStories';
import { ReportTile } from '../components/report/ReportTile';
import { CountUp } from '../components/CountUp';
import { countedTo } from '../data/attendance';
import { reports } from '../data/reports';
import { currentTerm, nextTerm, type NextTerm } from '../data/currentTerm';
import {
  confidentCount,
  continueCount,
  headlineFigures,
  incomeCount,
  incomeNote,
  incomeSource,
  signUpCounts,
  surveyNote,
} from '../data/impactStats';
import { cn } from '../lib/utils';

type Milestone = {
  date: string;
  event: string;
  description: string;
  state?: 'now' | 'next';
};

/** Where each term meets. A term that isn't listed is described without its venues. */
const termVenues: Record<string, string> = {
  'Term 3': 'Hub with a Heart, Serangoon, and Buona Vista Zone D Residents’ Network',
};

const pastMilestones: Milestone[] = [
  {
    date: 'January 2026',
    event: 'Bit by Bit Coding founded',
    description: 'A group of computing students came together to teach coding for free.',
  },
  {
    date: '28 March 2026',
    event: 'First bootcamp',
    description: 'Three hours at CSM Academy, Aljunied. 20 people came.',
  },
  {
    date: 'April to June 2026',
    event: 'Term 1',
    description: 'Twelve Saturdays of Python at *SCAPE and WeWork Funan, from 11 April. 30 students came.',
  },
  {
    date: '4 July 2026',
    event: 'Club Rainbow bootcamp',
    description: 'A coding bootcamp for youths of Club Rainbow (Singapore).',
  },
  {
    date: 'July to October 2026',
    event: 'Term 2',
    description:
      'From 18 July at Ismaili CIVIC, Geylang: 16 weeks, made up of a 4-week taster and 12 main classes.',
  },
  {
    date: '24 October 2026',
    event: 'Term 2 showcase',
    description:
      'Students presented projects on the theme “Code for Tomorrow” to judges from SMU, Cognizant, GovTech, Forensights and Republic Polytechnic. Ms Elysa Chen, MP, was guest of honour.',
  },
];

/** Wording of the next term's entry, for each registration stage. */
function nextTermTeaser(term: NextTerm): { text: string; cta: string; href?: string } {
  const joinList = 'Join our mailing list to hear when sign-ups open for the term after.';
  switch (term.registration) {
    case 'open':
      return { text: `Sign-ups are open for our next ${term.course} course.`, cta: `Apply for ${term.name}` };
    case 'full':
      return { text: `${term.name} is full. ${joinList}`, cta: 'Get notified' };
    case 'closed':
      return { text: `Registration has closed. ${joinList}`, cta: 'Get notified' };
    case 'upcoming':
      return term.interestFormId
        ? {
            text: `Tell us you are interested in our next ${term.course} course.`,
            cta: 'Register your interest',
            href: `https://tally.so/r/${term.interestFormId}`,
          }
        : { text: 'Join our mailing list to hear when sign-ups open.', cta: 'Get notified' };
  }
}

export function ImpactPage() {
  const venues = termVenues[currentTerm.name];
  const teaser = nextTerm && nextTermTeaser(nextTerm);
  const milestones: Milestone[] = [
    ...pastMilestones,
    {
      date: `${currentTerm.startDate} ${currentTerm.startMonth.split(' ')[1]} to ${currentTerm.endDate}`,
      event: `${currentTerm.name}, running now`,
      description: `${currentTerm.course}${venues ? ` at ${venues}` : ''}.`,
      state: 'now',
    },
    ...(nextTerm && teaser
      ? [{ date: nextTerm.startMonth, event: `${nextTerm.name}, next`, description: teaser.text, state: 'next' as const }]
      : []),
  ];

  return (
    <div className="flex flex-col">
      <PageHeader title="Our impact" lead={`What happened in 2026, our first year, counted up to ${countedTo}.`} />

      {/* Headline figures */}
      <section className="pb-16 md:pb-24">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink-black/15 pt-10 lg:grid-cols-4">
            {headlineFigures.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse justify-end">
                <dt className="type-body muted mt-3 max-w-[22ch]">{figure.label}</dt>
                <dd className="font-display font-semibold leading-none whitespace-nowrap text-[clamp(2.25rem,0.9rem+5vw,4.5rem)] text-primary">
                  <CountUp value={figure.value} suffix={figure.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section title="Impact reports" lead="Each term and year in full: what happened, what went wrong and how we counted." tone="white">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {reports.map((report) => (
            <li key={report.slug}>
              <ReportTile report={report} compact />
            </li>
          ))}
        </ul>
        <p className="type-body mt-8">
          <Link to="/reports" className="link inline-block py-2">
            See all reports
          </Link>
        </p>
      </Section>

      {/* Counts, one square per person or reply */}
      <Section title="Who came, and what they told us" tone="tint">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <BitCount {...confidentCount} animate />
            <BitCount {...continueCount} animate />
            <p className="type-small muted max-w-[58ch]">{surveyNote}</p>
          </div>
          <div className="flex flex-col gap-8">
            {signUpCounts.map((item) => (
              <BitCount key={item.label} {...item} animate />
            ))}
          </div>
        </div>
        <figure className="mt-14 border-t border-ink-black/15 pt-10">
          <p className="type-quote max-w-[36ch]">{incomeNote}</p>
          <Squares {...incomeCount} animate className="mt-6 gap-1.5 max-w-[34rem]" squareClassName="w-4 h-4" />
          <figcaption className="type-small muted mt-4">{incomeSource}</figcaption>
        </figure>
      </Section>

      <CommunityStories />

      {/* Timeline */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <h2 className="type-section lg:col-span-4 lg:sticky lg:top-28 lg:self-start">Our first year, and what’s next</h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {milestones.map((m, i) => (
              <li key={m.event} className="relative pl-10 pb-10 last:pb-0">
                {i < milestones.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[7px] top-6 bottom-0 w-px bg-ink-black/15" />
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    'cut-square absolute left-0 top-1 w-[15px] h-[15px]',
                    m.state === 'next' ? 'bg-primary-fixed-dim' : m.state === 'now' ? 'bg-ink-black' : 'bg-primary',
                  )}
                />
                <p className="type-small muted">{m.date}</p>
                <h3 className="type-item mt-1">{m.event}</h3>
                <p className="type-body mt-2 max-w-[56ch]">{m.description}</p>
                {m.state === 'next' && teaser && (
                  <ButtonLink {...(teaser.href ? { href: teaser.href } : { to: '/apply' })} className="mt-5">
                    {teaser.cta}
                  </ButtonLink>
                )}
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </div>
  );
}
