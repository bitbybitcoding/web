import { Link } from 'react-router-dom';
import { leadership, tutors, type TeamMember } from '../data/team';
import { cn } from '../lib/utils';

const tilts = ['md:-rotate-1', 'md:rotate-1', 'md:rotate-0', 'md:rotate-[1.5deg]', 'md:-rotate-[1.5deg]'];

function MemberCard({ member, index, featured = false }: { member: TeamMember; index: number; featured?: boolean }) {
  return (
    <article
      className={cn(
        'relative bg-surface-container-lowest p-3 md:p-4 pb-4 md:pb-5 wiggly-border hard-shadow hover-wiggle flex flex-col h-full',
        tilts[index % tilts.length],
      )}
    >
      {/* Tape */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute -top-3 left-1/2 -translate-x-1/2 w-16 md:w-20 h-5 md:h-6 bg-bit-green/80 border border-ink-black z-10',
          index % 2 === 0 ? '-rotate-3' : 'rotate-3',
        )}
      />

      <div className="aspect-[4/5] overflow-hidden border-2 border-ink-black bg-primary-fixed">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className={cn('w-full h-full object-cover', member.focus)}
        />
      </div>

      <div className="flex flex-col items-center text-center pt-3 md:pt-4 gap-1 grow">
        <h3
          className={cn(
            'font-display font-bold text-ink-black leading-tight',
            featured ? 'text-[20px] md:text-[22px]' : 'text-[16px] md:text-[18px]',
          )}
        >
          {member.name}
        </h3>
        <p className={cn('text-primary font-label font-bold', featured ? 'text-[13px] md:text-[14px]' : 'text-[12px] md:text-[13px]')}>
          {member.role}
        </p>
        <p className="text-on-surface-variant font-label text-[11px] md:text-[12px]">{member.background}</p>
        {member.quote && (
          <blockquote
            className={cn(
              'w-full grow flex items-center justify-center mt-2 py-3 border-t-2 border-dashed border-ink-black/10 text-on-surface-variant italic leading-snug [overflow-wrap:anywhere]',
              featured ? 'text-[13px] md:text-[14px]' : 'text-[12px] md:text-[13px]',
            )}
          >
            <p>&ldquo;{member.quote}&rdquo;</p>
          </blockquote>
        )}
        <div className="flex flex-wrap gap-1 mt-auto pt-2 justify-center">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="bg-surface-container-high text-on-surface-variant text-[10px] md:text-[11px] font-label font-bold px-2 py-0.5 wiggly-border-thin"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center text-center gap-2 mb-10 md:mb-12">
      <h2 className="font-display text-[24px] md:text-[32px] text-ink-black">{title}</h2>
      <p className="text-on-surface-variant font-label text-[14px] md:text-[15px] max-w-xl">{subtitle}</p>
    </div>
  );
}

export function TeamPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-4 md:gap-6 py-12 md:py-16 px-4 sm:px-6 max-w-container mx-auto">
        <h1 className="font-display text-[28px] sm:text-[36px] md:text-[48px] text-ink-black leading-tight">
          Meet Our <span className="drawn-underline text-primary">Team</span>
        </h1>
        <p className="text-on-surface-variant text-[16px] md:text-[18px] max-w-2xl leading-relaxed px-2 sm:px-0">
          A passionate group of student volunteers, computing graduates, and educators
          who believe in making coding education accessible to all.
        </p>
      </section>

      {/* Leadership */}
      <section className="py-8 md:py-10 px-4 sm:px-6">
        <div className="max-w-container mx-auto">
          <SectionHeading title="Leadership" subtitle="The people steering our curriculum, classes and community." />
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12">
            {leadership.map((member, i) => (
              <div key={member.name} className="w-full max-w-[340px] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)]">
                <MemberCard member={member} index={i} featured />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutors */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-container mx-auto">
          <SectionHeading title="Tutors" subtitle="Our volunteer tutors teach weekly classes and mentor students one-on-one." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 md:gap-y-10">
            {tutors.map((member, i) => (
              <MemberCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Join the Team CTA */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-container mx-auto">
          <div className="bg-surface-container-low rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 lg:p-16 text-center relative overflow-hidden wiggly-border-thin shadow-hard">
            <div className="absolute -top-8 -right-8 w-24 h-24 md:w-32 md:h-32 bg-bit-green organic-blob-1 opacity-40" />
            <h2 className="font-display text-[24px] md:text-[32px] text-ink-black mb-4 relative z-10">
              Want to Join Our Team?
            </h2>
            <p className="text-on-surface-variant text-[14px] md:text-[16px] max-w-xl mx-auto mb-8 relative z-10 px-2 sm:px-0">
              We&apos;re always looking for passionate volunteers who want to make a difference in youth coding education.
            </p>
            <Link
              to="/tutor"
              className="relative z-10 inline-flex items-center gap-2 bg-primary text-on-primary font-label font-bold text-[13px] md:text-[14px] px-6 md:px-8 py-3 md:py-4 wiggly-border hard-shadow hover-wiggle"
            >
              Become a Tutor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
