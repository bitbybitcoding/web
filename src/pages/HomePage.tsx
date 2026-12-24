import { Link } from 'react-router-dom';
import { impactStats, impactCohort, impactSampleSize } from '../data/impactStats';
import { ButtonLink, Container } from '../components/ui';
import { ClassField } from '../components/ClassField';
import { CountUp } from '../components/CountUp';
import { TallyForm } from '../components/TallyForm';
import { currentTerm, nextTerm, newsletterFormId, isRegistrationOpen } from '../data/currentTerm';
import { partnerLogoWall } from '../data/partners';
import {
  ArrowRight,
  Quote,
  Sparkles,
  BookOpen,
  Cpu,
  Hash,
  Mail,
} from 'lucide-react';


const testimonials = [
  {
    quote: 'I feel more confident and less intimidated by coding.',
    author: 'Student, March 2026 Cohort',
  },
  {
    quote: 'I went from no knowledge to actually being able to code something simple.',
    author: 'Student, April 2026 Cohort',
  },
  {
    quote: 'The tutors were very friendly and helpful! They were very welcoming and clear in explaining.',
    author: 'Student, March 2026 Cohort',
  },
  {
    quote: 'It really helped build my foundation in Python and the basic concepts. The practice questions provided the means for me to apply these concepts into actual questions.',
    author: 'Student, April 2026 Cohort',
  },
  {
    quote: 'It is a great way to start learning code with zero background. The tutors are really dedicated and patient in helping us. They always ensure that everyone in the class understands what they are explaining.',
    author: 'Student, April 2026 Cohort',
  },
  {
    quote: 'Compared to self-learning, learning under the guidance of an experienced mentor with a structured roadmap helps me to stay on the right track.',
    author: 'Student, April 2026 Cohort',
  },
];

const pathways = [
  {
    title: 'Python Core',
    description: 'From first line of code to building real apps. A structured, multi-phase pathway.',
    icon: BookOpen,
    status: isRegistrationOpen && nextTerm ? `${nextTerm.name} sign-ups open` : `${currentTerm.name} in progress`,
    statusColor: 'bg-bit-green text-ink-black',
    color: 'bg-primary',
  },
  {
    title: 'AI & Machine Learning',
    description: 'Explore machine learning concepts, train models, and build intelligent applications.',
    icon: Cpu,
    status: 'Coming Soon',
    statusColor: 'bg-surface-container-high text-on-surface-variant',
    color: 'bg-secondary',
  },
  {
    title: 'C++ & Algorithms',
    description: 'Master data structures, algorithms, and computational thinking.',
    icon: Hash,
    status: 'Coming Soon',
    statusColor: 'bg-surface-container-high text-on-surface-variant',
    color: 'bg-tertiary',
  },
];

const assetBase = '/assets';

const applyTerm = nextTerm?.name ?? 'the next term';

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero: every square is one student in one class */}
      <section className="bg-primary text-white on-dark overflow-hidden">
        <Container className="pt-14 pb-10 md:pt-20 md:pb-14">
          <div className="grid lg:grid-cols-12 gap-x-10 gap-y-10 lg:items-end">
            <div className="lg:col-span-6">
              <h1 className="type-hero">
                Opening the doors of coding education for every youth <span className="block">#BitbyBit</span>
              </h1>
              <p className="type-lead mt-6 max-w-[46ch]">
                Free Python classes every Saturday for anyone aged 13 to 22 in Singapore, taught by volunteers. No fees, no
                income test, no experience needed.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/apply" variant="lime">Apply for {applyTerm}</ButtonLink>
                <ButtonLink to="/tutor" variant="outline">Become a tutor</ButtonLink>
              </div>
            </div>
            <ClassField className="lg:col-span-6" />
          </div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="bg-surface-container border-y-2 border-ink-black py-12 md:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">
              {impactCohort} Cohort Impact
            </h2>
            <p className="text-on-surface-variant text-[13px] md:text-[14px] mt-2">n={impactSampleSize} students surveyed</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {impactStats.map((stat, i) => (
              <div
                key={i}
                className={`bg-surface p-4 md:p-6 wiggly-border hard-shadow text-center hover-wiggle transform ${
                  i % 2 === 0 ? '-rotate-1' : 'rotate-1'
                }`}
              >
                <stat.icon className="w-7 h-7 md:w-8 md:h-8 text-primary mx-auto mb-2 md:mb-3" />
                <CountUp value={stat.value} suffix={stat.suffix} className="block font-display text-[28px] sm:text-[32px] md:text-[36px] font-bold text-ink-black mb-1" />
                <div className="text-on-surface-variant text-[12px] md:text-[13px] font-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-14 md:py-20 relative">
        <div className="max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="flex flex-col gap-4 md:gap-6">
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">
              Our Mission
            </h2>
            <div className="w-16 h-2 bg-bit-green rounded-full organic-blob-1" />
            <p className="text-on-surface-variant text-[16px] md:text-[18px] leading-relaxed">
              We founded this space because the traditional tech landscape often felt cold, rigid, and exclusive.
              We wanted to create a learning environment that felt more like a community art studio than a sterile lecture hall.
            </p>
            <p className="text-on-surface-variant text-[16px] md:text-[18px] leading-relaxed">
              Every complex algorithm, every grand architecture, starts as a simple thought. By breaking things down
              into &apos;bits&apos; — manageable, relatable, and tangible concepts — we empower learners to build their own solutions.
            </p>
            <p className="font-display text-[18px] md:text-headline-md text-primary italic border-l-4 border-bit-green pl-4 mt-2 md:mt-4">
              &ldquo;We teach you the grammar, so you can write the poetry.&rdquo;
            </p>
          </div>
          <div className="relative">
            <div className="bg-surface p-3 md:p-4 wiggly-border hard-shadow transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                alt="Students learning to code"
                className="w-full h-auto object-cover wiggly-border-thin"
                src={`${assetBase}/wework_class_brianteaching_term1.webp`}
              />
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 md:w-20 md:h-20 bg-bit-green organic-blob-2 -z-10" />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-14 md:py-20 bg-surface-container-low border-y-2 border-ink-black/10">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black relative inline-block">
              What Students Say
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-bit-green wiggly-border-thin" />
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`bg-surface p-6 md:p-8 wiggly-border hard-shadow hover-wiggle transform ${
                  i % 2 === 0 ? 'rotate-1' : '-rotate-1'
                }`}
              >
                <Quote className="w-7 h-7 md:w-8 md:h-8 text-primary/30 mb-4" />
                <p className="text-on-surface text-[14px] md:text-[16px] leading-relaxed italic mb-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-on-surface-variant text-[12px] md:text-[13px] font-label font-bold">— {t.author}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10 md:mt-12">
            <Link
              to="/impact#stories"
              className="inline-flex items-center gap-2 bg-primary text-on-primary font-label font-bold text-[13px] md:text-[14px] px-6 py-3 wiggly-border hard-shadow hover-wiggle"
            >
              Read stories from our students &amp; partners
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pathways Preview */}
      <section className="py-14 md:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">
              Learning Pathways
            </h2>
            <p className="text-on-surface-variant text-[14px] md:text-[16px] mt-3 max-w-2xl mx-auto">
              Structured pathways from Python basics to advanced AI/ML. A clear roadmap for every young coder.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {pathways.map((p, i) => (
              <div
                key={i}
                className={`bg-surface p-6 md:p-8 wiggly-border hard-shadow hover-wiggle transform ${
                  i === 0 ? '-rotate-1' : i === 2 ? 'rotate-1' : ''
                }`}
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 ${p.color} wiggly-border-thin flex items-center justify-center mb-4`}>
                  <p.icon className="w-5 h-5 md:w-6 md:h-6 text-on-primary" />
                </div>
                <h3 className="font-display text-headline-md text-ink-black mb-2">{p.title}</h3>
                <span className={`inline-block text-[11px] md:text-[12px] font-label font-bold px-3 py-1 wiggly-border-thin mb-4 ${p.statusColor}`}>
                  {p.status}
                </span>
                <p className="text-on-surface-variant text-[13px] md:text-[14px] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 md:mt-10">
            <Link
              to="/pathways"
              className="inline-flex items-center gap-2 text-primary font-label font-bold hover:underline text-[13px] md:text-[14px]"
            >
              View all pathways <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Partners Wall */}
      <section className="py-12 md:py-16 bg-surface-container-low border-y-2 border-ink-black/10">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">Our Partners</h2>
            <p className="text-on-surface-variant text-[13px] md:text-[14px] mt-2">
              Organizations that share our mission of accessible coding education.
            </p>
          </div>
          <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
            {partnerLogoWall.map((partner) => (
              <li key={partner.name}>
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={partner.name}
                  className="flex items-center justify-center w-[92px] h-[72px] md:w-32 md:h-24 p-2.5 md:p-3 bg-surface-container-lowest wiggly-border-thin hard-shadow-sm hover-wiggle"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain"
                  />
                </a>
              </li>
            ))}
          </ul>
          <div className="text-center mt-6 md:mt-8">
            <Link
              to="/partners"
              className="inline-flex items-center gap-2 text-primary font-label font-bold hover:underline text-[13px] md:text-[14px]"
            >
              View all partners <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="pt-14 md:pt-20 px-4 sm:px-6 scroll-mt-24">
        <div className="max-w-3xl mx-auto bg-surface p-6 md:p-10 wiggly-border hard-shadow-lg">
          <div className="text-center mb-6 md:mb-8">
            <Mail className="w-8 h-8 md:w-10 md:h-10 text-primary mx-auto mb-3" aria-hidden="true" />
            <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">Stay Updated</h2>
            <p className="text-on-surface-variant text-[14px] md:text-[16px] mt-3 max-w-lg mx-auto leading-relaxed">
              Join our mailing list to get notified when new cohorts open and receive updates about our mission.
            </p>
          </div>
          <div className="bg-surface-container-low wiggly-border-thin p-4 md:p-6">
            <TallyForm formId={newsletterFormId} title="Bit by Bit — Newsletter" height={638} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 md:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="bg-primary-fixed-dim rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 lg:p-20 text-center relative overflow-hidden wiggly-border-thin shadow-hard-lg">
            <div className="absolute -top-8 -left-8 md:-top-12 md:-left-12 w-24 h-24 md:w-32 md:h-32 bg-bit-green organic-blob-1 opacity-50" />
            <div className="absolute -bottom-10 -right-10 md:-bottom-16 md:-right-16 w-36 h-36 md:w-48 md:h-48 bg-primary-container organic-blob-2 opacity-30" />
            <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6 max-w-2xl mx-auto">
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-primary animate-float" />
              <h2 className="font-display text-[28px] sm:text-[36px] md:text-[44px] lg:text-[48px] text-ink-black">
                Ready to build your first bit?
              </h2>
              <p className="text-on-surface-variant text-[16px] md:text-[18px] leading-relaxed">
                Join our welcoming community of curious minds and start your journey today.
                No prior experience required — just a willingness to learn.
              </p>
              <Link
                to="/apply"
                className="bg-ink-black text-surface-bright font-label font-bold text-[13px] md:text-[14px] px-6 md:px-8 py-3 md:py-4 wiggly-border hard-shadow-primary hover-wiggle flex items-center gap-2"
              >
                Join the Community
                <ArrowRight className="w-4 h-4 text-bit-green" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
