import { Newspaper, Download, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { leadership, tutors } from '../data/team';

const keyFacts = [
  { label: 'Founded', value: 'January 2026' },
  { label: 'Location', value: 'Singapore' },
  { label: 'Volunteer Tutors', value: String(leadership.length + tutors.length) },
  { label: 'Cost to Students', value: 'Free, forever' },
  { label: 'Age Range', value: '13–22 years old' },
];

const logoPng = '/assets/logo.png';

const brandColours = [
  { name: 'Bit Lavender', hex: '#8C52FF' },
  { name: 'Bit Red', hex: '#FF526E' },
  { name: 'Bit Green', hex: '#C5FF52' },
  { name: 'Bit Turquoise', hex: '#52FFE2' },
  { name: 'Bit Marble', hex: '#F6F4F0' },
];

const fonts = [
  'Playfair Display',
  'Georgia',
  'Tahoma',
  'Times New Roman',
  'Helvetica Now',
  'Atkinson Hyperlegible',
];

export function PressPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-4 md:gap-6 py-12 md:py-16 px-4 sm:px-6 max-w-container mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 wiggly-border-thin font-label font-bold text-[12px] text-primary uppercase tracking-wider">
          <Newspaper className="w-4 h-4" />
          Media Resources
        </div>
        <h1 className="font-display text-[28px] sm:text-[36px] md:text-[48px] text-ink-black leading-tight">
          Press & <span className="drawn-underline text-primary">Media</span>
        </h1>
        <p className="text-on-surface-variant text-[16px] md:text-[18px] max-w-2xl leading-relaxed px-2 sm:px-0">
          Resources for journalists, bloggers, and media professionals covering
          Bit by Bit Coding and youth coding education in Singapore.
        </p>
      </section>

      {/* Brand Description */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-surface-container border-y-2 border-ink-black/10">
        <div className="max-w-container mx-auto">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-[24px] md:text-[28px] text-ink-black mb-6 text-center">
              About Bit by Bit Coding
            </h2>
            <div className="bg-surface p-6 md:p-10 wiggly-border hard-shadow">
              <p className="text-on-surface-variant text-[14px] md:text-[16px] leading-relaxed mb-4">
                <strong className="text-ink-black">Bit by Bit Coding</strong> is a
                student-led, volunteer-run non-profit organization based in Singapore
                that provides free, structured, multi-year coding education to youth
                aged 13–22.
              </p>
              <p className="text-on-surface-variant text-[14px] md:text-[16px] leading-relaxed mb-4">
                Founded in January 2026 by a group of passionate computing students,
                BbB offers comprehensive learning pathways from Python fundamentals
                through to advanced topics like AI/ML, C++, and robotics — all at no
                cost to students.
              </p>
              <p className="text-on-surface-variant text-[14px] md:text-[16px] leading-relaxed">
                Our mission is to break down barriers to coding education, making it
                accessible to every young person in Singapore regardless of background
                or household income.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-container mx-auto">
          <h2 className="font-display text-[24px] md:text-[28px] text-ink-black mb-6 md:mb-8 text-center">
            Key Facts
          </h2>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-3xl mx-auto">
            {keyFacts.map((fact, i) => (
              <div
                key={i}
                className={`w-[calc(50%-6px)] md:w-[calc(33.333%-11px)] bg-surface p-4 md:p-5 wiggly-border hard-shadow text-center hover-wiggle transform ${
                  i % 3 === 0 ? '-rotate-1' : i % 3 === 2 ? 'rotate-1' : ''
                }`}
              >
                <div className="font-display text-[20px] md:text-[24px] font-bold text-primary mb-1">
                  {fact.value}
                </div>
                <div className="font-label font-bold text-[11px] md:text-[12px] text-on-surface-variant uppercase tracking-wider">
                  {fact.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media kit */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-surface-container-low border-y-2 border-ink-black/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-6 md:gap-8">
          <h2 className="font-display text-[24px] md:text-[28px] text-ink-black text-center">
            Media Kit & Assets
          </h2>

          <div className="bg-surface p-6 md:p-8 wiggly-border hard-shadow flex flex-col sm:flex-row items-center gap-6 md:gap-8">
            <div className="w-32 h-32 md:w-36 md:h-36 shrink-0 bg-surface-container-lowest wiggly-border-thin p-2">
              <img src="/assets/logo.webp" alt="Bit by Bit Coding logo" className="w-full h-full object-contain" />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-display text-[18px] md:text-[20px] font-bold text-ink-black mb-1">Logo</h3>
              <p className="text-on-surface-variant text-[13px] md:text-[14px] leading-relaxed mb-4">
                PNG with a transparent background, 1024 × 1024 px.
              </p>
              <a
                href={logoPng}
                download="bit-by-bit-coding-logo.png"
                className="inline-flex items-center gap-2 bg-primary text-on-primary font-label font-bold text-[13px] md:text-[14px] px-5 md:px-6 py-2.5 md:py-3 wiggly-border hard-shadow-sm hover-wiggle"
              >
                <Download className="w-4 h-4" />
                Download PNG
              </a>
            </div>
          </div>

          <div className="bg-surface p-6 md:p-8 wiggly-border hard-shadow">
            <h3 className="font-display text-[18px] md:text-[20px] font-bold text-ink-black mb-4 text-center sm:text-left">
              Brand Colours
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {brandColours.map((colour) => (
                <li key={colour.hex} className="text-center last:col-span-2 md:last:col-span-1">
                  {/* Published brand values, so set from the data rather than from theme tokens */}
                  <div className="h-16 md:h-20 wiggly-border" style={{ backgroundColor: colour.hex }} />
                  <p className="font-label font-bold text-[13px] md:text-[14px] text-ink-black mt-2">{colour.name}</p>
                  <p className="font-label text-[12px] md:text-[13px] text-on-surface-variant select-all">{colour.hex}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface p-6 md:p-8 wiggly-border hard-shadow">
            <h3 className="font-display text-[18px] md:text-[20px] font-bold text-ink-black mb-4 text-center sm:text-left">
              Typography
            </h3>
            <ul className="flex flex-wrap justify-center sm:justify-start gap-2 md:gap-3">
              {fonts.map((font) => (
                <li
                  key={font}
                  className="bg-surface-container-high text-ink-black font-label font-bold text-[13px] md:text-[14px] px-4 py-1.5 wiggly-border-thin"
                >
                  {font}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-container mx-auto">
          <div className="max-w-2xl mx-auto">
            <div className="bg-surface p-6 md:p-10 wiggly-border hard-shadow-lg text-center">
              <h2 className="font-display text-[20px] md:text-[24px] font-bold text-ink-black mb-4">
                Press Contact
              </h2>
              <p className="text-on-surface-variant text-[13px] md:text-[14px] leading-relaxed mb-6 px-2 sm:px-0">
                For media inquiries, interview requests, or to be added to our press
                mailing list, please reach out to us.
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                <a
                  href="mailto:info@bbbcoding.org"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary font-label font-bold text-[13px] md:text-[14px] px-5 md:px-6 py-2.5 md:py-3 wiggly-border hard-shadow hover-wiggle"
                >
                  Email Us
                </a>
                <a
                  href="https://instagram.com/bbbcoding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-ink-black text-ink-black font-label font-bold text-[13px] md:text-[14px] px-5 md:px-6 py-2.5 md:py-3 wiggly-border hover:bg-surface-container-high transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  @bbbcoding
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Home */}
      <section className="pb-12 md:pb-16 px-4 sm:px-6 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary font-label font-bold text-[13px] md:text-[14px] hover:underline"
        >
          ← Back to Home
        </Link>
      </section>
    </div>
  );
}
