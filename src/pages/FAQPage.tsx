import { Minus, Plus } from 'lucide-react';
import { ButtonLink, Container, PageHeader } from '../components/ui';

const sections = [
  {
    id: 'about',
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
    label: 'The Programme',
    questions: [
      {
        q: 'What will students learn?',
        a: 'We are currently only running our Python core, though we look to expand our course selection some time in 2027. Our core covers Python \u2014 from fundamentals to building real programmes. Students who complete the taster module progress to subsequent modules covering Python fundamentals, Flask (web development), SQL (databases), and beyond into AI/ML, C, Java, and robotics.',
      },
      {
        q: 'How long is each term?',
        a: 'Each term is 16 Saturdays: a four-week taster, then 12 main classes. Classes last three hours. For specific information on the dates of the lessons, please reach out to us. We will release the details to students who have signed up.',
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

function AccordionItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-ink-black/15">
      <summary className="-mx-3 flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-3 py-4 font-bold focus-visible:-outline-offset-[3px] hover:bg-tint [&::-webkit-details-marker]:hidden">
        <span>{q}</span>
        <Plus aria-hidden="true" className="w-5 h-5 shrink-0 text-primary group-open:hidden" />
        <Minus aria-hidden="true" className="w-5 h-5 shrink-0 text-primary hidden group-open:block" />
      </summary>
      <p className="muted max-w-[65ch] pb-6 pr-9">{a}</p>
    </details>
  );
}

export function FAQPage() {
  return (
    <>
      <PageHeader
        title="Frequently asked questions"
        lead="About our programmes, who can join, safety in class and how to get involved."
      />

      <Container className="pb-16 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:items-start">
          <nav aria-label="FAQ sections" className="lg:sticky lg:top-28">
            <ul className="border-t border-ink-black/15">
              {sections.map((section) => (
                <li key={section.id} className="border-b border-ink-black/15">
                  <a href={`#${section.id}`} className="link no-underline hover:underline flex min-h-11 items-center py-2">
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 mb-14 md:mb-20">
                <h2 className="type-section mb-5">{section.label}</h2>
                <div className="border-t border-ink-black/15">
                  {section.questions.map((item) => (
                    <AccordionItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </section>
            ))}

            <h2 className="type-item">Still have questions?</h2>
            <p className="muted mt-2">Drop us a message and we&apos;ll get back to you.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink to="/contact">Contact us</ButtonLink>
              <a
                href="https://instagram.com/bbbcoding"
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-block py-2"
              >
                @bbbcoding
              </a>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
