import { ButtonLink, Container, PageHeader, Section } from '../components/ui';
import { currentTerm, nextTerm, isRegistrationOpen } from '../data/currentTerm';
import { cn } from '../lib/utils';

const pythonStages = [
  {
    title: 'Python Taster',
    description:
      'New to Python? Start here. A beginner-friendly 4-week module on Python basics: learn the fundamentals and build simple projects while deciding whether to commit to the core.',
    weeks: 4,
    running: true,
    topics: ['Variables', 'Operators', 'Input & Output', 'Loops', 'Control Flow', 'Simple Data Structures'],
  },
  {
    title: 'Python: Beginner \u2192 Intermediate',
    description:
      "Students who clear the 4-week taster are invited to master the core concepts of Python over the next 12 weeks. Build your first command-line applications, learn how modularity is Python's superpower, and understand algorithmic thinking. At the end of the module, a mini-hackathon shows how far you can take your learning.",
    weeks: 12,
    running: true,
    topics: ['Functions', 'File I/O', 'CSV Module', 'Binary & Hexadecimal Encoding', 'Algorithms'],
  },
  {
    title: 'Python: Intermediate \u2192 Advanced',
    description:
      "Take your Python skills to the web. Build back-end services with Flask and connect them to HTML/CSS front-ends. Design, query and manage relational databases to power your applications. After this module, you'll be ready to build big, powerful apps.",
    running: false,
    topics: ['Flask', 'HTML', 'CSS', 'SQLAlchemy', 'SQL', 'Database Design', 'ORM'],
  },
];

const otherPathways = [
  {
    title: 'AI & Machine Learning',
    description: 'Explore machine learning concepts, train models, and build intelligent applications using Python.',
    level: 'Intermediate',
  },
  {
    title: 'C++ & Algorithms',
    description: 'Master data structures, algorithms, and computational thinking with C++.',
    level: 'Advanced, ages 13 and up',
  },
  {
    title: '#GirlsWhoCode',
    description: 'An inclusive track designed to empower young women in tech through coding.',
    level: 'All levels',
  },
];

const placementSteps = [
  { title: 'Apply', description: 'Fill out the short application form to join the programme.' },
  {
    title: 'Interview',
    description: 'A short, informal chat to help us get to know you. No coding experience required.',
  },
  { title: 'Place', description: 'We match you to the module that fits your current level.' },
];

const open = isRegistrationOpen && nextTerm !== null;

function describeNextTerm() {
  if (!nextTerm) return 'The next term has not been announced yet.';
  if (nextTerm.registration === 'full') return `${nextTerm.name} is full.`;
  if (nextTerm.registration === 'closed') return `Applications for ${nextTerm.name} have closed.`;
  return `${nextTerm.name} is expected in ${nextTerm.startMonth}.`;
}
const nextTermStatus = describeNextTerm();

export function PathwaysPage() {
  return (
    <>
      <PageHeader
        title="Learning pathways"
        lead="From your first line of Python to building complex applications. Get the fundamentals solid first, then go further."
      >
        <div className="border-t-2 border-ink-black pt-5 md:flex md:items-center md:justify-between md:gap-8">
          <p className="max-w-[56ch]">
            {open && nextTerm ? (
              <>
                <strong>Applications for {nextTerm.name} are open.</strong> {nextTerm.course} starts in {nextTerm.startMonth}.{' '}
                {currentTerm.name} is running until {currentTerm.endDate}.
                {nextTerm.interestFormId && (
                  <>
                    {' '}
                    Not ready to apply?{' '}
                    <a
                      href={`https://tally.so/r/${nextTerm.interestFormId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      Register your interest
                    </a>
                    .
                  </>
                )}
              </>
            ) : (
              <>
                <strong>{currentTerm.name} is in progress.</strong>{' '}
                {nextTermStatus}
              </>
            )}
          </p>
          <ButtonLink to="/apply" className="mt-4 md:mt-0 shrink-0 whitespace-nowrap">
            {open && nextTerm ? `Apply for ${nextTerm.name}` : 'Join the mailing list'}
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white" title="The Python core" lead="Three stages, taken in order. Each square is one week of Saturday class.">
        <ol>
          {pythonStages.map((stage) => (
            <li
              key={stage.title}
              className="grid gap-x-12 gap-y-6 border-t border-ink-black/15 py-8 md:py-10 lg:grid-cols-12 last:pb-0"
            >
              <div className="lg:col-span-4">
                <h3 className="type-item text-2xl">{stage.title}</h3>
                {stage.weeks ? (
                  <>
                    <div aria-hidden="true" className="mt-4 grid w-max grid-cols-6 gap-1.5">
                      {Array.from({ length: stage.weeks }, (_, i) => (
                        <span
                          key={i}
                          className={cn('cut-square w-6 h-6', stage.weeks === 4 ? 'bg-primary-fixed-dim' : 'bg-primary')}
                        />
                      ))}
                    </div>
                    <p className="mt-3 font-bold">{stage.weeks} weeks</p>
                  </>
                ) : null}
                <p className="mt-3">
                  <span className={cn('px-1.5 py-0.5 type-small', stage.running ? 'bg-bit-green' : 'bg-surface-container')}>
                    {stage.running ? 'Offered now' : 'Being planned'}
                  </span>
                </p>
              </div>
              <p className="lg:col-span-5 max-w-[60ch] muted">{stage.description}</p>
              <div className="lg:col-span-3">
                <h4 className="font-bold mb-2">Topics</h4>
                <ul className="grid grid-cols-2 gap-x-4 lg:grid-cols-1">
                  {stage.topics.map((topic) => (
                    <li key={topic} className="py-0.5">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Other pathways" lead="Not running yet. These are what we want to offer after the Python core.">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {otherPathways.map((path) => (
            <div key={path.title} className="border-t-2 border-dashed border-ink-black/40 pt-4">
              <h3 className="type-item">{path.title}</h3>
              <p className="type-small mt-1 font-bold">Being planned. {path.level}.</p>
              <p className="mt-3 muted">{path.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-tint py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="type-section">How you get placed</h2>
            <p className="mt-5 max-w-[46ch] muted">
              Classes are free for all youths aged 13–22 who are passionate about learning to code, and eager to use their coding
              skills to make a difference.
            </p>
            <ButtonLink to="/apply" className="mt-8">
              {open && nextTerm ? `Apply for ${nextTerm.name}` : 'Join the mailing list'}
            </ButtonLink>
          </div>
          <ol className="lg:col-span-7">
            {placementSteps.map((step, i) => (
              <li key={step.title} className="flex gap-6 border-t border-ink-black/20 py-6 first:border-t-2 first:border-ink-black">
                <span aria-hidden="true" className="w-8 shrink-0 font-display font-semibold text-4xl leading-none text-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="type-item">{step.title}</h3>
                  <p className="mt-1 muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
