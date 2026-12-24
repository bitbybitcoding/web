import { Container, PageHeader } from '../components/ui';
import { TallyForm } from '../components/TallyForm';
import { currentTerm, nextTerm, newsletterFormId } from '../data/currentTerm';

/** Title and opening sentence for when nobody can sign up. */
function closedNotice(): { title: string; status: string } {
  // Once sign-ups for the next term have ended, that is the news; until then, talk about the running term.
  const nextHasEnded = nextTerm?.registration === 'full' || nextTerm?.registration === 'closed';
  const term = nextTerm && nextHasEnded ? nextTerm : currentTerm;
  if (term.registration === 'full') {
    return {
      title: `${term.name} is full`,
      status: term === currentTerm ? `${term.name} is full and already underway.` : `${term.name} is full.`,
    };
  }
  return { title: `${term.name} registration closed`, status: `Registration for ${term.name} has closed.` };
}

export function ApplicationPage() {
  const openTerm = nextTerm?.registration === 'open' ? nextTerm : null;
  const upcomingTerm = nextTerm?.registration === 'upcoming' ? nextTerm : null;
  const notice = closedNotice();

  const expect = [
    `Free: ${(nextTerm ?? currentTerm).course}`,
    'Saturdays, three hours',
    'Ages 13 to 22',
    ...(nextTerm ? [`${upcomingTerm ? 'Expected to start' : 'Starts'} in ${nextTerm.startMonth}`] : []),
    'Bring a laptop, or a tablet with a keyboard',
    'No experience needed',
  ];

  return (
    <>
      <PageHeader
        title={openTerm ? `Apply for ${openTerm.name}` : notice.title}
        lead={
          openTerm ? (
            'Places are limited so that tutors can help every student.'
          ) : (
            <>
              {notice.status} To keep our teaching quality high and make sure tutors can help every student, class sizes
              are limited.
              {upcomingTerm && ` ${upcomingTerm.name} is expected in ${upcomingTerm.startMonth}.`}
            </>
          )
        }
      />

      <Container className="pb-16 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16 lg:items-start">
          <aside className="lg:order-2 lg:sticky lg:top-28">
            <h2 className="type-item">What to expect</h2>
            <ul className="mt-4 border-t border-ink-black/15">
              {expect.map((item) => (
                <li key={item} className="flex gap-3 py-3 border-b border-ink-black/15">
                  <span aria-hidden="true" className="cut-square w-2.5 h-2.5 mt-2 bg-primary" />
                  {item}
                </li>
              ))}
            </ul>

            {openTerm ? (
              <>
                <p className="type-small muted mt-5">
                  Under 18? A parent or guardian fills in the form for you, or supervises while you do.
                </p>
                {openTerm.interestFormId && (
                  <p className="mt-5">
                    Not ready to apply?{' '}
                    <a
                      href={`https://tally.so/r/${openTerm.interestFormId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link inline-block py-2"
                    >
                      Register your interest
                    </a>
                  </p>
                )}
              </>
            ) : (
              <p className="type-small muted mt-5">
                {currentTerm.name} started on {currentTerm.startDate}.
                {nextTerm
                  ? ` Our next intake, ${nextTerm.name}, ${upcomingTerm ? 'is expected in' : 'starts in'} ${nextTerm.startMonth}.`
                  : ' Dates for the next intake will be announced soon.'}
              </p>
            )}
          </aside>

          <div className="min-w-0 bg-white cut-a px-4 py-6 sm:p-8 lg:p-10">
            {openTerm ? (
              <TallyForm
                formId={openTerm.registrationFormId}
                title={`Bit by Bit Coding ${openTerm.name} registration form`}
                height={1950}
              />
            ) : (
              <>
                <h2 className="type-item">Be the first to know</h2>
                <p className="muted mt-2 mb-5">
                  Join our mailing list and we&apos;ll let you know as soon as sign-ups for the next term open.
                </p>
                <TallyForm formId={newsletterFormId} title="Bit by Bit Coding newsletter form" height={638} />
              </>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
