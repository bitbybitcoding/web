import { Link } from 'react-router-dom';
import { Container, PageHeader } from '../components/ui';
import { TallyForm } from '../components/TallyForm';

export function ContactPage() {
  return (
    <>
      <PageHeader title="Contact us" lead="We typically respond within 24 hours." />

      <Container className="pb-16 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:items-start">
          <div>
            <dl className="border-t border-ink-black/15">
              <div className="py-4 border-b border-ink-black/15">
                <dt className="type-small muted">Email</dt>
                <dd>
                  <a href="mailto:info@bbbcoding.org" className="link inline-block py-1.5 type-lead">
                    info@bbbcoding.org
                  </a>
                </dd>
              </div>
              <div className="py-4 border-b border-ink-black/15">
                <dt className="type-small muted">Instagram</dt>
                <dd>
                  <a
                    href="https://instagram.com/bbbcoding"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-block py-1.5 type-lead"
                  >
                    @bbbcoding
                  </a>
                </dd>
              </div>
            </dl>

            <h2 className="type-item mt-12">What to write</h2>
            <h3 className="font-bold mt-6">Parents and students</h3>
            <p className="muted mt-1 max-w-[52ch]">
              Your question, and the student&apos;s age. The{' '}
              <Link to="/faq" className="link">
                FAQ
              </Link>{' '}
              may already answer it.
            </p>
            <h3 className="font-bold mt-6">Volunteers</h3>
            <p className="muted mt-1 max-w-[52ch]">
              How you would like to help and when you are free. To teach, start on the{' '}
              <Link to="/tutor" className="link">
                tutor page
              </Link>
              .
            </p>
            <h3 className="font-bold mt-6">Partners</h3>
            <p className="muted mt-1 max-w-[52ch]">
              Your organisation and what you have in mind. For a bootcamp, include roughly how many people would attend
              and their background.
            </p>
          </div>

          <div className="min-w-0 bg-white cut-b px-4 py-6 sm:p-8 lg:p-10">
            <h2 className="type-item mb-4">Send a message</h2>
            <TallyForm formId="Y5Z2r5" title="Bit by Bit Coding contact form" height={842} />
          </div>
        </div>
      </Container>
    </>
  );
}
