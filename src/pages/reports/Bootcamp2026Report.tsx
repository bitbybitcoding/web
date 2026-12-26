import { BarRows } from '../../components/report/BarRows';
import { Chapter } from '../../components/report/Chapter';
import { Chart, Legend } from '../../components/report/Chart';
import { noSwatch } from '../../components/report/colors';
import { Figures } from '../../components/report/Figures';
import { HowWeCounted } from '../../components/report/HowWeCounted';
import { Quotes } from '../../components/report/Quotes';
import { ReportBar } from '../../components/report/ReportBar';
import { ReportCover } from '../../components/report/ReportCover';
import { ReportPager } from '../../components/report/ReportPager';
import { ReportTable } from '../../components/report/ReportTable';
import { UnitRows } from '../../components/report/UnitRows';
import { Container, Photo } from '../../components/ui';
import { findReport } from '../../data/reports';
import * as data from '../../data/reports/bootcamp2026';
import { BootcampFigure } from './BootcampFigure';

const report = findReport('bootcamp-2026')!;
const { survey } = data;
const replied = data.surveyReplies;
const coral = 'bg-tertiary-container';
const fast = data.pace[1].count + data.pace[2].count;
const answers = data.heardOfUs.reduce((sum, h) => sum + h.count, 0);

const chapters = [
  { id: 'glance', label: 'At a glance' },
  { id: 'sorted', label: 'Follow the squares' },
  { id: 'covered', label: 'The three hours' },
  { id: 'worked', label: 'What worked' },
  { id: 'pace', label: 'The pace' },
  { id: 'who', label: 'Who came' },
  { id: 'found', label: 'How they found us' },
  { id: 'there', label: 'Getting there' },
  { id: 'words', label: 'In their words' },
  { id: 'changed', label: 'What we planned to change' },
  { id: 'counted', label: 'How we counted' },
];

const lesson = [
  { title: 'Variables and data types', text: 'How a program holds on to a number or a word.' },
  { title: 'Decisions', text: 'True and false, if and else.' },
  { title: 'Control flow', text: 'Choosing what the program does next.' },
  { title: 'A text adventure game', text: 'Each step was built into one game, with short challenges along the way and tutors moving between desks.' },
];

const outcomes = [
  { label: 'Felt more confident in coding', count: survey.confident, of: replied },
  { label: 'More likely to keep coding', count: survey.explore, of: replied },
  { label: 'Found the short challenges valuable', count: survey.microChallengesValuable, of: replied },
  { label: 'Found the explanations clear', count: survey.explanationsClear, of: replied },
  { label: 'Confident trying a new problem', count: survey.confidentWithNewProblems, of: replied },
  { label: 'First-time coders who found it easy to follow', count: data.easyToFollow.count, of: data.easyToFollow.of },
];

const changes = [
  [`${fast} of ${replied} found the lesson fast or too fast.`, 'Teach less in a first session, split it into two 90-minute sessions if needed, and pause more often to practise.'],
  ['The room was noisy, and the lead tutor was hard to hear.', 'Keep a quiet zone around the lead tutor and ask students to raise a hand for help.'],
  ['Code on the screen was hard to read in places.', 'Use larger text, check the projector, and consider a dark background for code.'],
  [`${data.hardToFind} people had trouble finding the venue or the room.`, 'Send directions with photos beforehand and put someone at the entrance.'],
  ['People asked for an online option, or a longer and more personal session.', 'Consider a hybrid format and a self-paced track beside the main class.'],
];

export function Bootcamp2026Report() {
  return (
    <div>
      <ReportCover
        report={report}
        legend={<Legend items={[{ name: 'Came', swatch: coral }, { name: 'Did not come', swatch: 'shadow-[inset_0_0_0_1.5px_#1a1a1a]' }]} />}
      />
      <ReportBar title="Bootcamp" chapters={chapters} />

      <Chapter id="glance" title={`${data.signedUp} signed up, ${data.came} came, all ${replied} answered`} tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="type-lead mb-8 max-w-[52ch]">
              On Saturday 28 March 2026, from 10am to 1pm, volunteers taught a first Python class at CSM Academy in Aljunied.
              It was our first session, held to find out whether anyone would come.
            </p>
            <Photo
              src="/assets/csm_class_frombackleft_term1.webp"
              alt="The bootcamp room at CSM Academy seen from the back: students at long tables with laptops, facing a tutor and a projected screen"
              width={1600}
              height={1200}
              cut="b"
            />
          </div>
          <Figures
            className="lg:col-span-4 lg:col-start-9 lg:grid-cols-1 [&_dd]:!text-tertiary-container"
            items={[
              { value: data.came, suffix: ` of ${data.signedUp}`, label: 'who signed up came' },
              { value: survey.neverCoded, suffix: ` of ${replied}`, label: 'had never written code' },
              { value: survey.confident, suffix: ` of ${replied}`, label: 'felt more confident afterwards' },
              { value: survey.continue, suffix: ` of ${replied}`, label: 'want to continue with us' },
            ]}
          />
        </div>
      </Chapter>

      <section id="sorted" className="scroll-mt-32 pt-16 md:pt-24 pb-8">
        <Container>
          <h2 className="type-section">{data.signedUp} squares, five questions</h2>
          <p className="type-body muted mt-4 max-w-[62ch]">One square for each person. Keep scrolling and they line up again.</p>
        </Container>
        <div className="mt-6">
          <BootcampFigure />
        </div>
      </section>

      <Chapter id="covered" title="Three hours, ending in a game they built" tone="tint">
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {lesson.map((part, i) => (
            <li key={part.title} className="border-t-2 border-ink-black pt-4">
              <span aria-hidden="true" className="font-display font-semibold text-5xl leading-none text-tertiary-container">{i + 1}</span>
              <h3 className="type-item mt-4">{part.title}</h3>
              <p className="type-body mt-2">{part.text}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter id="worked" title="Everyone left more confident and more likely to carry on" tone="white">
        <Chart
          legend={[{ name: 'Yes', swatch: coral }, { name: 'Not yes', swatch: noSwatch }]}
          caption={`${replied} replies after the class; ease of following was asked of the ${data.easyToFollow.of} first-time coders. Each square is a count of replies.`}
        >
          <UnitRows
            showParts={false}
            size="w-3 h-3 sm:w-5 sm:h-5"
            className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-10"
            rows={outcomes.map((o) => ({
              label: `${o.label}: ${o.count} of ${o.of}`,
              parts: [
                { value: o.count, name: 'yes', swatch: coral },
                { value: o.of - o.count, name: 'not yes', swatch: noSwatch },
              ],
            }))}
          />
        </Chart>
      </Chapter>

      <Chapter id="pace" title="We went too fast" tone="ink">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display font-semibold leading-none whitespace-nowrap text-tertiary-fixed-dim text-[clamp(4rem,2rem+9vw,9rem)]">
              {fast} of {replied}
            </p>
            <p className="type-lead mt-4 max-w-[34ch]">said the lesson was fast or too fast. It was the clearest thing they told us to fix.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Chart caption={`${replied} replies. No one chose slow or too slow.`}>
              <BarRows swatch="bg-tertiary-fixed-dim" rows={data.pace.map((p) => ({ label: p.label, value: p.count }))} />
            </Chart>
            <p className="type-body mt-10 max-w-[56ch]">
              Three hours held variables, data types, decisions, true and false, control flow and a game. For someone’s first
              time writing code that was too much. {survey.microChallengesValuable} of {replied} still found the short
              challenges valuable, so we put the fault on the amount we taught more than on how we taught it. That is our
              reading; the survey did not ask.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter
        id="who"
        title={`Aged ${data.ageRange.youngest} to ${data.ageRange.oldest}, about half 18 or younger`}
        lead="We teach young people, and adults came too. They were welcome. Our classes are still aimed at youth."
      >
        <div className="grid gap-16 lg:grid-cols-12">
          <Chart
            className="lg:col-span-7"
            title="Monthly household income"
            legend={[{ name: 'Gave an income', swatch: coral }, { name: 'Did not say', swatch: 'bg-tertiary-fixed-dim' }]}
            caption="18 people who answered a survey before class. Reported by them, and too few to describe anyone beyond this room."
          >
            <BarRows swatch={coral} rows={data.income.map((b) => ({ label: b.label === 'Not said' ? 'Did not say' : b.label, value: b.count, swatch: b.label === 'Not said' ? 'bg-tertiary-fixed-dim' : coral }))} />
          </Chart>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="type-quote">
              {data.onAScheme.count} of {data.onAScheme.of} were on an assistance scheme or bursary
            </h3>
            <p className="type-body mt-4">
              These include CHAS cards and higher education bursaries. We had no referral partner yet, and no one was asked to
              prove need.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="found" title="Reddit brought most of them" tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Chart className="lg:col-span-6" caption={`${answers} answers. People could choose more than one.`}>
            <BarRows swatch={coral} rows={data.heardOfUs.map((h) => ({ label: h.label, value: h.count }))} />
          </Chart>
          <p className="type-quote max-w-[26ch] lg:col-span-5 lg:col-start-8">
            We paid for no advertising. Most people found us through a post on Reddit.
          </p>
        </div>
      </Chapter>

      <Chapter id="there" title="The time and place suited most. Some things got in the way" tone="tint">
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-3">
          <div className="border-t border-ink-black/20 pt-5">
            <h3 className="type-item">Transport</h3>
            <p className="type-body mt-3">
              {survey.timeAndPlaceSuited} of {replied} said the time and place suited them. {survey.transportCost} of {replied}{' '}
              named the cost of getting there as a barrier. We do not yet help with fares.
            </p>
          </div>
          <div className="border-t border-ink-black/20 pt-5">
            <h3 className="type-item">Finding the room</h3>
            <p className="type-body mt-3">
              CSM Academy is about five minutes from Aljunied MRT, yet {data.hardToFind} people told us the venue or the
              classroom was hard to find.
            </p>
          </div>
          <div className="border-t border-ink-black/20 pt-5">
            <h3 className="type-item">Laptops</h3>
            <p className="type-body mt-3">
              Students bring their own. No one who came named this as a barrier, but we heard that not having a laptop can keep
              someone at home. Our survey cannot count the people who stayed away.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="words" title="In their words">
        <Quotes
          quotes={[
            { text: 'I feel more confident and less intimidated by coding.', by: 'Bootcamp participant' },
            { text: 'I did not know that coding was easy to pick up and I can create my own games.', by: 'Bootcamp participant' },
            { text: 'The tutors are very knowledgeable and can identify our coding mistakes promptly.', by: 'Bootcamp participant' },
            { text: 'After learning the basics I am more excited to try harder challenges.', by: 'Bootcamp participant' },
          ]}
        />
      </Chapter>

      <Chapter
        id="changed"
        title="What we planned to change"
        lead="Written straight after the bootcamp, before our first full term began on 11 April."
        tone="white"
      >
        <ReportTable caption="What people told us after the bootcamp and what we planned" head={['What we heard', 'What we planned']} rows={changes} />
      </Chapter>

      <Chapter id="counted" title="How we counted">
        <HowWeCounted
          items={[
            { term: 'Date', text: '28 March 2026, 10am to 1pm, at CSM Academy, Aljunied.' },
            { term: 'Sign-ups and attendance', text: `${data.signedUp} registered and ${data.came} came.` },
            { term: 'After the class', text: `All ${replied} who came answered. “More confident”, “clear” and similar count the two highest answers or a yes.` },
            { term: 'Before the class', text: 'A survey answered by 18 people, used for income and assistance schemes.' },
            { term: 'Age', text: 'We give only the range. Our two records of ages do not agree in detail.' },
            { term: 'Privacy', text: 'Counts only. No names, and nothing that points to one person.' },
          ]}
        />
      </Chapter>

      <Container className="py-16 md:py-24">
        <ReportPager slug={report.slug} />
      </Container>
    </div>
  );
}
