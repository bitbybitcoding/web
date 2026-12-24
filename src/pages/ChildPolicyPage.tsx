import { Bullets, LegalPage, LegalSection, Note, Steps, SubHeading, VersionHistory, type ContentsEntry } from '../components/LegalPage';

// ─── Data ───────────────────────────────────────────────────────────────────

const summaryCards = [
  {
    title: 'Unconditional Commitment',
    body: 'Child protection takes precedence over all other operational considerations. Every BbB activity is designed with child safety as the primary concern.',
  },
  {
    title: 'UN Convention',
    body: 'Guided by the UNCRC (1989) — Article 19 (protection from abuse), Article 3 (best interests of the child), and Article 12 (the child’s right to be heard).',
  },
  {
    title: 'Mandatory Reporting',
    body: 'All BbB personnel must report any concern to the CPO within 24 hours. Reporting is never discretionary. Failure to report is a serious breach.',
  },
];

const scopeActivities = [
  'In-person sessions at all venues',
  'Online classes, workshops, and digital learning environments',
  'BbB-operated digital platforms including the main website, BbB Code Along, and BbB Community Portal',
  'Any communication between BbB personnel and participants or their families',
  'Off-site activities associated with BbB programmes',
];

const scopePersons = [
  'Co-founders and ExCo members',
  'Tutors and teaching volunteers',
  'Administrative volunteers',
  'Guest speakers, mentors, and consultants',
  'Partner organisations and their staff when involved in BbB activities',
];

const requiredConduct = [
  'Treat every child with dignity, respect, and fairness, regardless of background, ability, or any personal characteristic.',
  'Maintain clear and appropriate professional boundaries with all participants at all times.',
  'Ensure sessions are conducted in visible, non-isolated settings where possible.',
  'Communicate with students only through BbB-approved channels (see Section 6).',
  'Respond promptly and appropriately to any disclosure or sign of distress from a child.',
  'Support children in understanding their rights and feeling safe to speak up.',
  'Maintain confidentiality in disciplinary and child protection matters, sharing information only on a need-to-know basis.',
];

const prohibitedConduct = [
  'Physically assault, restrain, or inflict corporal punishment of any kind on a child.',
  'Use offensive, discriminatory, humiliating, or sexually inappropriate language in the presence of children.',
  'Engage in, develop, or encourage any relationship with a child that is of a romantic, sexual, or otherwise inappropriate nature.',
  'Arrange to meet a child outside of scheduled BbB activities without explicit parental consent and BbB knowledge.',
  'Photograph, film, or record any child without appropriate consent.',
  'Share or publish photographs or videos of children without appropriate consent.',
  'Contact any student through personal social media, personal messaging apps, personal email, or any channel not approved by BbB.',
  'Be alone in a closed, unobservable space with a child.',
  'Have a child stay overnight in the same room or dwelling.',
  'Condone or enable illegal, unsafe, or abusive behaviour by any child.',
  'Discriminate against or show favouritism towards particular children.',
  'Discuss personal matters of a sexual nature, substance use, or other inappropriate topics with children.',
];

const approvedChannels = [
  'BbB’s official email address (info@bbbcoding.org)',
  'BbB’s official messaging or class management platform, as designated by the ExCo',
  'Parent or guardian group chats where a parent or guardian is present',
];

const prohibitedChannels = [
  'Personal WhatsApp, Telegram, Signal, or similar messaging apps',
  'Personal social media direct messages (Instagram, TikTok, Twitter/X, etc.)',
  'Personal email addresses',
  'Any direct one-to-one digital channel between a tutor and a student that excludes parents and BbB oversight',
];

const signsOfConcern = [
  'Unexplained or poorly explained physical injuries',
  'Significant changes in behaviour, mood, or engagement',
  'Expressions of fear, anxiety, or distress relating to specific people or places',
  'Inappropriate sexual knowledge or behaviour',
  'Withdrawal, social isolation, or regression',
  'Disclosures — direct or indirect — of abuse or harm',
  'Signs of neglect including persistent hunger, poor hygiene, or inadequate clothing',
];

const disclosureSteps = [
  'Stay calm. Do not show shock or disbelief.',
  'Listen carefully. Do not interrogate, ask leading questions, or press for details.',
  'Reassure the child that they have done the right thing by telling you.',
  'Do not promise confidentiality. Explain that you may need to share what they have told you to keep them safe.',
  'Do not investigate the matter yourself or confront any alleged perpetrator.',
  'As soon as possible, record what was said in the child’s own words, noting the time, date, and circumstances.',
  'Report to the CPO immediately.',
];

const contents: ContentsEntry[] = [
  ['child-1', '1. Our Commitment'],
  ['child-2', '2. Scope'],
  ['child-3', '3. Designated Child Protection Officer'],
  ['child-4', '4. Safe Recruitment and Vetting'],
  ['child-5', '5. Standards of Conduct Towards Children'],
  ['child-6', '6. Online Safeguarding'],
  ['child-7', '7. Recognising and Reporting Concerns'],
  ['child-8', '8. Response Procedure After a Report'],
  ['child-9', '9. Whistleblower Protection'],
  ['child-10', '10. Conflict of Interest'],
  ['child-privacy', 'Child Privacy'],
  ['child-11', '11. Policy Review and Version History'],
];

/** Every number is a large link that dials it; the words around it stay as written. */
function PhoneNumbers({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\d{4}-\d{3}-\d{4}|999)/).map((part, i) =>
        i % 2 ? (
          <a key={i} href={`tel:${part.split('-').join('')}`} className="inline-block py-1 whitespace-nowrap">
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function ChildPolicyPage() {
  return (
    <LegalPage
      label="Legal Documents"
      title="Child Protection Policy"
      lead="Protecting every child in every programme, at every time."
      meta={
        <>
          <span>Version 1.1</span>
          <span>Effective: March 2026</span>
          <span>Next review: January 2027</span>
          <span>Compliance is mandatory</span>
        </>
      }
      contents={contents}
      footnote={<p className="!mb-0">&copy; {new Date().getFullYear()} Bit by Bit Coding. Opening the doors of coding education for all youth, bit by bit.</p>}
    >
      <div className="mb-10 grid gap-x-8 sm:grid-cols-3">
        {summaryCards.map((card) => (
          <div key={card.title} className="border-t-2 border-ink-black pt-3 pb-3">
            <h2 className="type-item mb-2">{card.title}</h2>
            <p className="type-small muted">{card.body}</p>
          </div>
        ))}
      </div>
      <Note warn>
        <p>
          This policy applies to <strong>all BbB tutors, administrators, volunteers, contractors, co-founders, and any person acting on behalf of BbB</strong> in any capacity, whether paid or unpaid. <strong>Compliance is mandatory.</strong>
        </p>
      </Note>

      <div className="mt-10">
            {/* Section 1 */}
            <LegalSection id="child-1" title="1. Our Commitment">
              <p>
                Bit by Bit Coding (&quot;BbB&quot;) is <strong>unconditionally committed</strong> to the safety, dignity, and wellbeing of every child who participates in our programmes. The protection of children is not a secondary concern — it is a core organisational value that takes precedence over all other operational considerations.
              </p>
              <p>
                BbB opposes all forms of abuse, exploitation, discrimination, and harm directed at children. We are guided by the <strong>United Nations Convention on the Rights of the Child (UNCRC, 1989)</strong>, with particular reference to:
              </p>
              <div className="mb-5 grid sm:grid-cols-3 gap-x-6">
                {[
                  { art: 'Article 19', desc: 'Protection from violence and abuse' },
                  { art: 'Article 3', desc: 'Best interests of the child' },
                  { art: 'Article 12', desc: 'The child’s right to be heard' },
                ].map((a, i) => (
                  <div key={i} className="border-t-2 border-ink-black py-3">
                    <p className="!mb-1 font-bold">{a.art}</p>
                    <p className="!mb-0 type-small muted">{a.desc}</p>
                  </div>
                ))}
              </div>
              <p>
                This policy makes our commitment concrete. It sets out the standards we hold ourselves and everyone associated with BbB to, the procedures we follow when concerns arise, and the obligations that every person in our community takes on by joining us.
              </p>
            </LegalSection>

            {/* Section 2 */}
            <LegalSection id="child-2" title="2. Scope">
              <div className="grid sm:grid-cols-2 gap-x-8">
                <div>
                  <p className="!mb-3 font-bold">Applies to all BbB activities including:</p>
                  <Bullets items={scopeActivities} />
                </div>
                <div>
                  <p className="!mb-3 font-bold">Applies to all persons acting on behalf of BbB:</p>
                  <Bullets items={scopePersons} />
                </div>
              </div>
              <Note>
                <p>
                  For the purposes of this policy, a <strong>&quot;child&quot;</strong> is any person under 18 years of age.
                </p>
              </Note>
            </LegalSection>

            {/* Section 3 */}
            <LegalSection id="child-3" title="3. Designated Child Protection Officer">
              <p>
                BbB designates a <strong>Child Protection Officer (CPO)</strong> who holds primary responsibility for implementing this policy, receiving reports of concern, and coordinating BbB’s response to any child protection matter.
              </p>
              <div className="mb-5 border-y-2 border-ink-black py-4">
                <p className="!mb-1 font-bold">Current CPO</p>
                <p className="!mb-1">The President of BbB, unless another ExCo member is formally designated in writing.</p>
                <p className="!mb-0">Contact: <a href="mailto:cpo@bbbcoding.org">cpo@bbbcoding.org</a></p>
              </div>
              <div>
                <Note warn>
                  <p>
                    <strong>⚠️ If an allegation is made against the CPO:</strong> The next senior available ExCo member assumes CPO responsibilities. The matter is escalated directly to the relevant Singapore authorities and, where appropriate, to BbB’s supporting bodies (NVPC, Temasek Foundation, Tote Board).
                  </p>
                </Note>
                <Note>
                  <p>
                    All reports of concern must be directed to the CPO in the first instance, except where the allegation involves the CPO — in which case reports should be made directly to another ExCo member or to the relevant authorities.
                  </p>
                </Note>
              </div>
            </LegalSection>

            {/* Section 4 */}
            <LegalSection id="child-4" title="4. Safe Recruitment and Vetting">
              <p>
                BbB is committed to recruiting and retaining tutors and volunteers who are suitable to work with children.
              </p>
              <SubHeading>4.1 Pre-Engagement Checks</SubHeading>
              <Bullets items={[
                'All prospective tutors and volunteers must provide at least one character reference from a person who can speak to their suitability to work with children.',
                'BbB will conduct a brief structured interview or onboarding conversation before any tutor or volunteer interacts unsupervised with participants.',
                'Prospective tutors and volunteers must declare any previous convictions, investigations, or disciplinary action relating to children or young people. Failure to disclose may result in immediate removal.',
                'Where feasible, BbB will request a Basic Criminal Record Check or equivalent from the Singapore Police Force. This requirement will be mandatory as BbB’s capacity permits.',
              ]} />
              <SubHeading>4.2 Onboarding Requirements</SubHeading>
              <Bullets items={[
                'All new tutors and volunteers must read, sign, and return a copy of this Child Protection Policy and BbB’s Code of Conduct before their first session.',
                'All new tutors and volunteers must complete a BbB safeguarding induction covering: recognising signs of abuse, reporting procedures, and appropriate conduct with minors.',
                'Co-founders and ExCo members are subject to the same requirements.',
              ]} />
              <SubHeading>4.3 Ongoing Requirements</SubHeading>
              <Bullets items={[
                'All tutors and volunteers must immediately notify the CPO if they are subject to any investigation, charge, or conviction relating to children or young people at any point during their engagement with BbB.',
                'BbB reserves the right to suspend or terminate a tutor’s or volunteer’s engagement pending any investigation or on receipt of a credible safeguarding concern.',
              ]} />
            </LegalSection>

            {/* Section 5 */}
            <LegalSection id="child-5" title="5. Standards of Conduct Towards Children">
              <SubHeading>5.1 Required Conduct</SubHeading>
              <p>All BbB personnel must at all times:</p>
              <ul className="mb-4">
                {requiredConduct.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-ink-black/15 py-2.5">
                    <span aria-hidden="true" className="w-4 shrink-0 font-bold text-primary">✓</span>
                    <p className="!mb-0">{item}</p>
                  </li>
                ))}
              </ul>
              <SubHeading>5.2 Prohibited Conduct</SubHeading>
              <p>All BbB personnel must never:</p>
              <ul className="mb-4">
                {prohibitedConduct.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-ink-black/15 py-2.5">
                    <span aria-hidden="true" className="w-4 shrink-0 font-bold text-tertiary">×</span>
                    <p className="!mb-0">{item}</p>
                  </li>
                ))}
              </ul>
              <p className="type-small muted">
                This list is not exhaustive. The guiding principle is that all conduct must be clearly in the best interest of the child and above reasonable reproach.
              </p>
            </LegalSection>

            {/* Section 6 */}
            <LegalSection id="child-6" title="6. Online Safeguarding">
              <p>
                BbB programmes involve digital tools and online interaction. The following standards apply to all online and digital activity.
              </p>
              <SubHeading>6.1 Approved Communication Channels</SubHeading>
              <div className="grid sm:grid-cols-2 gap-x-8">
                <div>
                  <p className="!mb-3 font-bold">✓ Approved channels</p>
                  <Bullets items={approvedChannels} />
                </div>
                <div>
                  <p className="!mb-3 font-bold text-tertiary">× Expressly prohibited</p>
                  <Bullets items={prohibitedChannels} />
                </div>
              </div>
              <SubHeading>6.2 Online Session Conduct</SubHeading>
              <Bullets items={[
                'Online sessions must not be conducted in private one-to-one video calls without a parent or guardian’s knowledge and consent.',
                'Tutors must not share personal contact information or social media handles with students.',
                'Tutors must report any inappropriate online behaviour by a student or any online contact from a student through unofficial channels to the CPO immediately.',
                'If a student discloses harm or distress through an online channel, the tutor must respond safely and report to the CPO as outlined in Section 7.',
              ]} />
              <SubHeading>6.3 Student Online Behaviour</SubHeading>
              <Bullets items={[
                'Students must not attempt to contact tutors or administrators through personal or unofficial channels.',
                'Students must not share, post, or distribute photographs, videos, or personal information about other students or BbB personnel without consent.',
                'Any online conduct by a student that violates this policy will be addressed under the Code of Conduct and may constitute a severe offence.',
              ]} />
            </LegalSection>

            {/* Section 7 */}
            <LegalSection id="child-7" title="7. Recognising and Reporting Concerns">
              <SubHeading>7.1 Recognising Signs of Concern</SubHeading>
              <p>BbB personnel should be alert to the following possible indicators of abuse or harm:</p>
              <Bullets items={signsOfConcern} />
              <p className="type-small muted">
                The presence of one or more of these indicators does not confirm abuse. They are signals that a concern should be logged and, where appropriate, reported.
              </p>
              <SubHeading>7.2 How to Respond to a Disclosure</SubHeading>
              <p>If a child discloses abuse or harm to you:</p>
              <Steps items={disclosureSteps} />
              <SubHeading>7.3 Mandatory Reporting</SubHeading>
              <Note warn>
                <p>
                  Reporting is <strong>mandatory</strong> for all BbB personnel. This is not discretionary. Any witnessed, suspected, or alleged:
                </p>
                <Bullets
                  items={[
                    'Violation of this Child Protection Policy',
                    'Incident of physical, emotional, sexual, or online abuse involving any BbB participant',
                    'Behaviour by any BbB personnel that raises a safeguarding concern',
                  ]}
                />
                <p className="font-bold">
                  Must be reported to the CPO (<a href="mailto:cpo@bbbcoding.org">cpo@bbbcoding.org</a>) immediately, and no later than 24 hours after becoming aware of the concern.
                </p>
                <p className="type-small">
                  Failure to report a known or reasonably suspected concern is a serious breach of this policy and may result in immediate dismissal.
                </p>
              </Note>
              <SubHeading>7.4 Reporting to Authorities</SubHeading>
              <p>
                BbB will report concerns to the relevant Singapore authorities where there are reasonable grounds to believe a child is at risk of harm. <strong>BbB will not wait for internal processes to conclude where a child’s immediate safety is at risk.</strong>
              </p>
              <ul className="mb-5 border-b border-ink-black/15">
                {[
                  { label: 'Child Protective Service (CPS), MSF', num: '1800-222-0000', note: '24-hour ComCare hotline' },
                  { label: 'Singapore Police Force', num: '999 (emergency) / 1800-255-0000 (non-emergency)', note: '' },
                  { label: 'National Anti-Violence and Sexual Harassment Helpline', num: '1800-777-0000', note: '' },
                ].map((a) => (
                  <li key={a.label} className="border-t-2 border-ink-black py-4">
                    <p className="!mb-0 font-bold">{a.label}</p>
                    {a.note && <p className="!mb-0 type-small muted">{a.note}</p>}
                    <p className="!mb-0 mt-1 text-[1.375rem] leading-relaxed font-bold tabular-nums">
                      <PhoneNumbers text={a.num} />
                    </p>
                  </li>
                ))}
              </ul>
              <Note warn>
                <p>
                  <strong>⚠️ Where an allegation is made against a founder or ExCo member:</strong> Any BbB tutor or volunteer may — and must — report directly to the authorities listed above, and should notify BbB’s supporting bodies (NVPC / Temasek Foundation / Tote Board) as appropriate.
                </p>
              </Note>
              <SubHeading>7.5 Confidentiality and Information Sharing</SubHeading>
              <p>
                All child protection concerns and reports must be treated with strict confidentiality. Information will be shared only with those who need it to protect the child. Breach of confidentiality in child protection matters is a serious disciplinary offence.
              </p>
              <p>
                <strong>Confidentiality does not mean secrecy.</strong> Where sharing information is necessary to protect a child, BbB will do so regardless of whether the child or parent has asked us not to.
              </p>
            </LegalSection>

            {/* Section 8 */}
            <LegalSection id="child-8" title="8. Response Procedure After a Report">
              <SubHeading>8.1 Immediate Steps</SubHeading>
              <Steps
                items={[
                  'The CPO acknowledges receipt of the report within 24 hours.',
                  'The CPO assesses whether the child is in immediate danger. If so, emergency services or CPS are contacted immediately.',
                  'If the concern involves a BbB tutor or volunteer, that person is suspended from all BbB activities pending investigation. This suspension is precautionary, not disciplinary.',
                  'The CPO documents the concern in BbB’s safeguarding log (confidential).',
                ]}
              />
              <SubHeading>8.2 Investigation and Escalation</SubHeading>
              <Bullets items={[
                'The CPO determines, based on the nature of the concern, whether to: manage the matter internally (e.g. a minor conduct issue), refer to the child’s family, or report to CPS or the Police.',
                'In cases of alleged abuse or criminal conduct, BbB will always report to the relevant authorities and will cooperate fully with any investigation.',
                'BbB will not conduct its own investigation into allegations of abuse in parallel with or instead of an official investigation.',
                'The child’s wellbeing and safety remain the primary focus throughout. The child and their family will be kept informed as appropriate.',
              ]} />
              <SubHeading>8.3 Following an Investigation</SubHeading>
              <Bullets items={[
                'If a concern is substantiated, BbB will take appropriate action under the Code of Conduct, up to and including permanent dismissal of the person concerned.',
                'BbB will take steps to prevent recurrence, including reviewing and updating policies and procedures as necessary.',
                'Support will be offered to affected children and, where relevant, to other BbB personnel affected by the matter.',
              ]} />
            </LegalSection>

            {/* Section 9 */}
            <LegalSection id="child-9" title="9. Whistleblower Protection">
              <Note>
                <p>
                  Any BbB tutor, volunteer, or administrator who reports a genuine child protection concern in good faith is <strong>protected from retaliation, victimisation, or adverse treatment</strong> by BbB as a result of making that report.
                </p>
              </Note>
              <Bullets items={[
                'Retaliation against a person who has raised a safeguarding concern is itself a serious breach of this policy and will be treated as a severe disciplinary offence.',
                'If a person making a report believes they are being subjected to retaliation, they should contact BbB’s supporting bodies (NVPC, Temasek Foundation, Tote Board) or the relevant authorities directly.',
              ]} />
            </LegalSection>

            {/* Section 10 */}
            <LegalSection id="child-10" title="10. Conflict of Interest">
              <Bullets items={[
                'All BbB personnel must declare any pre-existing personal, familial, or financial relationship with any participant or their family that could create a conflict of interest or the appearance of impropriety. Declarations should be made to the CPO.',
                'Where a conflict of interest is declared, the CPO will determine what, if any, adjustments to duties or supervision arrangements are necessary.',
                'Failure to declare a known conflict of interest is a disciplinary matter.',
              ]} />
            </LegalSection>

            {/* Child Privacy */}
            <LegalSection id="child-privacy" title="Child Privacy">
              <div>
                {[
                  {
                    title: 'Children under 13',
                    body: 'We do not knowingly permit children under 13 to create independent BbB accounts. A parent or legal guardian must complete all registration processes. If we learn we collected personal data directly from a child under 13 without required authorisation, we will delete it as soon as practicable.',
                  },
                  {
                    title: 'Parental Rights',
                    body: '',
                  },
                  {
                    title: 'Minimum Necessary',
                    body: 'BbB collects only the minimum personal data necessary for a child to participate safely in a given activity.',
                  },
                ].map((item, i) => (
                  <div key={i} className="border-t border-ink-black/15 pt-4">
                    <p className="!mb-1 font-bold">{item.title}</p>
                    <p>
                      {i === 1 ? (
                        <>
                          Parents and guardians may at any time request access to, correction of, or deletion of their child’s personal data held by BbB, and may withdraw consent for any optional processing. To exercise these rights, email{' '}
                          <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>.
                        </>
                      ) : item.body}
                    </p>
                  </div>
                ))}
              </div>
            </LegalSection>

            {/* Section 11 */}
            <LegalSection id="child-11" title="11. Policy Review and Version History">
              <p>
                This policy will be reviewed at minimum annually, or sooner following any significant incident or change in BbB’s operations. All updates will be version-numbered and dated.
              </p>
              <VersionHistory
                entries={[
                  { version: 'v1.0', date: 'January 2026', note: "Initial policy adopted." },
                  { version: 'v1.1', date: 'March 2026', current: true, note: "Revised to add CPO designation, safe recruitment and vetting, online safeguarding, mandatory reporting to authorities, response procedure, whistleblower protection, and conflict of interest provisions." },
                ]}
              />
              <div className="mt-4 type-small muted">
                <p>
                  Bit by Bit Coding &nbsp;&bull;&nbsp; <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a> &nbsp;&bull;&nbsp; @bbbcoding &nbsp;&bull;&nbsp; bitbybitcoding.github.io<br />
                  This policy does not constitute legal advice. BbB recommends periodic independent legal review of this and all related documents.
                </p>
              </div>
            </LegalSection>
      </div>
    </LegalPage>
  );
}
