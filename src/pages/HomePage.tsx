import { Link } from 'react-router-dom';
import { BitCount, ButtonLink, Container, Photo, Section } from '../components/ui';
import { ClassField } from '../components/ClassField';
import { TallyForm } from '../components/TallyForm';
import { isRegistrationOpen, nextTerm, newsletterFormId } from '../data/currentTerm';
import { confidentCount, continueCount } from '../data/impactStats';
import { partnerLogoWall } from '../data/partners';
import { projects } from '../data/projects';
import { featuredTestimonial, testimonials } from '../data/testimonials';
import { cn } from '../lib/utils';

const assetBase = '/assets';

const applyLabel = isRegistrationOpen && nextTerm ? `Apply for ${nextTerm.name}` : 'Join the mailing list';

/** The Python pathway in order. `weeks` draws one square per week. */
const courses = [
  {
    title: 'Python Taster',
    weeks: 4,
    description: 'Learn the fundamentals, build simple projects and decide whether to carry on.',
    columns: 'lg:col-span-4',
    fill: 'bg-primary-fixed-dim',
  },
  {
    title: 'Beginner to Intermediate',
    weeks: 12,
    description: 'Master the core concepts of Python and build your first command-line applications.',
    columns: 'lg:col-span-12',
    fill: 'bg-primary',
  },
  {
    title: 'Intermediate to Advanced',
    weeks: null,
    description: 'Build web back ends with Flask, connect them to HTML and CSS, and work with databases.',
    columns: 'lg:col-span-5',
    fill: '',
  },
];

/**
 * How wide to draw each logo file, in px, so that the marks look about the same size.
 * Allows for the white space inside some files.
 */
const logoWidths: Record<string, number> = {
  'bagus_together.webp': 135,
  'sgpo.webp': 155,
  'scape.webp': 128,
  'educado.webp': 84,
  'vjc.webp': 72,
  'stickem.webp': 92,
  'csm_academy.webp': 119,
  'soristic.webp': 94,
  'wework.webp': 124,
  'dibs.webp': 54,
  'clubrainbow.webp': 98,
  'sgsocialsupport.webp': 95,
  'changemakersguild.webp': 103,
  'ismaili.webp': 103,
  'hwah.webp': 125,
  'bv_zone_d_rn.webp': 104,
  'nvpc.webp': 123,
  'temasek_foundation.webp': 128,
  'tote_board.webp': 145,
  'MCCY_profile.webp': 160,
  'msf.webp': 83,
  'pa_logo.webp': 80,
};

export function HomePage() {
  const [leadProject, ...otherProjects] = projects;

  return (
    <div className="flex flex-col">
      {/* Hero: every square is one student in one class */}
      <section className="bg-primary text-white on-dark overflow-hidden">
        <Container className="pt-14 pb-10 md:pt-20 md:pb-14">
          <div className="grid lg:grid-cols-12 gap-x-10 gap-y-10 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="type-hero">
                Opening the doors of coding education for every youth <span className="block">#BitbyBit</span>
              </h1>
              <p className="type-lead mt-6 max-w-[46ch]">
                Free Python classes every Saturday for anyone aged 13 to 22 in Singapore, taught by volunteers. No fees, no
                income test, no experience needed.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/apply" variant="lime">{applyLabel}</ButtonLink>
                <ButtonLink to="/tutor" variant="outline">Become a tutor</ButtonLink>
              </div>
            </div>
            <ClassField className="lg:col-span-5" />
          </div>
        </Container>
      </section>

      {/* Who we are */}
      <section className="bg-surface py-16 md:py-24">
        <Container>
          <h2 className="type-section max-w-[28ch]">
            We are volunteers who spend our Saturdays teaching young people in Singapore to write Python, for free.
          </h2>
          <Photo
            src={`${assetBase}/term1_mar28_csm_group_thumbs_up.webp`}
            alt="Students and tutors standing together with thumbs up in a classroom at CSM Academy"
            width={1600}
            height={1200}
            caption="Our first bootcamp, CSM Academy, March 2026"
            className="mt-10 md:mt-14"
            imgClassName="aspect-[3/2] sm:aspect-[2/1] lg:aspect-[21/9] object-[50%_78%]"
          />
          <p className="type-quote mt-10 md:mt-14 max-w-[24ch] md:ml-auto text-primary">
            &ldquo;We teach you the grammar, so you can write the poetry.&rdquo;
          </p>
        </Container>
      </section>

      {/* The courses, in order, one square for each week */}
      <Section title="What you’ll learn" tone="white">
        <ol className="grid gap-y-10 lg:grid-cols-[repeat(21,minmax(0,1fr))] lg:gap-x-3">
          {courses.map((course) => (
            <li key={course.title} className={cn('flex flex-col', course.columns)}>
              {course.weeks ? (
                <div
                  role="img"
                  aria-label={`${course.weeks} weeks`}
                  className={cn(
                    'flex flex-wrap gap-1 lg:grid lg:gap-1.5',
                    course.weeks === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-[repeat(12,minmax(0,1fr))]',
                  )}
                >
                  {Array.from({ length: course.weeks }, (_, week) => (
                    <span key={week} className={cn('cut-square w-[18px] h-[18px] lg:w-full lg:h-auto lg:aspect-square', course.fill)} />
                  ))}
                </div>
              ) : (
                // No squares: the length isn't set yet.
                <div aria-hidden="true" className="hidden lg:flex flex-1 max-h-14 items-center">
                  <span className="w-full border-t-2 border-dashed border-ink-black/30" />
                </div>
              )}
              <h3 className="type-item mt-4">{course.title}</h3>
              <p className="type-small font-bold mt-1">{course.weeks ? `${course.weeks} weeks` : 'Coming soon'}</p>
              <p className="type-body muted mt-2 max-w-[44ch]">{course.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col gap-4 border-t border-ink-black/15 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="type-body">AI and machine learning, and C++ and algorithms, are being planned.</p>
          <Link to="/pathways" className="link self-start py-2.5">See the full pathway</Link>
        </div>
      </Section>

      {/* Student projects */}
      <Section
        title="What students have built"
        lead="Each term ends with the Grand Challenge: two weeks to build a Python project for a cause and present it to people who work in the field."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="lg:col-span-8">
            <Photo
              src={`${assetBase}/term2_oct24_route_finder_demo.webp`}
              alt="A team showing the Pathfinder project on a screen to judges and an audience"
              width={1600}
              height={848}
              cut="b"
              imgClassName="aspect-[4/3] sm:aspect-[1600/848] object-[30%_50%]"
            />
            <h3 className="type-section mt-6">{leadProject.name}</h3>
            <p className="type-lead mt-2 max-w-[52ch]">{leadProject.description}</p>
            <p className="type-small muted mt-2">{leadProject.award}</p>
          </article>
          <div className="lg:col-span-4 lg:self-start">
            {otherProjects.map((project) => (
              <article key={project.name} className="border-t border-ink-black/15 py-7 first:pt-6">
                <h3 className="type-item">{project.name}</h3>
                <p className="type-body mt-2">{project.description}</p>
                <p className="type-small muted mt-2">{project.award}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Quotations and two counts from the surveys */}
      <Section title="In their words" tone="tint">
        <figure className="max-w-4xl">
          <blockquote className="type-section !font-medium">&ldquo;{featuredTestimonial.quote}&rdquo;</blockquote>
          <figcaption className="type-small muted mt-4">{featuredTestimonial.term} student</figcaption>
        </figure>
        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.quote} className="flex flex-col border-t border-ink-black/15 pt-5">
              <blockquote className="font-display text-[1.1875rem] leading-normal font-medium">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="type-small muted mt-3">{t.term} student</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <BitCount {...confidentCount} />
          <BitCount {...continueCount} />
        </div>
        <p className="type-small muted mt-6 max-w-[62ch]">
          From 47 survey replies after the bootcamp, Term 1, a partner session and Term 2.
        </p>
        <Link to="/impact#stories" className="link inline-block mt-6 py-2.5">
          Read stories from our students and partners
        </Link>
      </Section>

      {/* Partners. The heading takes two cells so that 22 logos fill every row. */}
      <section className="bg-white py-16 md:py-24">
        <Container>
          <ul className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 items-center gap-x-4 gap-y-2 sm:gap-y-6">
            <li className="col-span-2 self-start">
              <h2 className="type-section">Our partners</h2>
              <Link to="/partners" className="link inline-block mt-3 py-2.5">What each partner does</Link>
            </li>
            {partnerLogoWall.map((partner) => {
              const width = logoWidths[partner.logo.replace(`${assetBase}/`, '')] ?? 100;
              return (
                <li key={partner.name}>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={partner.name}
                    className="flex h-20 sm:h-24 items-center justify-center overflow-hidden"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      width={partner.width}
                      height={partner.height}
                      loading="lazy"
                      // Width varies per logo, worked out above.
                      style={{ width }}
                      className="h-auto max-w-none shrink-0 mix-blend-multiply"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="bg-tint py-16 md:py-24 scroll-mt-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="type-section">Hear about new terms</h2>
            <p className="type-body muted mt-4 max-w-[44ch]">
              Join our mailing list to hear when a new term opens and to get news from Bit by Bit.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 bg-white cut-a px-5 py-7 sm:px-8">
            <TallyForm formId={newsletterFormId} title="Bit by Bit — Newsletter" height={638} />
          </div>
        </Container>
      </section>
    </div>
  );
}
