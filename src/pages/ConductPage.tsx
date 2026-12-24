import { Bullets, LegalPage, LegalSection, Note, VersionHistory, type ContentsEntry } from '../components/LegalPage';

// ─── Data ───────────────────────────────────────────────────────────────────

const tutorStandards = [
  'Treat every student, parent, co-tutor, and member of the BbB community with dignity and respect.',
  'Maintain clear professional boundaries with all participants at all times.',
  'Prepare and deliver lessons to a standard that serves students’ learning.',
  'Communicate with students and their families only through BbB-approved channels.',
  'Dress appropriately and conduct themselves with decorum in and around sessions.',
  'Use language appropriate for the presence of children and teenagers at all times.',
  'Report any safeguarding concern immediately in accordance with the Child Protection Policy.',
  'Uphold the confidentiality of all student, family, and organisational information.',
  'Honour their commitment to BbB as agreed upon joining, as set out in the Constitution.',
];

const digitalStandards = [
  'All communication with students must take place through BbB-approved channels only (BbB official email and any class management platform designated by the ExCo).',
  'Personal messaging apps (WhatsApp, Telegram, Signal, etc.), personal social media direct messages, and personal email addresses should be avoided when contacting students, unless explicitly approved by Bit by Bit ExCo.',
  'Tutors and administrators must not share their personal social media handles or contact details with students, unless explicitly approved by Bit by Bit ExCo.',
  'Where a parent or guardian group chat is used, tutors may participate but must maintain professional conduct at all times.',
  'Tutors must not post about individual students or internal BbB matters on personal social media without prior consent and ExCo approval.',
];

const prohibitedConduct = [
  'Using offensive, vulgar, discriminatory, sexually inappropriate, or otherwise uncouth language in any BbB setting.',
  'Making inappropriate references, jokes, or euphemisms relating to sex, drugs, alcohol, or violence.',
  'Discussing matters of a sexual, violent, or otherwise inappropriate nature with students.',
  'Acting with bias based on race, religion, gender, sexual orientation, disability, or any other personal characteristic.',
  'Bullying, discriminating against, ostracising, or humiliating any student, tutor, or member of the BbB community.',
  'Contacting students for personal reasons or outside the scope of BbB activities.',
  'Engaging in any behaviour prohibited by the Child Protection Policy.',
  'Retaliating against any person who has raised a safeguarding or conduct concern in good faith.',
];

const tutorPenalties = [
  {
    level: 'Light',
    examples: [
      'Failing to fulfil tutoring commitments as outlined in the Constitution',
      'Not taking lesson quality seriously',
      'Using mildly inappropriate language in the presence of students',
      'Dressing inappropriately for sessions',
    ],
    penalty: 'First and second instance — verbal warning. Third instance — written warning, plus a two to five week suspension from tutor duties and possible additional administrative duties as determined by the ExCo.',
  },
  {
    level: 'Moderate',
    examples: [
      'Contacting students through personal or unofficial channels',
      'Discussing inappropriate topics (sex, drugs, alcohol) with or in front of students',
      'Making inappropriate references or remarks in any BbB setting',
      'Failing to declare a conflict of interest',
      'Conduct that falls below the standard expected of a BbB tutor',
    ],
    penalty: 'Term-long (10-week) suspension from tutor duties. Written statement required from the offender outlining the offence and corrective action. The ExCo may impose additional conditions.',
  },
  {
    level: 'Severe',
    examples: [
      'Engaging in any behaviour prohibited by the Child Protection Policy',
      'Bullying, discriminating against, or harassing any student, tutor, or community member',
      'Acting with bias based on race, religion, gender, or any protected characteristic',
      'Retaliating against a person who has raised a safeguarding concern',
      'Repeated moderate offences',
    ],
    penalty: 'Immediate dismissal from all BbB duties. Where the matter involves a child protection concern, it will be escalated in accordance with the Child Protection Policy and may be reported to the relevant authorities.',
  },
];

const studentExpected = [
  'Attend sessions punctually and consistently.',
  'Engage with lessons and complete assigned practice.',
  'Treat all tutors, administrators, and fellow students with respect.',
  'Use computing devices and online platforms responsibly and for learning purposes.',
  'Communicate concerns or difficulties to a tutor or administrator rather than disengaging.',
  'Comply with venue rules and BbB’s policies at all times.',
];

const studentDigital = [
  'Use only BbB-approved platforms and tools during sessions.',
  'Not attempt to contact tutors through personal or unofficial channels, for non-BbB approved purposes.',
  'Not share, post, or distribute photographs, videos, or personal information of other students or BbB personnel without consent.',
  'Not access, view, or share inappropriate content during sessions.',
  'Report any online communication from a tutor through unofficial channels to a parent or guardian and to BbB immediately.',
];

const studentPenalties = [
  {
    level: 'Light',
    examples: [
      'Excessive tardiness (more than 15 minutes without notice, or a pattern of lateness)',
      'Missing sessions without prior notice',
      'Minor disruptions during class',
      'Failure to complete assignments without valid reason',
      'Minor misuse of equipment',
    ],
    penalty: '1st: Verbal reminder from tutor. 2nd: Private conversation to understand root causes and agree a path forward. 3rd: Meeting with student, tutor, and Branch Head. Written behaviour agreement. Parent/guardian notified. If pattern continues: temporary one-session suspension.',
  },
  {
    level: 'Moderate',
    examples: [
      'Repeated light offences after prior interventions',
      'Sustained disruption preventing others from learning',
      'Disrespectful behaviour toward tutors or peers',
      'Accessing inappropriate content during sessions',
      'Cheating or plagiarism',
      'Excluding or gossiping about other students in a hurtful way',
      'Contacting a tutor through personal or unofficial channels',
    ],
    penalty: '1st: Immediate removal from session. Meeting with student, tutor, Branch Head, and parent/guardian. Written behaviour contract. Mandatory one-week suspension. 2nd: Two to three week suspension. Re-entry meeting required. Probationary period of four weeks upon return.',
  },
  {
    level: 'Severe',
    examples: [
      'Bullying, harassment, or sustained targeting of any student or tutor (including online)',
      'Physical violence or threats of violence',
      'Discriminatory behaviour or hate speech',
      'Deliberate destruction of equipment or property',
      'Theft',
      'Accessing, creating, or sharing inappropriate sexual, violent, or illegal content',
      'Any behaviour that violates the Child Protection Policy or creates an unsafe environment',
    ],
    penalty: 'Immediate removal from programme pending ExCo review. Meeting within one week. If confirmed: minimum one-term (10-week) suspension. Possible permanent removal. Re-entry (if applicable) requires written reflection, restorative action, and an ExCo interview.',
  },
  {
    level: 'Extraordinary',
    examples: [
      'Physical violence causing injury',
      'Repeated severe offences after intervention',
      'Behaviour posing an ongoing safety risk',
      'Criminal activity',
    ],
    penalty: 'Immediate permanent removal from all BbB activities. No appeal. BbB may report to relevant authorities.',
  },
];

const positiveRecognition = [
  'Public acknowledgement during sessions and on BbB channels',
  'Showcase opportunities for student projects',
  'Certificates of achievement',
  'Recommendation letters',
  'Potential leadership roles as the programme develops',
];

const contents: ContentsEntry[] = [
  ['part-1', 'Part 1: Tutors and Administrators'],
  ['conduct-1-1', '1.1 Guiding Philosophy'],
  ['conduct-1-2', '1.2 Core Standards'],
  ['conduct-1-3', '1.3 Digital Communications and Social Media'],
  ['conduct-1-4', '1.4 Conflict of Interest'],
  ['conduct-1-5', '1.5 Tutor Commitment'],
  ['conduct-1-6', '1.6 Prohibited Conduct'],
  ['conduct-1-7', '1.7 Penalties for Tutor and Administrator Misconduct'],
  ['part-2', 'Part 2: Students'],
  ['conduct-2-1', '2.1 Guiding Philosophy'],
  ['conduct-2-2', '2.2 Expected Conduct'],
  ['conduct-2-3', '2.3 Digital Conduct'],
  ['conduct-2-4-to-2-7', '2.4–2.7 Disciplinary Framework'],
  ['conduct-2-8', '2.8 Special Considerations'],
  ['conduct-2-9', '2.9 Appeals'],
  ['conduct-2-10', '2.10 Privacy in Disciplinary Matters'],
  ['conduct-2-11', '2.11 Mandatory Reporting'],
  ['conduct-2-12', '2.12 Positive Reinforcement'],
  ['conduct-history', 'Version History'],
];

function PartHeading({ number, title }: { number: string; title: string }) {
  return (
    <div id={`part-${number}`} className="scroll-mt-24 mt-14 flex flex-wrap items-baseline gap-x-4 border-b-2 border-ink-black pb-3">
      <p className="!mb-0 type-small muted">Part {number}</p>
      <h2 className="font-display font-semibold text-[2rem] leading-tight">{title}</h2>
    </div>
  );
}

const squares: Record<string, number> = { Light: 1, Moderate: 2, Severe: 3, Extraordinary: 4 };

/** The squares count up with the seriousness of the offence. */
function Penalty({ level, examples, penalty }: { level: string; examples: string[]; penalty: string }) {
  return (
    <div className="border-t border-ink-black/15 pt-5 pb-3">
      <div className="mb-3 flex items-center gap-3">
        <h4 className="font-bold text-[1.1875rem]">{level} Offence</h4>
        <span aria-hidden="true" className="flex gap-1">
          {Array.from({ length: squares[level] ?? 0 }, (_, i) => (
            <span key={i} className="cut-square w-3 h-3 bg-tertiary" />
          ))}
        </span>
      </div>
      <p className="!mb-2 font-bold">Examples include:</p>
      <Bullets items={examples} />
      <Note warn={level === 'Severe' || level === 'Extraordinary'}>
        <p className="!mb-1 font-bold">Penalty</p>
        <p>{penalty}</p>
      </Note>
    </div>
  );
}

export function ConductPage() {
  return (
    <LegalPage
      label="Legal Documents"
      title="Code of Conduct"
      lead="Standards of behaviour for tutors, administrators, and students across all BbB settings."
      meta={
        <>
          <span>Version 1.1</span>
          <span>Effective: March 2026</span>
          <span>Next review: January 2027</span>
        </>
      }
      contents={contents}
      footnote={<p className="!mb-0">&copy; {new Date().getFullYear()} Bit by Bit Coding. Opening the doors of coding education for all youth, bit by bit.</p>}
    >
      <Note>
        <p>
          This Code of Conduct applies to <strong>all BbB tutors, administrators, co-founders, volunteers, and students</strong> in all BbB settings — in-person sessions, online classes, and any associated communications. All BbB personnel are required to read, sign, and comply with this document before their first session. It should be read together with the{' '}
              <a href="/child-policy">Child Protection Policy</a>, which takes precedence in any matter involving the safety or welfare of a child.
        </p>
      </Note>

          {/* PART 1 */}
          <PartHeading number="1" title="Tutors and Administrators" />

          <LegalSection level={3} id="conduct-1-1" title="1.1 Guiding Philosophy">
            <p>
              BbB volunteers give their time freely to serve our students. In doing so, they take on a responsibility — to those students, to their families, and to the organisation — to conduct themselves with integrity, professionalism, and genuine care. Many of our students are minors. <strong>This demands a higher standard, not a lower one.</strong>
            </p>
            <p>
              This Code of Conduct sets out the standards BbB expects. It should be read together with the{' '}
              <a href="/child-policy">Child Protection Policy</a>, which takes precedence in any matter involving the safety or welfare of a child.
            </p>
          </LegalSection>

          <LegalSection level={3} id="conduct-1-2" title="1.2 Core Standards">
            <p>All BbB tutors and administrators are expected to:</p>
            <Bullets items={tutorStandards} />
          </LegalSection>

          <LegalSection level={3} id="conduct-1-3" title="1.3 Digital Communications and Social Media">
            <p>The following standards govern all digital communication between BbB personnel and students:</p>
            <Bullets items={digitalStandards} />
            <Note warn>
              <p>
                <strong>⚠️ Note:</strong> Contacting a student through any personal or unofficial channel, without explicit, prior approval from Bit by Bit's ExCo, is a <strong>moderate offence</strong> on first occurrence and a <strong>severe offence</strong> on recurrence.
              </p>
            </Note>
          </LegalSection>

          <LegalSection level={3} id="conduct-1-4" title="1.4 Conflict of Interest">
            <p>
              A conflict of interest arises where a tutor or administrator’s personal, familial, or financial relationships could compromise — or appear to compromise — their professional judgement or conduct within BbB.
            </p>
            <Bullets
              items={[
                'All tutors and administrators must declare any pre-existing personal or familial relationship with any participant or their family to the CPO before the relevant sessions begin.',
                'Tutors and administrators must not accept gifts of material value from students or their families.',
                'Tutors and administrators must not use their BbB role to refer students to other services in which they have a personal financial interest without disclosing that interest to the ExCo.',
                'Failure to declare a known conflict of interest is a disciplinary matter.',
              ]}
            />
          </LegalSection>

          <LegalSection level={3} id="conduct-1-5" title="1.5 Tutor Commitment">
            <p>
              All tutors join BbB with an agreed commitment, as outlined in BbB’s Constitution. This commitment includes lesson planning, attendance at assigned sessions, and participation in curriculum development where required. Failure to fulfil this commitment without valid reason is a <strong>light offence</strong>.
            </p>
          </LegalSection>

          <LegalSection level={3} id="conduct-1-6" title="1.6 Prohibited Conduct">
            <p>The following conduct is prohibited in all BbB settings and circumstances:</p>
            <Bullets items={prohibitedConduct} />
          </LegalSection>

          <LegalSection level={3} id="conduct-1-7" title="1.7 Penalties for Tutor and Administrator Misconduct">
            <p>Offences are classified as light, moderate, or severe. Penalties are determined by the ExCo.</p>
            <div className="mt-6">
              {tutorPenalties.map((p, i) => (
                <Penalty key={i} {...p} />
              ))}
            </div>
            <div className="mt-6">
              <Note>
                <p className="!mb-1 font-bold">🛡️ Whistleblower Protection</p>
                <p>Any tutor or administrator who reports a genuine concern about another person’s conduct in good faith is protected from retaliation. Retaliation is itself a <strong>severe offence</strong>.</p>
              </Note>
              <Note>
                <p className="!mb-1 font-bold">⚖️ Process</p>
                <p>Only the ExCo may vote on penalties. Non-compliance with corrective actions, without approved extenuating circumstances, results in immediate dismissal. The ExCo may grant exceptions for genuine extenuating circumstances.</p>
              </Note>
            </div>
          </LegalSection>

          {/* PART 2 */}
          <PartHeading number="2" title="Students" />

          <LegalSection level={3} id="conduct-2-1" title="2.1 Guiding Philosophy">
            <p>
              BbB believes in <strong>restorative discipline</strong>. When students make mistakes, our first response is to understand what happened, help them make better choices, and support them to grow. We recognise that students may be dealing with pressures and challenges outside of BbB that affect their behaviour.
            </p>
            <p>
              We hold this alongside our responsibility to maintain a safe, respectful, and productive learning environment for everyone.
            </p>
          </LegalSection>

          <LegalSection level={3} id="conduct-2-2" title="2.2 Expected Conduct">
            <p>Students are expected to:</p>
            <Bullets items={studentExpected} />
          </LegalSection>

          <LegalSection level={3} id="conduct-2-3" title="2.3 Digital Conduct">
            <p>Students must:</p>
            <Bullets items={studentDigital} />
          </LegalSection>

          <LegalSection level={3} id="conduct-2-4-to-2-7" title="2.4–2.7 Disciplinary Framework">
            <p>
              Offences are classified as light, moderate, severe, or extraordinary. BbB takes a <strong>trauma-informed approach</strong>: we ask what happened, not what is wrong with the student.
            </p>
            <div className="mt-6">
              {studentPenalties.map((p, i) => (
                <Penalty key={i} {...p} />
              ))}
            </div>
          </LegalSection>

          <LegalSection level={3} id="conduct-2-8" title="2.8 Special Considerations">
            <p>
              When evaluating any offence, tutors and administrators will consider:
            </p>
            <Bullets
              items={[
                "The student's age and developmental stage",
                'Whether the behaviour is out of character',
                'Any known external pressures or circumstances',
                'Any relevant learning differences or language barriers',
                'Whether this is an isolated incident or a pattern',
              ]}
            />
            <p>
              BbB takes a trauma-informed approach: we ask <em>what happened</em>, not <em>what is wrong with the student</em>. Support resources will be offered where appropriate, though BbB personnel are educators, not counsellors.
            </p>
          </LegalSection>

          <LegalSection level={3} id="conduct-2-9" title="2.9 Appeals">
            <p>
              Students and families may appeal any moderate or severe penalty to the ExCo. Appeals must be submitted <strong>in writing within one week</strong> of the penalty being imposed. The ExCo will review and respond within two weeks.
            </p>
            <Bullets
              items={[
                'Valid grounds for appeal: new information, extenuating circumstances, or procedural error.',
                'Extraordinary penalties are not subject to appeal.',
              ]}
            />
          </LegalSection>

          <LegalSection level={3} id="conduct-2-10" title="2.10 Privacy in Disciplinary Matters">
            <p>
              Disciplinary matters will be handled privately. Other students will not be told specific details of another student’s consequences. Documentation will be kept confidential and shared only with those who need it.
            </p>
          </LegalSection>

          <LegalSection level={3} id="conduct-2-11" title="2.11 Mandatory Reporting">
            <p>
              If student behaviour or disclosures suggest abuse, neglect, or a safety concern involving any person, tutors and administrators are required to follow the{' '}
              <a href="/child-policy">Child Protection Policy</a>, which may include reporting to the relevant Singapore authorities.
            </p>
          </LegalSection>

          <LegalSection level={3} id="conduct-2-12" title="2.12 Positive Reinforcement">
            <p>
              While this document addresses misconduct, BbB exists above all to <strong>celebrate growth</strong>. Students who demonstrate consistent effort, support for peers, curiosity, persistence, and positive contributions to the learning community will be recognised through:
            </p>
            <Bullets items={positiveRecognition} />
            <blockquote className="mt-6 type-quote text-primary">
              “We will work harder to catch students doing things right than to catch them doing things wrong.”
            </blockquote>
          </LegalSection>

          <LegalSection id="conduct-history" title="Version History">
            <VersionHistory
              entries={[
                { version: 'v1.0', date: 'January 2026', note: "Initial Code of Conduct adopted." },
                { version: 'v1.1', date: 'March 2026', current: true, note: "Revised to add digital communications policy, social media standards, conflict of interest provisions, whistleblower protection clause, and clarification of appeals process. Student digital conduct section added." },
              ]}
            />
            <p className="mt-4 type-small muted">
                Bit by Bit Coding &nbsp;&bull;&nbsp; <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a> &nbsp;&bull;&nbsp; @bbbcoding &nbsp;&bull;&nbsp; bitbybitcoding.github.io<br />
                This document does not constitute legal advice.
            </p>
          </LegalSection>
    </LegalPage>
  );
}
