import { LegalPage, Note, type ContentsEntry } from '../components/LegalPage';

const sections = [
  { id: 'A', title: 'Terms and Conditions', items: [
    { label: 'I have read and accept BbB\'s Terms and Conditions.', detail: 'I confirm that I have read the full Terms and Conditions of Participation and agree to be bound by them on behalf of myself and my child.', required: true },
    { label: 'I have read and accept BbB\'s Child Protection Policy.', detail: 'I understand the safeguarding measures in place and how to raise a concern if I believe my child\'s safety or welfare is at risk.', required: true },
    { label: 'I understand that BbB reserves the right to amend its Terms and Conditions.', detail: 'I understand that BbB may update its Terms and Conditions from time to time. Continued participation constitutes acceptance of any revised terms.', required: true },
    { label: 'I understand BbB\'s liability limitations.', detail: 'I acknowledge that BbB, its volunteers, tutors, and administrators will take reasonable care in the conduct of all BbB programmes and activities. However, to the fullest extent permitted by law, BbB shall not be liable for any loss or damage arising from participation in BbB programmes, save that nothing in this form excludes or limits BbB’s liability for death or personal injury caused by negligence, or for any other liability that cannot be excluded or limited under Singapore law.', required: true },
  ]},
  { id: 'B', title: 'Conduct and Participation', items: [
    { label: 'I have read and accept BbB\'s Code of Conduct.', detail: 'I agree to ensure my child understands and complies with the Code of Conduct. I understand that breaches may result in disciplinary action, including suspension or removal from the Programme.', required: true },
    { label: 'I understand BbB\'s attendance expectations.', detail: 'I understand that my child is expected to attend all scheduled sessions punctually. I will notify BbB if my child is unable to attend. Repeated unexplained absences may result in my child\'s place being offered to another student.', required: true },
    { label: 'I accept BbB\'s right to remove my child from the Programme if necessary.', detail: 'I understand that BbB reserves the right to suspend or permanently remove my child for serious or repeated breaches of the Code of Conduct.', required: true },
  ]},
  { id: 'C', title: 'Safety and Medical', items: [
    { label: 'I authorise BbB to seek emergency medical treatment on my child\'s behalf if necessary.', detail: 'In the event of a medical emergency during a BbB session or activity, I authorise BbB tutors and administrators to consent to emergency medical treatment for my child where I (or my designated emergency contact) cannot be reached after reasonable attempts. I understand that BbB will make all reasonable efforts to contact me before exercising this authority, and that any costs of emergency medical treatment shall be my responsibility.', required: true },
    { label: 'I confirm I have disclosed all relevant medical information.', detail: 'I confirm that I have disclosed any known medical conditions, allergies, or special needs. Failure to disclose may affect BbB\'s ability to respond appropriately in an emergency.', required: true },
    { label: 'I understand BbB\'s supervision scope.', detail: 'BbB\'s duty of care begins at the scheduled start time of each session and ends at the scheduled end time. BbB is not responsible for my child\'s safety during travel to or from the venue.', required: true },
  ]},
  { id: 'D', title: 'Photography and Media', items: [
    { label: 'I consent to my child being photographed during BbB sessions.', detail: 'I consent to Bit by Bit Coding and/or the session venue taking photographs and videos of my child for use on BbB\'s social media, website, and marketing materials. I may request pre-publication review of any photos featuring my child.', required: false },
  ]},
  { id: 'E', title: 'Personal Data', items: [
    { label: 'I consent to BbB collecting and using my child\'s personal data as described.', detail: 'I consent to Bit by Bit Coding collecting, using, and storing the personal data provided for programme administration, safety, communication, and impact reporting. I understand that BbB may share relevant personal data with its supporting bodies (including NVPC, Temasek Foundation, Tote Board, SGPO and *SCAPE) for funding and impact reporting purposes, and with the relevant Singapore authorities where required for safeguarding or by law. Personal data will be retained for the duration of my child’s participation and for a reasonable period thereafter in accordance with BbB\'s Privacy Policy and Singapore\'s Personal Data Protection Act 2012.', required: true },
    { label: 'I consent to receiving programme-related communications from BbB.', detail: 'I consent to BbB contacting me via email and/or phone for programme updates, scheduling changes, and related communications. I may opt out at any time by contacting info@bbbcoding.org.', required: false },
  ]},
];

const contents: ContentsEntry[] = [
  ['consent-a', 'A. Terms and Conditions'],
  ['consent-b', 'B. Conduct and Participation'],
  ['consent-c', 'C. Safety and Medical'],
  ['consent-d', 'D. Photography and Media'],
  ['consent-e', 'E. Personal Data'],
];

export function ConsentPage() {
  return (
    <LegalPage
      label="Legal Documents"
      title="Parent / Guardian Consent"
      lead="To be completed by a parent or legal guardian for all participants under 18 years of age."
      contents={contents}
      footnote={<p className="!mb-0">&copy; {new Date().getFullYear()} Bit by Bit Coding. Opening the doors of coding education for all youth, bit by bit.</p>}
    >
      <Note>
        <p className="!mb-1 font-bold">For Reference Only</p>
        <p>
          This page is a reference copy of BbB's consent form. The digital version is embedded in BbB's registration form at <a href="https://bitbybitcoding.github.io">bitbybitcoding.github.io</a>. All boxes must be checked before registration can be accepted.
        </p>
      </Note>

      <div className="mt-10">
        {sections.map((section) => (
          <section
            key={section.id}
            id={`consent-${section.id.toLowerCase()}`}
            aria-labelledby={`consent-${section.id.toLowerCase()}-title`}
            className="scroll-mt-24 pt-10 first:pt-0"
          >
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 sm:flex-row-reverse sm:justify-end">
              <p className="!mb-0 type-small muted">Section {section.id}</p>
              <h2 id={`consent-${section.id.toLowerCase()}-title`} className="font-display font-semibold text-[1.625rem] leading-tight">
                {section.title}
              </h2>
            </div>

            <ul className="mb-5">
              {section.items.map((item) => (
                <li key={item.label} className="flex gap-3 sm:gap-4 border-t border-ink-black/15 py-4">
                  <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 border-2 border-primary" />
                  <div>
                    <p className="!mb-1 font-bold">
                      {item.label}
                      {!item.required && <span className="ml-2 bg-bit-green px-1.5 type-small font-normal">Optional</span>}
                    </p>
                    <p className="!mb-0 muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            {section.id === 'D' && (
              <Note>
                <p className="type-small">
                  ✦ This item is optional. If you do not consent, your child will still be welcome to participate fully in all sessions. Please note that the session venue may also take photographs for their own use. If you do not consent to any photography, please notify BbB separately at <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>.
                </p>
              </Note>
            )}
            {section.id === 'E' && (
              <Note>
                <p className="type-small">
                  ✦ The communications consent item is optional. Essential programme communications (e.g. safety notices, urgent scheduling changes) may still be sent regardless of preference.
                </p>
              </Note>
            )}
          </section>
        ))}
      </div>

      <p className="mt-10">
              Questions? Contact us at{' '}
              <a href="mailto:info@bbbcoding.org">info@bbbcoding.org</a>
              {' '}or on Instagram{' '}
              <a href="https://instagram.com/bbbcoding" target="_blank" rel="noopener noreferrer">@bbbcoding</a>.
            </p>
    </LegalPage>
  );
}
