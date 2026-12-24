import { useId, useState } from 'react';
import { HelpCircle, ChevronDown, Users, BookOpen, Shield, Heart, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const sections = [
  {
    id: 'about',
    icon: Heart,
    color: 'bg-primary',
    label: 'About Bit by Bit',
    questions: [
      {
        q: 'What is Bit by Bit Coding?',
        a: "Bit by Bit Coding is a free, multi-year coding education programme for Singaporean youth aged 13\u201322. We provide rigorous, structured coding pathways that go beyond what's typically offered \u2014 from Python fundamentals into real industry tools like Flask and SQL, and eventually into C, Java, and robotics. We're a recognised ground-up under the BAGUS Together initiative, supported by NVPC, Temasek Foundation, and Tote Board. We partner with SGPO and *SCAPE to deliver our lessons at scale and at the lowest cost.",
      },
      {
        q: 'Why is it free?',
        a: 'Because we believe learning to code is a right, not a privilege. Advanced coding education in Singapore is largely locked behind enrichment fees. We exist to change that \u2014 for every young person who wants to learn, regardless of household income or background. You will not be asked to pay a fee. Ever.',
      },
      {
        q: 'Who runs Bit by Bit Coding?',
        a: "We're a student-led team of volunteers \u2014 ex- and current computing students, teachers and industry professionals who remember what it felt like to want to learn but not have access. We're guided by experienced computing educators and a coding education professor at Cornell University.",
      },
    ],
  },
  {
    id: 'bootcamp',
    icon: BookOpen,
    color: 'bg-tertiary',
    label: "March Bootcamp '26",
    questions: [
      {
        q: 'What is the Bootcamp?',
        a: "The Bootcamp is Bit by Bit's in-person, hands-on lesson lasting from three to six hours. It lets prospective students learn more about Bit by Bit and our mission, experience our teaching style and pedagogy, and learn introductory Python \u2014 tackling micro-challenges that will ready them for our formal modules in the Python core.",
      },
      {
        q: "When is Bootcamp '26?",
        a: "This year's Bootcamp was held on 28 March 2026, from 10 am to 1 pm, at CSM Academy International \u2014 just a 5-minute walk from Aljunied MRT. Future bootcamps will be announced nearing the date.",
      },
      {
        q: "I'm interested in hosting a bootcamp. How?",
        a: 'Partners who would like to bring a BbB Bootcamp to their organisations should reach out to us directly via email, Instagram, or the contact page. Please let us know the estimated size of attendance and the general background of the attendees when reaching out.',
      },
    ],
  },
  {
    id: 'eligibility',
    icon: Users,
    color: 'bg-secondary',
    label: 'Eligibility & Registration',
    questions: [
      {
        q: 'Who can join?',
        a: 'Any youth aged 13\u201322 residing in Singapore who is passionate about coding, self-directed, and wants to go further than what school covers. No prior experience is required for our introductory Python term \u2014 just curiosity and commitment. As we are a non-profit organisation at heart, we also look for students who are passionate about making a tangible impact on their communities with their coding skills.',
      },
      {
        q: 'Is it really completely free?',
        a: 'Yes. There are no registration fees, no materials fees, and no hidden costs. Ever.',
      },
      {
        q: 'My child is in primary school. Can they join?',
        a: "Not yet \u2014 our current programmes are open to youths aged 13\u201322, from secondary school through JC, polytechnic, ITE and university. We're working on expanding to younger students in a future term. If you would like to see our programme in your primary school, please reach out to us.",
      },
      {
        q: 'How do I sign up?',
        a: "Through our registration form, linked on this website. A parent or guardian must complete the form on behalf of, or supervise their child's completion for, students under 18.",
      },
    ],
  },
  {
    id: 'programme',
    icon: BookOpen,
    color: 'bg-primary-container',
    label: 'The Programme',
    questions: [
      {
        q: 'What will students learn?',
        a: 'We are currently only running our Python core, though we look to expand our course selection some time in 2027. Our core covers Python \u2014 from fundamentals to building real programmes. Students who complete the taster module progress to subsequent modules covering Python fundamentals, Flask (web development), SQL (databases), and beyond into AI/ML, C, Java, and robotics.',
      },
      {
        q: 'How long is each term?',
        a: 'Each term is around 10-12 weeks, with sessions held on Saturdays. For specific information on the dates of the lessons, please reach out to us. We will release the details to students who have signed up.',
      },
      {
        q: 'What device does my child need to bring?',
        a: 'Any personal computing device with a keyboard \u2014 a laptop, Chromebook, or iPad with an external keyboard. The venue provides free WiFi.',
      },
      {
        q: 'What if my child misses a session?',
        a: 'Please notify us in advance where possible. We understand life happens \u2014 but consistent attendance matters because each session builds on the last. Students who miss sessions should complete the lesson materials on their own at home before the next session. Students who miss sessions repeatedly may have their place offered to another student on the waitlist.',
      },
      {
        q: 'Will there be homework?',
        a: 'There will be short practice exercises between sessions, designed to take 20\u201330 minutes. These are an important part of how coding is learned \u2014 by doing, not just watching. Homework is optional, but we strongly encourage students to complete them to get the most out of the programme.',
      },
    ],
  },
  {
    id: 'safety',
    icon: Shield,
    color: 'bg-tertiary',
    label: 'Safety & Conduct',
    questions: [
      {
        q: 'Is my child safe?',
        a: "Yes. All BbB tutors and volunteers are required to read and comply with our Child Protection Policy and Code of Conduct before their first session. We take the safety and dignity of every student seriously.",
      },
      {
        q: 'What is your photography policy?',
        a: "We may take photographs during sessions for BbB's social media and marketing materials. Photo consent is collected as part of registration. We do not publish clearly identifiable close-up photographs of individual students without explicit parental consent. The venue partner that we work with may also photograph the sessions for their own marketing purposes. In such cases, please reach out to the venue partners directly to request modification or deletion of photographs.",
      },
    ],
  },
  {
    id: 'involved',
    icon: HeartHandshake,
    color: 'bg-primary',
    label: 'Get Involved',
    questions: [
      {
        q: 'I want to volunteer as a tutor. How?',
        a: "We'd love to hear from you. Reach out to us at info@bbbcoding.org, use the Tutor volunteer page on this website, or DM us on Instagram @bbbcoding.",
      },
      {
        q: 'I know someone who would like to work with you. How?',
        a: "We'd love to hear from you too. Do get them to reach out to us at info@bbbcoding.org, use the Tutor volunteer page on this website, or DM us on Instagram @bbbcoding.",
      },
      {
        q: 'My organisation is interested in partnering with Bit by Bit. Who do I contact?',
        a: "Email us at info@bbbcoding.org or use the Contact page on this website. We're always open to conversations with schools, community organisations, and anyone who shares our mission.",
      },
      {
        q: "I have a question that isn't answered here.",
        a: "Drop us a message on Instagram @bbbcoding, contact us through this website, or email info@bbbcoding.org. We'll get back to you.",
      },
    ],
  },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const answerId = useId();
  return (
    <div className="border-b-2 border-dashed border-ink-black/10 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={answerId}
        className="w-full flex items-center justify-between gap-3 md:gap-4 py-4 text-left group"
      >
        <span className="text-[13px] md:text-[16px] font-label font-bold text-ink-black group-hover:text-primary transition-colors leading-snug">
          {q}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <p
        id={answerId}
        hidden={!open}
        className="pb-5 text-[13px] md:text-[14px] text-on-surface-variant leading-relaxed"
      >
        {a}
      </p>
    </div>
  );
}

export function FAQPage() {

  return (
    <div className="flex flex-col">
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 wiggly-border-thin font-label font-bold text-[12px] text-primary uppercase tracking-wider mb-4 md:mb-6">
              <HelpCircle className="w-4 h-4" />
              Got Questions?
            </div>
            <h1 className="font-display text-[28px] sm:text-[36px] md:text-[48px] text-ink-black mb-4 md:mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-[14px] md:text-[16px] text-on-surface-variant max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
              Everything you need to know about Bit by Bit Coding, our programmes, and how to get involved.
            </p>
          </div>

          {/* Quick-jump pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
            {sections.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] md:text-[12px] font-label font-bold bg-surface wiggly-border-thin text-on-surface-variant hover:text-primary hover:border-primary transition-all cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Sections */}
          <div className="flex flex-col gap-5 md:gap-6">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  id={section.id}
                  className="bg-surface p-6 md:p-10 wiggly-border hard-shadow scroll-mt-28"
                >
                  <div className="flex items-center gap-3 mb-5 md:mb-6">
                    <div className={`w-8 h-8 md:w-9 md:h-9 ${section.color} wiggly-border-thin flex items-center justify-center shrink-0`}>
                      <Icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-on-primary" />
                    </div>
                    <h2 className="text-[18px] md:text-[24px] font-display font-bold text-ink-black">
                      {section.label}
                    </h2>
                  </div>
                  <div>
                    {section.questions.map((item, i) => (
                      <AccordionItem key={i} q={item.q} a={item.a} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-8 md:mt-10 bg-surface-container-low p-6 md:p-10 wiggly-border-thin text-center">
            <h3 className="font-display text-[18px] md:text-[20px] font-bold text-ink-black mb-2">Still have questions?</h3>
            <p className="text-on-surface-variant text-[13px] md:text-[14px] mb-5 md:mb-6 leading-relaxed px-2 sm:px-0">
              Can&apos;t find what you&apos;re looking for? Drop us a message and we&apos;ll get back to you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 bg-primary text-on-primary text-[13px] md:text-[14px] font-label font-bold wiggly-border hard-shadow-sm hover-wiggle"
              >
                Contact Us
              </Link>
              <a
                href="https://instagram.com/bbbcoding"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 border-2 border-ink-black text-ink-black text-[13px] md:text-[14px] font-label font-bold wiggly-border hover:bg-surface-container-high transition-colors"
              >
                @bbbcoding
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
