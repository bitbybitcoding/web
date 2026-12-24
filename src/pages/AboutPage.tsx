import { Link } from 'react-router-dom';
import { ButtonLink, Container, Photo, Section } from '../components/ui';
import { isRegistrationOpen, nextTerm } from '../data/currentTerm';

const assetBase = '/assets';

const principles = [
  {
    title: 'Foundations first',
    body: 'We would rather you understand a thing than memorise it. Early lessons are written line by line with a tutor. By the end of a term you are building your own project and the tutors are there for questions.',
  },
  {
    title: 'Build what matters to you',
    body: 'We start by asking what you would want a computer to do for you. Experiments and mistakes are expected: when code fails, the first thing we practise is reading the error.',
  },
  {
    title: 'Learn with other people',
    body: 'Classes are three hours on a Saturday, in a room with other students and volunteer tutors. Explaining an idea to the person next to you is part of the lesson.',
  },
];

const projects = [
  { name: 'Save the Turtles', body: 'A game with quizzes that teaches children to recycle. Peer choice winner, Term 1.' },
  {
    name: 'Pathfinder',
    body: 'Finds a walking route that balances distance with shade and heat, using Dijkstra’s algorithm. Best project, Term 2.',
  },
  {
    name: 'Math Tutor',
    body: 'Solves simple linear equations step by step for students who find maths hard. A peer choice winner, Term 2.',
  },
];

export function AboutPage() {
  return (
    <>
      <header className="pt-14 pb-16 md:pt-20 md:pb-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h1 className="type-page">Why Bit&nbsp;by&nbsp;Bit&nbsp;exists</h1>
            <p className="type-lead mt-6 max-w-[46ch] muted">
              Advanced coding classes in Singapore cost hundreds of dollars a month. Bit by Bit Coding is free, and taught by
              volunteers.
            </p>
          </div>
          <Photo
            className="lg:col-span-7"
            src={`${assetBase}/suki_teaching_whiteboard.webp`}
            alt="Suki teaching at the whiteboard in front of a full class"
            width={1600}
            height={1200}
            eager
          />
        </Container>
      </header>

      <section className="border-t border-ink-black/15 py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12">
          <h2 className="type-section lg:col-span-5">How it started</h2>
          <div className="lg:col-span-7 max-w-[62ch] space-y-5 text-lg leading-relaxed">
            <p>
              Hongpeng Wei and Brian Lim started Bit by Bit Coding in January 2026. Free introductory workshops already existed.
              The step after them mostly did not, unless a family could pay for it.
            </p>
            <p>
              So we teach the step after as well: a Python pathway that starts from nothing and goes on to real projects. Anyone
              aged 13 to 22 can join. There are no fees, no income test and no experience needed.
            </p>
            <p>
              <Link to="/blog/why-we-founded-bit-by-bit" className="link">
                Read why we founded Bit by Bit
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-primary text-white on-dark py-16 md:py-24">
        <Container className="grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-start-6 lg:col-span-7">
            <blockquote className="type-section max-w-[20ch]">
              &ldquo;We teach you the grammar, so you can write the poetry.&rdquo;
            </blockquote>
            <div aria-hidden="true" className="mt-8 flex gap-1.5">
              <span className="cut-square w-5 h-5 bg-primary-fixed-dim" />
              <span className="cut-square w-5 h-5 bg-tertiary-fixed-dim" />
              <span className="cut-square w-5 h-5 bg-bit-green" />
            </div>
          </div>
        </Container>
      </section>

      <Section title="How we teach">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="lg:col-span-6">
            {principles.map((item) => (
              <div key={item.title} className="border-t border-ink-black/15 py-6 first:border-t-2 first:border-ink-black">
                <h3 className="type-item">{item.title}</h3>
                <p className="mt-2 max-w-[60ch] muted">{item.body}</p>
              </div>
            ))}
          </div>
          <Photo
            className="lg:col-span-6"
            src={`${assetBase}/term2_aug22_group_coding.webp`}
            alt="Students working together on laptops around a long table"
            width={1600}
            height={900}
            cut="b"
            imgClassName="aspect-[4/3]"
          />
        </div>
      </Section>

      <Section
        tone="tint"
        title="What students have built"
        lead="Each term ends with the Grand Challenge: two weeks to build a Python project for a cause and present it to people who work in the field."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Photo
            className="lg:col-span-7"
            src={`${assetBase}/term2_oct24_route_finder_demo.webp`}
            alt="Students demonstrating a project on a screen to a panel of judges at the Term 2 showcase"
            width={1600}
            height={848}
            cut="c"
          />
          <ul className="lg:col-span-5">
            {projects.map((project) => (
              <li key={project.name} className="border-t border-ink-black/20 py-4 first:border-t-0 first:pt-0">
                <h3 className="type-item">{project.name}</h3>
                <p className="mt-1 muted">{project.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Come and learn with us">
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/apply">{isRegistrationOpen && nextTerm ? `Apply for ${nextTerm.name}` : 'Join the mailing list'}</ButtonLink>
          <ButtonLink to="/pathways" variant="outline">
            See the pathways
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
