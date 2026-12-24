import { Link } from 'react-router-dom';
import { ButtonLink, Container } from '../components/ui';

// A block of squares with one that has come loose.
const squares = Array.from({ length: 12 }, (_, i) => i);
const missing = 6;

export function NotFoundPage() {
  return (
    <Container className="w-full py-14 md:py-24">
      <div aria-hidden="true" className="grid grid-cols-[repeat(4,2rem)] gap-1.5 mb-10">
        {squares.map((i) => (
          <span key={i} className={`cut-square w-8 h-8 ${i === missing ? 'bg-transparent' : 'bg-primary'}`} />
        ))}
      </div>
      <h1 className="type-page">Page not found</h1>
      <p className="type-lead muted mt-5 max-w-[48ch]">
        There is nothing at this address. It may be mistyped, or the page may have moved.
      </p>
      <div className="mt-8">
        <ButtonLink to="/">Go to the home page</ButtonLink>
      </div>
      <p className="type-body mt-8">
        Or go to{' '}
        <Link to="/apply" className="link inline-block py-2">
          Apply
        </Link>
        ,{' '}
        <Link to="/faq" className="link inline-block py-2">
          FAQ
        </Link>{' '}
        or{' '}
        <Link to="/contact" className="link inline-block py-2">
          Contact
        </Link>
        .
      </p>
    </Container>
  );
}
