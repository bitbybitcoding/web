import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download } from 'lucide-react';
import { ButtonLink, Container, PageHeader, Section } from '../components/ui';
import { cn } from '../lib/utils';

const keyFacts = [
  { label: 'Founded', value: 'January 2026' },
  { label: 'Location', value: 'Singapore' },
  { label: 'Cost to students', value: 'Free, forever' },
  { label: 'Age range', value: '13–22 years old' },
  { label: 'Volunteer tutors', value: '24' },
  { label: 'Sign-ups in 2026', value: '127' },
  { label: 'People taught in 2026', value: '90+' },
];

const logoPng = '/assets/logo.png';

// Published brand values. Full class names, so Tailwind can see them.
const brandColours = [
  { name: 'Bit Lavender', hex: '#8C52FF', fill: 'bg-[#8C52FF]', size: 'h-28 md:h-80 md:col-span-2' },
  { name: 'Bit Red', hex: '#FF526E', fill: 'bg-[#FF526E]', size: 'h-20 md:h-64' },
  { name: 'Bit Green', hex: '#C5FF52', fill: 'bg-[#C5FF52]', size: 'h-20 md:h-72' },
  { name: 'Bit Turquoise', hex: '#52FFE2', fill: 'bg-[#52FFE2]', size: 'h-20 md:h-56' },
  { name: 'Bit Marble', hex: '#F6F4F0', fill: 'bg-[#F6F4F0]', size: 'h-20 md:h-64' },
];

const otherFonts = [
  { name: 'Georgia', face: 'font-[Georgia]' },
  { name: 'Tahoma', face: 'font-[Tahoma]' },
  { name: 'Times New Roman', face: "font-['Times_New_Roman']" },
  { name: 'Helvetica Now', face: "font-['Helvetica_Now',Helvetica]" },
];

const cuts = ['cut-a', 'cut-b', 'cut-c'];

export function PressPage() {
  const [copied, setCopied] = useState('');

  const copy = (hex: string) => {
    // Without clipboard access the code can still be selected and copied by hand
    navigator.clipboard?.writeText(hex).then(
      () => setCopied(hex),
      () => setCopied(''),
    );
  };

  return (
    <>
      <PageHeader
        title="Press & Media"
        lead="Facts, logo and colours for journalists, bloggers, and anyone writing about Bit by Bit Coding and youth coding education in Singapore."
      />

      <section className="pb-16 md:pb-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="type-section">About Bit by Bit Coding</h2>
            <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed">
              <p>
                <strong>Bit by Bit Coding</strong> is a student-led, volunteer-run non-profit organisation in Singapore that
                provides free, structured coding education to youth aged 13–22.
              </p>
              <p>
                It was founded in January 2026. Students follow a Python pathway from the fundamentals onwards, and AI and machine
                learning, C++ and robotics are planned, all at no cost to students.
              </p>
              <p>
                Our mission is to break down barriers to coding education, making it accessible to every young person in Singapore
                regardless of background or household income.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="sr-only">Key facts</h2>
            <dl className="border-b-2 border-ink-black">
              {keyFacts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={cn(
                    'flex items-baseline justify-between gap-4 py-3',
                    i ? 'border-t border-ink-black/15' : 'border-t-2 border-ink-black',
                  )}
                >
                  <dt className="muted">{fact.label}</dt>
                  <dd className="text-right font-display font-semibold lining-nums text-xl sm:text-2xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <Section tone="ink" title="Colours" lead="Select a colour to copy its hex code.">
        <ul className="grid gap-x-3 gap-y-5 md:grid-cols-6 md:items-end">
          {brandColours.map((colour, i) => (
            <li key={colour.hex} className={colour.size.includes('col-span-2') ? 'md:col-span-2' : undefined}>
              <button
                type="button"
                onClick={() => copy(colour.hex)}
                aria-label={`Copy ${colour.name}, ${colour.hex}`}
                className="group block w-full text-left"
              >
                <span
                  className={cn(
                    'block w-full transition-transform group-hover:-translate-y-1',
                    cuts[i % 3],
                    colour.fill,
                    colour.size,
                  )}
                />
                <span className="mt-3 block font-display font-semibold text-xl leading-tight">{colour.name}</span>
                <span className="mt-1 block tabular-nums muted">{copied === colour.hex ? 'Copied' : colour.hex}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="sr-only" role="status">
          {copied && `${copied} copied`}
        </p>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="type-section">Logo</h2>
            <div className="mt-6 flex aspect-[4/3] items-center justify-center bg-white cut-c">
              <img
                src="/assets/logo.webp"
                alt="Bit by Bit Coding logo"
                width={500}
                height={500}
                loading="lazy"
                className="h-3/4 w-auto"
              />
            </div>
            <p className="mt-4 muted">PNG with a transparent background, 1024 × 1024 px.</p>
            <a href={logoPng} download="bit-by-bit-coding-logo.png" className="btn btn-solid mt-4">
              <Download className="h-5 w-5" aria-hidden="true" />
              Download the logo
            </a>
          </div>
          <div className="lg:col-span-7">
            <h2 className="type-section">Type</h2>
            <div className="mt-6 border-t-2 border-ink-black py-6">
              <p className="font-display font-semibold text-5xl sm:text-6xl leading-tight">Playfair Display</p>
              <p className="mt-2 muted">Titles and quotations.</p>
            </div>
            <div className="border-t border-ink-black/15 py-6">
              <p className="text-3xl sm:text-4xl font-bold leading-tight">Atkinson Hyperlegible</p>
              <p className="mt-2 muted">Reading text, buttons and everything else.</p>
            </div>
            <div className="border-t border-ink-black/15 py-6">
              <p className="muted">Also used in our material:</p>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-2xl">
                {otherFonts.map((font) => (
                  <li key={font.name} className={font.face}>
                    {font.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section
        tone="tint"
        title="Press contact"
        lead="For media inquiries, interview requests, or to be added to our press mailing list, please reach out to us."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="mailto:info@bbbcoding.org">Email info@bbbcoding.org</ButtonLink>
          <ButtonLink href="https://instagram.com/bbbcoding" variant="outline">
            @bbbcoding on Instagram
          </ButtonLink>
        </div>
        <p className="mt-8">
          <Link to="/" className="link inline-flex min-h-11 items-center">
            Back to Home
          </Link>
        </p>
      </Section>
    </>
  );
}
