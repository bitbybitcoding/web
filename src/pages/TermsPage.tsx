import { LegalPage, LegalSection, SubHeading, type ContentsEntry } from '../components/LegalPage';

const contents: ContentsEntry[] = [
  ['terms-1', '1. Eligibility and Registration'],
  ['terms-2', '2. Programme Conduct'],
  ['terms-3', '3. Attendance and Commitment'],
  ['terms-4', '4. Supervision and Safety'],
  ['terms-5', '5. Programme Changes and Cancellations'],
  ['terms-6', '6. Photography, Videography, and Media'],
  ['terms-7', '7. Personal Data Protection'],
  ['terms-8', '8. Intellectual Property'],
  ['terms-9', '9. Liability'],
  ['terms-10', '10. Child Protection'],
  ['terms-11', '11. Amendments to These Terms'],
  ['terms-12', '12. Governing Law'],
  ['terms-13', '13. Contact'],
];

export function TermsPage() {
  return (
    <LegalPage
      label="Legal Documents"
      title="Terms &amp; Conditions"
      lead="These Terms govern participation in all Bit by Bit Coding programmes, workshops, events, and activities."
      meta={
        <>
          <span>Effective: March 2026 &nbsp;&bull;&nbsp; Applies to: Students, Parents/Guardians, and Participants</span>
        </>
      }
      contents={contents}
      footnote={<p className="!mb-0">&copy; {new Date().getFullYear()} Bit by Bit Coding. Opening the doors of coding education for all youth, bit by bit.</p>}
    >
      <div className="mb-12">
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern participation in all programmes, workshops, events, and activities (collectively, &quot;Programmes&quot;) organised by Bit by Bit Coding (&quot;BbB&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;). By registering for or participating in any BbB Programme, the participant and their parent or legal guardian (where the participant is under 18 years of age) agree to be bound by these Terms.
            </p>
            <p>
              BbB is a community ground-up recognised under the <strong>BAGUS Together</strong> initiative, supported by <strong>NVPC</strong>, <strong>Temasek Foundation</strong>, and <strong>Tote Board</strong>. These Terms should be read alongside BbB&apos;s{' '}
              <a href="/privacy">Privacy Policy</a> and Code of Conduct.
            </p>
          </div>


            <LegalSection id="terms-1" title="1. Eligibility and Registration">
              <SubHeading>1.1 Eligibility</SubHeading>
              <p>BbB Programmes are open to youth aged 13 to 22 residing in Singapore, unless otherwise stated for a specific programme. Participation by persons outside this age range may be considered at BbB&apos;s discretion.</p>
              <SubHeading>1.2 Registration</SubHeading>
              <p>Registration must be completed via BbB&apos;s official registration form. A place in a Programme is only confirmed upon receipt of a completed registration form and, where applicable, any required consent documents. BbB reserves the right to refuse or cancel registration at its discretion.</p>
              <SubHeading>1.3 Parental or Guardian Consent</SubHeading>
              <p>As BbB Programmes are designed for minors, a parent or legal guardian must complete the registration form on behalf of the participant, or must supervise the completion of the form by their child/ward. By submitting the form, the parent or guardian confirms that they have the legal authority to consent on the participant&apos;s behalf and that all information provided is accurate and complete.</p>
            </LegalSection>

            <LegalSection id="terms-2" title="2. Programme Conduct">
              <SubHeading>2.1 Code of Conduct</SubHeading>
              <p>All participants are required to comply with BbB&apos;s <a href="/conduct">Code of Conduct</a> at all times during Programme activities, including online sessions and any associated communications.</p>
              <SubHeading>2.2 Disciplinary Action</SubHeading>
              <p>BbB reserves the right to take disciplinary action, including suspension or permanent removal from the Programme, in response to breaches of the Code of Conduct. BbB&apos;s decisions on disciplinary matters are final, subject to the appeals process described therein.</p>
              <SubHeading>2.3 Removal from Programme</SubHeading>
              <p>BbB reserves the right to remove any participant from a Programme at any time if the participant&apos;s continued presence poses a risk to the safety, wellbeing, or learning experience of others, or if the participant repeatedly or seriously violates these Terms or the Code of Conduct.</p>
            </LegalSection>

            <LegalSection id="terms-3" title="3. Attendance and Commitment">
              <SubHeading>3.1 Expected Attendance</SubHeading>
              <p>Participants are expected to attend all scheduled sessions of the Programme they have enrolled in. Consistent or unexplained absence may result in the participant&apos;s place being offered to another student on the waitlist.</p>
              <SubHeading>3.2 Absence Notification</SubHeading>
              <p>If a participant is unable to attend a session, the parent or guardian should notify BbB as early as possible via our official communication channels. Repeated absences without notice may be treated as a light offence under the Code of Conduct.</p>
              <SubHeading>3.3 Punctuality</SubHeading>
              <p>Participants are expected to arrive on time for all sessions. Arriving more than 15 minutes late without prior notice may be recorded as a light offence under the Code of Conduct.</p>
            </LegalSection>

            <LegalSection id="terms-4" title="4. Supervision and Safety">
              <SubHeading>4.1 Scope of Supervision</SubHeading>
              <p>BbB&apos;s duty of care and supervision of participants begins at the scheduled start time of each session and ends at the scheduled end time. BbB is not responsible for the safety or supervision of participants travelling to or from the venue.</p>
              <SubHeading>4.2 Arrival and Departure</SubHeading>
              <p>Parents and guardians are responsible for ensuring their child arrives at and departs from sessions safely. If a participant requires a specific arrangement for pickup, this must be communicated to BbB in advance.</p>
              <SubHeading>4.3 Emergency Situations</SubHeading>
              <p>In the event of a medical emergency, our tutors and administrators will take reasonable steps to ensure the participant&apos;s safety, including contacting emergency services if necessary. By registering, parents and guardians authorise BbB to consent to emergency medical treatment on their child&apos;s behalf in circumstances where the parent or guardian cannot be reached in time.</p>
              <SubHeading>4.4 Medical and Health Disclosure</SubHeading>
              <p>Parents and guardians are required to disclose, at the time of registration, any known medical conditions, allergies, or special needs. BbB shall not be liable for any adverse outcomes arising from incomplete or inaccurate medical disclosures.</p>
            </LegalSection>

            <LegalSection id="terms-5" title="5. Programme Changes and Cancellations">
              <p>BbB reserves the right to amend, reschedule, cancel, or discontinue any Programme or session at any time where reasonably necessary. As BbB Programmes are offered <strong>free of charge</strong>, no monetary refunds apply. In the event of a cancellation, BbB will endeavour to offer participants an alternative session or placement where possible.</p>
            </LegalSection>

            <LegalSection id="terms-6" title="6. Photography, Videography, and Media">
              <SubHeading>6.1 BbB Media</SubHeading>
              <p>BbB may take photographs and videos during Programme sessions for use in our social media, website, publications, and marketing materials. BbB will not publish clearly identifiable photographs of individual minors without the explicit consent of their parent or guardian.</p>
              <SubHeading>6.2 Parental Consent for Photography</SubHeading>
              <p>Parents and guardians will be asked to provide explicit consent for photography as part of the registration process.</p>
              <SubHeading>6.3 Venue and Partner Photography</SubHeading>
              <p>From time to time, the venues or partner organisations hosting BbB sessions may also take photographs for their own marketing purposes. BbB will inform parents and guardians of this possibility where known in advance.</p>
              <SubHeading>6.4 Participant and Parent Media</SubHeading>
              <p>Participants and parents are welcome to take photographs for personal use during sessions. However, sharing photographs that include other participants — particularly other minors — on any public platform is strictly prohibited without the express consent of those participants&apos; parents or guardians.</p>
            </LegalSection>

            <LegalSection id="terms-7" title="7. Personal Data Protection">
              <p>BbB collects, uses, and stores personal data in accordance with Singapore&apos;s <strong>Personal Data Protection Act 2012 (PDPA)</strong> and BbB&apos;s{' '}<a href="/privacy">Privacy Policy</a>. We will not sell personal data. Parents and guardians may request access to, correction of, or deletion of personal data by contacting <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>.</p>
            </LegalSection>

            <LegalSection id="terms-8" title="8. Intellectual Property">
              <SubHeading>8.1 BbB Curriculum and Materials</SubHeading>
              <p>All curriculum materials, lesson content, worksheets, and resources produced by BbB remain the intellectual property of Bit by Bit Coding. Reproduction, distribution, or commercial use of BbB materials without prior written consent is prohibited.</p>
              <SubHeading>8.2 Student Work</SubHeading>
              <p>Participants retain ownership of original code and projects produced during BbB Programmes. By participating, participants and their parents or guardians grant BbB a non-exclusive, royalty-free licence to showcase participant work (in anonymised or credited form, with consent) for educational or promotional purposes.</p>
            </LegalSection>

            <LegalSection id="terms-9" title="9. Liability">
              <p>To the maximum extent permitted by applicable law, BbB, its volunteers, tutors, administrators, and affiliated organisations shall not be liable for any loss, damage, injury, or harm arising from participation in any BbB Programme, except where such loss or damage arises from BbB&apos;s gross negligence or wilful misconduct. Participants are responsible for their own personal devices and belongings during sessions.</p>
            </LegalSection>

            <LegalSection id="terms-10" title="10. Child Protection">
              <p>BbB is deeply committed to the safety and wellbeing of all participants. All tutors and administrators are required to comply with BbB&apos;s{' '}<a href="/child-policy">Child Protection Policy</a>. Any concerns regarding the safety or wellbeing of a participant should be reported immediately to{' '}<a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>.</p>
            </LegalSection>

            <LegalSection id="terms-11" title="11. Amendments to These Terms">
              <p>BbB reserves the right to amend these Terms at any time. The most current version will be published on our website. Continued participation in BbB Programmes following any amendment constitutes acceptance of the revised Terms.</p>
            </LegalSection>

            <LegalSection id="terms-12" title="12. Governing Law">
              <p>These Terms are governed by and construed in accordance with the laws of the <strong>Republic of Singapore</strong>. Any disputes arising from or in connection with these Terms shall be subject to the non-exclusive jurisdiction of the courts of Singapore.</p>
            </LegalSection>

            <LegalSection id="terms-13" title="13. Contact">
              <p><strong>Bit by Bit Coding</strong></p>
              <ul className="mb-4">
                <li>Email: <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a></li>
                <li>Instagram: <a href="https://instagram.com/bbbcoding" target="_blank" rel="noopener noreferrer">@bbbcoding</a></li>
                <li>Website: <a href="https://bitbybitcoding.github.io" target="_blank" rel="noopener noreferrer">bitbybitcoding.github.io</a></li>
              </ul>
              <div className="type-small muted">
                <p>Last updated: December 2026. These Terms and Conditions are not a substitute for legal advice.</p>
              </div>
            </LegalSection>
    </LegalPage>
  );
}
