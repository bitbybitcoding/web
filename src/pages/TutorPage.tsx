import { ButtonLink, Container, Photo, Section } from '../components/ui';
import { leadership, tutors, type TeamMember } from '../data/team';
import { cn } from '../lib/utils';

const applyUrl = 'https://tally.so/r/rjl8lv';

const commitment = [
  { term: 'Sessions', detail: 'Saturdays, three-hour classes' },
  { term: 'Term length', detail: '16 Saturdays' },
  { term: 'Prep time', detail: '1 to 2 hours a week of lesson preparation' },
  { term: 'Team meetings', detail: 'A monthly team sync, virtual or in person' },
];

const requirements = [
  'You care about coding and teaching',
  'You are patient with beginners and can put yourself in their shoes',
  'You can commit to at least one term',
  'You study or work in a tech-related field',
  'You are based in Singapore (classes are in person)',
];

const benefits = [
  'Certificates of appreciation and public recognition for your work.',
  'Volunteer experience and references for university or job applications.',
  'Practice at explaining, leading and communicating, while firming up what you already know.',
  'A team of tutors, educators and computing people to work with.',
  'We work around your schedule and exam periods.',
];

// Quotes come from src/data/team.ts, so they always match the Team page.
const [first, ...others] = ['Brian Lim', 'Pratik Ghosh', 'Yixiang Fan']
  .map((name) => [...leadership, ...tutors].find((member) => member.name === name))
  .filter((member): member is TeamMember => Boolean(member?.quote));

function Speaker({ member }: { member: TeamMember }) {
  return (
    <figcaption className="mt-5 flex items-center gap-4">
      <span className="block w-16 shrink-0 aspect-[4/5] overflow-hidden cut-c">
        <img
          src={member.image}
          alt={member.name}
          width={member.width}
          height={member.height}
          loading="lazy"
          className={cn('block w-full h-full object-cover', member.focus)}
        />
      </span>
      <span>
        <span className="block font-bold">{member.name}</span>
        <span className="block type-small muted">{member.role}</span>
      </span>
    </figcaption>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="cut-square mt-2 w-2.5 h-2.5 bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TutorPage() {
  return (
    <div>
      <header className="pt-12 pb-16 md:pt-20 md:pb-24">
        <Container className="grid items-center gap-10 lg:gap-14 lg:grid-cols-[5fr_7fr]">
          <div>
            <h1 className="type-page">Teach Python on Saturdays</h1>
            <p className="type-lead mt-5 max-w-[48ch] muted">
              Our classes are free for students and taught by 24 volunteer tutors, none of them paid. You don&rsquo;t need to
              have taught before.
            </p>
            <ButtonLink href={applyUrl} className="mt-8">
              Apply to tutor
            </ButtonLink>
          </div>
          <Photo
            src="/assets/term2_aug08_tutor_and_student.webp"
            alt="Tutor smiling as a student works through a coding exercise"
            width={1600}
            height={1200}
            cut="b"
            eager
          />
        </Container>
      </header>

      <Section title="What the role involves" tone="white">
        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20 items-start">
          <div>
            <p className="type-lead max-w-[52ch]">
              You teach the weekly classes and mentor students one-on-one as they work through Python.
            </p>
            <dl className="mt-8 border-b border-ink-black/15">
              {commitment.map((item) => (
                <div key={item.term} className="grid gap-x-6 border-t border-ink-black/15 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-bold">{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="cut-a bg-tint p-7 md:p-9">
            <h3 className="type-item mb-5">What you get</h3>
            <Bullets items={benefits} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-start">
          <div>
            <h2 className="type-section">Who can apply</h2>
            <p className="type-body mt-4 mb-8 max-w-[52ch] muted">
              Industry professionals, students with coding experience and senior learners are all welcome. No formal
              teaching experience is needed.
            </p>
            <Bullets items={requirements} />
          </div>
          <Photo
            src="/assets/wework_class_nicholasguiding_term1.webp"
            alt="Tutor Nicholas leaning in to help a student with their code"
            width={1600}
            height={1200}
            cut="c"
          />
        </div>
      </Section>

      <Section title="From our tutors" tone="purple">
        <div className="grid gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
          {first && (
            <figure>
              <blockquote className="type-quote">
                <p>&ldquo;{first.quote}&rdquo;</p>
              </blockquote>
              <Speaker member={first} />
            </figure>
          )}
          <div className="space-y-10">
            {others.map((member) => (
              <figure key={member.name} className="border-t border-white/25 pt-6 first:border-0 first:pt-0">
                <blockquote className="font-display font-medium text-xl leading-normal">
                  <p>&ldquo;{member.quote}&rdquo;</p>
                </blockquote>
                <Speaker member={member} />
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Join the next term">
        <p className="type-body -mt-4 mb-8 max-w-[55ch] muted">
          Tell us about yourself in the application form. If you have questions first, write to us.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={applyUrl}>Apply to tutor</ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </Section>
    </div>
  );
}
