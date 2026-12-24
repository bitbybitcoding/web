import { LegalPage, LegalSection, SubHeading, VersionHistory, type ContentsEntry } from '../components/LegalPage';

const summaryCards = [
  {
    title: 'What We Collect',
    body: 'Registration details, emergency contacts, limited technical analytics, and tutor/volunteer records. No payment data or raw passwords stored by BbB.',
  },
  {
    title: 'How We Use It',
    body: 'Programme administration, safety and emergency response, communications, impact reporting, and legal compliance. Only for purposes disclosed here.',
  },
  {
    title: 'Your Rights',
    body: 'Under the PDPA: access, correction, withdrawal of consent, and deletion. Respond within 30 days. Contact info@bbbcoding.org.',
  },
  {
    title: "We Don't Sell Data",
    body: 'We never sell personal data. We share only with trusted service providers and supporting organisations, and only as necessary.',
  },
];

const retentionRows = [
  { category: 'Student & parent registration data', period: 'Duration of participation + 1 year' },
  { category: 'Emergency contact & medical data', period: 'Duration of participation + 6 months' },
  { category: 'Tutor & volunteer records', period: 'Duration of engagement + 2 years' },
  { category: 'Child protection & incident records', period: 'Min. 7 years, or until child turns 25 (whichever is later)' },
  { category: 'Marketing & communications data', period: 'Until opt-out (deleted within 30 days)' },
  { category: 'Website analytics data', period: 'Raw: 26 months (GA default); Aggregated: indefinitely' },
];

const contents: ContentsEntry[] = [
  ['privacy-1', '1. Who We Are'],
  ['privacy-2', '2. Personal Data We Collect'],
  ['privacy-3', '3. How We Use Personal Data'],
  ['privacy-4', '4. Legal Basis for Processing'],
  ['privacy-5', '5. How We Share Personal Data'],
  ['privacy-6', '6. Data Retention'],
  ['privacy-7', '7. Data Security'],
  ['privacy-8', '8. Data Breach Notification'],
  ['privacy-9', '9. Your Rights'],
  ['privacy-10', "10. Children's Privacy"],
  ['privacy-11', '11. Cookies'],
  ['privacy-12', '12. Third-Party Links'],
  ['privacy-13', '13. Changes to This Policy'],
  ['privacy-14', '14. Contact'],
  ['privacy-15', '15. Version History'],
];

export function PrivacyPage() {
  return (
    <LegalPage
      label="Your Privacy Matters"
      title="Privacy Policy"
      lead="How we collect, use, protect, and respect your personal data."
      meta={
        <>
          <span>Version 1.2</span>
          <span>Effective: December 2026</span>
          <span>Next review: January 2027</span>
          <span>Governed by Singapore PDPA</span>
        </>
      }
      contents={contents}
      footnote={<p className="!mb-0">&copy; {new Date().getFullYear()} Bit by Bit Coding. Opening the doors of coding education for all youth, bit by bit.</p>}
    >
      <div className="mb-10 grid gap-x-8 sm:grid-cols-2">
        {summaryCards.map((card) => (
          <div key={card.title} className="border-t-2 border-ink-black pt-3 pb-3">
            <h2 className="type-item mb-2">{card.title}</h2>
            <p className="type-small muted">{card.body}</p>
          </div>
        ))}
      </div>
      <div className="mb-12">
            <p>
              Bit by Bit Coding (&quot;BbB&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting the personal data of everyone who interacts with us — students, parents and guardians, tutors, volunteers, donors, and community members. This Privacy Policy explains what personal data we collect, why we collect it, how we use and protect it, how long we keep it, and your rights in relation to it.
            </p>
            <p>
              By registering for or participating in any BbB programme, or by using our digital platforms, you acknowledge that you have read and understood this Privacy Policy. This policy applies to BbB&apos;s website (<a href="https://bitbybitcoding.github.io">bitbybitcoding.github.io</a>), BbB online portals, BbB class management software, and all in-person and online programme activities. It should be read alongside BbB&apos;s{' '}
              <a href="/terms">Terms and Conditions</a> and <a href="/child-policy">Child Protection Policy</a>.
            </p>
            <p>
              This Privacy Policy is governed by the <strong>Personal Data Protection Act 2012 (Singapore) (PDPA)</strong>. BbB is operated in Singapore and serves Singaporean youth. All data practices described herein comply with Singapore law.
            </p>
          </div>


            {/* 1 */}
            <LegalSection id="privacy-1" title="1. Who We Are">
              <p>
                Bit by Bit Coding is a community ground-up recognised under the <strong>BAGUS Together</strong> initiative, supported by <strong>NVPC</strong>, <strong>Temasek Foundation</strong>, and <strong>Tote Board</strong>. We are a non-profit educational initiative providing free coding education to Singaporean youth aged 13 to 22.
              </p>
              <p>
                <strong>Data Protection Contact:</strong>{' '}
                <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>
                <br />
                For the purposes of the PDPA, BbB is the organisation responsible for the personal data we collect.
              </p>
            </LegalSection>

            {/* 2 */}
            <LegalSection id="privacy-2" title="2. Personal Data We Collect">
              <SubHeading>2.1 Data You Provide Directly</SubHeading>
              <p>We collect the following personal data when you register for or participate in BbB programmes:</p>
              <ul className="mb-5 list-disc pl-5 space-y-2 marker:text-primary">
                <li>Student&apos;s full name, age, date of birth, school, and school year level</li>
                <li>Parent or guardian&apos;s full name, relationship to student, email address, and mobile phone number</li>
                <li>Emergency contact details</li>
                <li>Relevant medical conditions, allergies, or special needs (where disclosed for safety purposes)</li>
                <li>Programme registration details and preferences</li>
                <li>Communication preferences (email, SMS)</li>
                <li>Photographs and videos taken during sessions (where consent has been given)</li>
                <li>Student work, code submissions, and project outputs</li>
                <li>Survey and feedback responses</li>
                <li>For tutors and volunteers: name, contact details, educational background, references, and availability</li>
              </ul>
              <SubHeading>2.2 Data Collected Automatically</SubHeading>
              <p>When you use BbB&apos;s digital platforms, we may automatically collect limited technical data including:</p>
              <ul className="mb-5 list-disc pl-5 space-y-2 marker:text-primary">
                <li>Browser type and device type</li>
                <li>Pages visited and navigation paths</li>
                <li>Date and time of visits</li>
                <li>General location derived from IP address (city or region level only; not precise GPS)</li>
              </ul>
              <p>
                We use <strong>Google Analytics</strong> (standard implementation) for aggregate usage analysis. This uses cookies. You may opt out via your browser settings or the Google Analytics opt-out browser add-on.
              </p>
              <SubHeading>2.3 Data We Do Not Collect</SubHeading>
              <p>
                BbB does not collect payment or credit card information directly. All donation processing is handled by third-party payment processors. BbB does not store raw passwords. BbB does not knowingly collect personal data directly from children under 13 — all registrations for students under 18 must be completed by a parent or legal guardian.
              </p>
            </LegalSection>

            {/* 3 */}
            <LegalSection id="privacy-3" title="3. How We Use Personal Data">
              <p>We use personal data only for the purposes for which it was collected:</p>
              <ul className="mb-5 list-disc pl-5 space-y-2 marker:text-primary">
                <li><strong>Programme administration:</strong> registering participants, managing waitlists, confirming attendance, and communicating session logistics.</li>
                <li><strong>Safety and emergency response:</strong> retaining emergency contact and medical information to respond appropriately in the event of an incident.</li>
                <li><strong>Communication:</strong> sending programme updates, scheduling information, and operational notices to parents and guardians.</li>
                <li><strong>Impact measurement and reporting:</strong> preparing anonymised or aggregated statistics for grant reporting. No personally identifiable data is shared in these reports.</li>
                <li><strong>Marketing and outreach (with consent):</strong> sending newsletters, programme announcements, and updates to those who have opted in.</li>
                <li><strong>Volunteer and tutor administration:</strong> managing tutor onboarding, scheduling, and compliance with BbB&apos;s Code of Conduct and Child Protection Policy.</li>
                <li><strong>Legal and regulatory compliance:</strong> meeting obligations under Singapore law, responding to lawful requests, and protecting the rights and safety of BbB and its community.</li>
              </ul>
            </LegalSection>

            {/* 4 */}
            <LegalSection id="privacy-4" title="4. Legal Basis for Processing">
              <p>Under the PDPA, BbB collects and uses personal data only where we have a valid basis to do so:</p>
              <div className="grid sm:grid-cols-2 gap-x-8">
                {[
                  { label: 'Consent', desc: "Where you or your child's parent/guardian has given explicit consent, such as for marketing communications or photography." },
                  { label: 'Contractual necessity', desc: 'Where processing is necessary to deliver the programme you or your child has registered for.' },
                  { label: 'Legitimate interests', desc: "Where processing is necessary for BbB's operational purposes, provided this does not override your rights." },
                  { label: 'Legal obligation', desc: 'Where we are required to process or disclose data under Singapore law, including mandatory reporting obligations relating to child safety.' },
                ].map((item, i) => (
                  <div key={i} className="border-t border-ink-black/15 pt-3">
                    <p className="!mb-1 font-bold">{item.label}</p>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </LegalSection>

            {/* 5 */}
            <LegalSection id="privacy-5" title="5. How We Share Personal Data">
              <p>BbB does <strong>not</strong> sell personal data. We share personal data only as follows:</p>
              <SubHeading>5.1 Service Providers</SubHeading>
              <p>We work with trusted third-party service providers for website hosting, email delivery, learning management, and analytics. These providers are contractually required to handle personal data securely and use it only for the services they provide to BbB.</p>
              <SubHeading>5.2 Supporting Organisations</SubHeading>
              <p>BbB may share limited, aggregated, or anonymised programme data (such as total participant numbers and outcomes) with our community non-profit partners, such as, but not limited to, BAGUS Together, NVPC, Temasek Foundation, and Tote Board for grant reporting. We will not share identifiable personal data with these bodies without explicit consent.</p>
              <SubHeading>5.3 Partner Organisations</SubHeading>
              <p>Where BbB collaborates with schools or other partners to deliver sessions, we may share limited participant data (such as roster names or attendance) where necessary for delivery. We will not share personal contact information with partners for their independent use without your consent.</p>
              <SubHeading>5.4 Legal and Safety Disclosures</SubHeading>
              <p>We may disclose personal data where required by law, in response to a lawful request from a public authority, or where we believe in good faith that disclosure is necessary to protect the safety of any person — including in compliance with our mandatory reporting obligations under the Child Protection Policy.</p>
            </LegalSection>

            {/* 6 */}
            <LegalSection id="privacy-6" title="6. Data Retention">
              <p>BbB retains personal data only for as long as necessary for the purposes for which it was collected, or as required by law. At the end of a retention period, data will be securely deleted or anonymised.</p>
              <table className="w-full text-left border-b border-ink-black/15">
                <thead className="max-sm:sr-only">
                  <tr className="border-b-2 border-ink-black">
                    <th scope="col" className="py-2 pr-4">Data Category</th>
                    <th scope="col" className="py-2">Retention Period</th>
                  </tr>
                </thead>
                <tbody>
                  {retentionRows.map((row) => (
                    <tr key={row.category} className="border-t border-ink-black/15 max-sm:block max-sm:py-3 align-top">
                      <td className="max-sm:block font-bold sm:font-normal sm:py-3 sm:pr-4">{row.category}</td>
                      <td className="max-sm:block muted sm:py-3">{row.period}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </LegalSection>

            {/* 7 */}
            <LegalSection id="privacy-7" title="7. Data Security">
              <p>BbB implements appropriate technical and organisational measures to protect personal data against unauthorised access, disclosure, alteration, and loss. These include:</p>
              <ul className="mb-5 list-disc pl-5 space-y-2 marker:text-primary">
                <li>Access controls limiting who within BbB can access personal data</li>
                <li>Use of reputable third-party platforms with established security standards</li>
                <li>Avoiding unnecessary storage of sensitive data in insecure formats</li>
              </ul>
              <p>
                No data transmission or storage system can be guaranteed 100% secure. In the event of a data security incident, BbB will act promptly to contain it and fulfil its notification obligations under the PDPA.
              </p>
            </LegalSection>

            {/* 8 */}
            <LegalSection id="privacy-8" title="8. Data Breach Notification">
              <p>In the event of a notifiable data breach — one that results in, or is likely to result in, significant harm to any individual — BbB will:</p>
              <ul className="mb-5 list-disc pl-5 space-y-2 marker:text-primary">
                <li>Take immediate steps to contain and assess the breach.</li>
                <li>Notify the <strong>Personal Data Protection Commission (PDPC)</strong> as required under the PDPA, within three calendar days of assessing that the breach is notifiable.</li>
                <li>Notify affected individuals as soon as practicable where the breach is likely to result in significant harm to them.</li>
                <li>Document the breach, our assessment, and the steps taken in response.</li>
              </ul>
              <p>
                To report a suspected data security concern to BbB:{' '}
                <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>.
              </p>
            </LegalSection>

            {/* 9 */}
            <LegalSection id="privacy-9" title="9. Your Rights">
              <p>Under the PDPA, you have the following rights in relation to your personal data held by BbB:</p>
              <ol className="mb-5">
                {[
                  { right: 'Right of access', desc: 'You may request a copy of the personal data we hold about you or your child.' },
                  { right: 'Right of correction', desc: 'You may request that we correct any inaccurate or incomplete personal data.' },
                  { right: 'Right of withdrawal of consent', desc: "Where processing is based on consent, you may withdraw that consent at any time. Note that withdrawing consent for operational data (such as emergency contact information) may affect your child's continued participation." },
                  { right: 'Right to request deletion', desc: 'You may request deletion of personal data we hold. We will comply unless we have a legal obligation or legitimate operational reason to retain it (for example, child protection records).' },
                ].map((item, i) => (
                  <li key={item.right} className="flex gap-4 border-t border-ink-black/15 py-3">
                    <span className="w-5 shrink-0 font-display font-semibold text-xl leading-[1.35] text-primary">{i + 1}</span>
                    <div>
                      <p className="!mb-1 font-bold">{item.right}</p>
                      <p className="!mb-0">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p>
                To exercise any of these rights, contact us at{' '}
                <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>. We may need to verify your identity before fulfilling a request. We will respond within <strong>30 days</strong>.
              </p>
            </LegalSection>

            {/* 10 */}
            <LegalSection id="privacy-10" title="10. Children's Privacy">
              <p>All BbB programmes are designed for young people aged 13 to 22. We do not permit children under 13 to create independent BbB accounts without supervision — a parent or legal guardian must assist with the completion of all registration processes.</p>
              <p>Parents and guardians may at any time request access to, correction of, or deletion of their child&apos;s personal data. They may also withdraw consent for any optional processing (such as photography or marketing communications).</p>
              <p>BbB collects only the <strong>minimum personal data necessary</strong> for a child to participate safely in a given activity.</p>
            </LegalSection>

            {/* 11 */}
            <LegalSection id="privacy-11" title="11. Cookies">
              <p>
                BbB&apos;s website uses cookies for core functionality and analytics. You can control cookies through your browser settings. Disabling some cookies may affect the functionality of our website. BbB&apos;s site does not currently respond to browser Do Not Track signals.
              </p>
            </LegalSection>

            {/* 12 */}
            <LegalSection id="privacy-12" title="12. Third-Party Links">
              <p>
                BbB&apos;s website and communications may include links to third-party websites or platforms. BbB is not responsible for the privacy practices of those sites. We encourage you to review the privacy notices of any site you visit.
              </p>
            </LegalSection>

            {/* 13 */}
            <LegalSection id="privacy-13" title="13. Changes to This Policy">
              <p>
                BbB may update this Privacy Policy to reflect changes in our operations, legal obligations, or data practices. The updated version will be published on our website with a revised effective date. Where material changes are made, we will notify registered participants where possible. Continued participation after an update constitutes acceptance of the revised policy.
              </p>
            </LegalSection>

            {/* 14 */}
            <LegalSection id="privacy-14" title="14. Contact">
              <p>
                For any questions, concerns, or requests relating to this Privacy Policy or BbB&apos;s data practices:
              </p>
              <ul className="mb-4">
                <li><strong>Email:</strong>{' '}<a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a></li>
                <li><strong>Instagram:</strong>{' '}<a href="https://instagram.com/bbbcoding" target="_blank" rel="noopener noreferrer">@bbbcoding</a></li>
                <li><strong>Website:</strong>{' '}<a href="https://bitbybitcoding.github.io" target="_blank" rel="noopener noreferrer">bitbybitcoding.github.io</a></li>
              </ul>
              <p>
                To report a concern to the <strong>Personal Data Protection Commission (Singapore)</strong>:{' '}
                <a href="https://www.pdpc.gov.sg" target="_blank" rel="noopener noreferrer">www.pdpc.gov.sg</a>
              </p>
            </LegalSection>

            {/* 15 — Version History */}
            <LegalSection id="privacy-15" title="15. Version History">
              <VersionHistory
                entries={[
                  { version: 'v1.0', date: 'January 2026', note: "Initial Privacy Policy adopted." },
                  { version: 'v1.1', date: 'March 2026', note: "Revised to add explicit PDPA framing as primary governing law; added data retention schedule; added data breach notification procedure; removed TCPA (US law) provisions; clarified legal bases for processing; added right of deletion; strengthened children's privacy section." },
                  { version: 'v1.2', date: 'December 2026', current: true, note: "Updated the age range of BbB programmes to 13 to 22." },
                ]}
              />
              <div className="type-small muted">
                <p>
                  Bit by Bit Coding &nbsp;&bull;&nbsp; <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a> &nbsp;&bull;&nbsp; @bbbcoding &nbsp;&bull;&nbsp; bitbybitcoding.github.io<br />
                  This policy does not constitute legal advice. BbB recommends periodic independent legal review of this and all related documents.
                </p>
              </div>
            </LegalSection>
    </LegalPage>
  );
}
