import { ButtonLink, Container, PageHeader } from '../components/ui';
import { leadership, tutors, type TeamMember } from '../data/team';
import { cn } from '../lib/utils';

const cuts = ['cut-a', 'cut-b', 'cut-c'];

/** The crop is always 4:5: the `focus` classes in team.ts are worked out for that shape. */
function Portrait({ member, index, className }: { member: TeamMember; index: number; className?: string }) {
  return (
    <div className={cn('aspect-[4/5] overflow-hidden bg-tint', cuts[index % cuts.length], className)}>
      <img
        src={member.image}
        alt={member.name}
        width={member.width}
        height={member.height}
        loading="lazy"
        decoding="async"
        className={cn('block w-full h-full object-cover', member.focus)}
      />
    </div>
  );
}

export function TeamPage() {
  return (
    <div>
      <PageHeader
        title="The people who teach"
        lead="Our 24 tutors are volunteers, and none is paid. Meet the people who lead Bit by Bit Coding, and some of those who teach its Saturday classes."
      />

      <section className="pb-16 md:pb-24" aria-labelledby="leadership">
        <Container>
          <h2 id="leadership" className="type-section">
            Leadership
          </h2>
          {/* Rows are shared between neighbours, so names, quotations and skills line up */}
          <div className="mt-8 md:mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((member, i) => (
              <article key={member.name} className="grid row-span-4 grid-rows-subgrid gap-y-4 mb-14 content-start">
                <Portrait member={member} index={i} />
                <div>
                  <h3 className="font-display font-semibold text-2xl leading-tight break-words">{member.name}</h3>
                  <p className="mt-1.5 font-bold leading-snug">{member.role}</p>
                  <p className="type-small muted">{member.background}</p>
                </div>
                {member.quote ? (
                  <blockquote className="font-display font-medium text-xl leading-normal">
                    <p>&ldquo;{member.quote}&rdquo;</p>
                  </blockquote>
                ) : (
                  <div />
                )}
                <p className="type-small muted">{member.skills.join(', ')}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="tutors">
        <Container>
          <h2 id="tutors" className="type-section">
            Tutors
          </h2>
          <p className="type-body mt-4 max-w-[62ch] muted">
            They teach the weekly classes and mentor students one-on-one.
          </p>
          <div className="mt-10 md:mt-14 grid gap-x-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {tutors.map((member, i) => (
              <article
                key={member.name}
                className="grid grid-cols-[7rem_1fr] sm:grid-cols-1 content-start gap-x-4 gap-y-3 mb-12 sm:row-span-4 sm:grid-rows-subgrid"
              >
                <Portrait member={member} index={i + 1} className="self-start" />
                <div className="min-w-0">
                  <h3 className="type-item break-words">{member.name}</h3>
                  <p className="type-small mt-1 font-bold">{member.role}</p>
                  <p className="type-small muted">{member.background}</p>
                </div>
                {member.quote ? (
                  <blockquote className="col-span-2 sm:col-span-1 leading-relaxed">
                    <p>&ldquo;{member.quote}&rdquo;</p>
                  </blockquote>
                ) : (
                  <div />
                )}
                <p className="col-span-2 sm:col-span-1 type-small muted">{member.skills.join(', ')}</p>
              </article>
            ))}

            {/* Fills the two places left in the last row on wide screens */}
            <div className="cut-b bg-tint p-7 md:p-10 sm:col-span-2 md:col-span-3 lg:col-span-2 sm:row-span-4 md:mb-12 flex flex-col items-start justify-center">
              <h2 className="type-section">Teach with us</h2>
              <p className="mt-4 mb-7 max-w-[40ch] muted">
                Classes are three hours on Saturdays. You don&rsquo;t need to have taught before.
              </p>
              <ButtonLink to="/tutor">Become a tutor</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
