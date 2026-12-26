import { BarRows } from '../../components/report/BarRows';
import { Chapter } from '../../components/report/Chapter';
import { Chart, Legend } from '../../components/report/Chart';
import { coverTones, groupSwatch, noSwatch } from '../../components/report/colors';
import { Figures } from '../../components/report/Figures';
import { HowWeCounted } from '../../components/report/HowWeCounted';
import { Letter } from '../../components/report/Letter';
import { Quotes } from '../../components/report/Quotes';
import { ReportBar } from '../../components/report/ReportBar';
import { ReportCover } from '../../components/report/ReportCover';
import { ReportPager } from '../../components/report/ReportPager';
import { ReportTable } from '../../components/report/ReportTable';
import { SquareGrid } from '../../components/report/SquareGrid';
import { UnitColumns } from '../../components/report/UnitColumns';
import { UnitRows } from '../../components/report/UnitRows';
import { Container, Photo } from '../../components/ui';
import { findReport } from '../../data/reports';
import { presidentLetter, vicePresidentLetter } from '../../data/reports/letters2026';
import { spending } from '../../data/reports/term2';
import * as data from '../../data/reports/year2026';
import { groupNames, type ClassGroup } from '../../data/attendance';
import { YearFigure } from './YearFigure';

const report = findReport('2026')!;
const stillComing = 'bg-bit-green shadow-[inset_0_0_0_1.5px_#1a1a1a]';
const fills = coverTones[report.cover.tone].fills;

const chapters = [
  { id: 'letters', label: 'Two letters' },
  { id: 'glance', label: 'A year of showing up' },
  { id: 'learned', label: 'What we learned' },
  { id: 'visits', label: 'One class at a time' },
  { id: 'programmes', label: 'Each programme' },
  { id: 'who', label: 'Who came to learn' },
  { id: 'income', label: 'Household income' },
  { id: 'survey', label: 'What 47 people told us' },
  { id: 'words', label: 'In their own words' },
  { id: 'leaving', label: 'Where we lose people' },
  { id: 'challenge', label: 'The Grand Challenge' },
  { id: 'costs', label: 'What it takes to run' },
  { id: 'plan', label: 'What we propose for 2027' },
  { id: 'counted', label: 'How we counted' },
];

const learned = [
  { title: 'Families below the median are finding us', text: 'Of the 52 applicants who told us their household income across three terms, 40 were at or below the national median.' },
  { title: 'Girls came back', text: 'They were 14 of 26 in Term 1, fell to 8 of 26 in Term 2, and are 21 of 38 in Term 3.' },
  { title: 'We lose people early', text: 'In Term 2, nine of 26 applicants never came to a class, and six of the seven who left had gone by week six. Term 3 is thinning in the same way.' },
  { title: 'Students want a next step we do not have yet', text: 'Of 47 people surveyed, 41 want to keep learning with us. So far we have only taught beginner and intermediate Python.' },
];

const projects = [
  { name: 'Save the Turtles', text: 'A game with quizzes that teaches children to recycle. A peer choice winner in Term 1.' },
  { name: 'Pathfinder', text: 'Finds a walking route that balances distance with shade, using Dijkstra’s algorithm. Best project in Term 2.' },
  { name: 'Math Tutor', text: 'Solves simple equations step by step for students who find maths hard. A peer choice winner in Term 2.' },
];

const programmeKeys: ClassGroup[] = ['bootcamp', 'term1', 'partner', 'term2', 'term3'];

/** A marker in a programme's colour. */
const Mark = ({ group }: { group: ClassGroup }) => (
  <span aria-hidden="true" className={`cut-square w-4 h-4 ${groupSwatch[group]}`} />
);

function Programme({ group, title, children }: { group: ClassGroup; title: string; children: React.ReactNode }) {
  return (
    <>
      <h3 className="type-section flex items-baseline gap-3">
        <Mark group={group} />
        <span>{title}</span>
      </h3>
      <div className="type-body mt-5 flex max-w-[60ch] flex-col gap-4">{children}</div>
    </>
  );
}

const Pair = ({ items }: { items: { title: string; children: React.ReactNode }[] }) => (
  <div className="mt-8 grid gap-8 md:grid-cols-2">
    {items.map((item) => (
      <div key={item.title} className="border-t border-ink-black/15 pt-4">
        <h4 className="type-item">{item.title}</h4>
        <div className="type-body mt-2 flex flex-col gap-3">{item.children}</div>
      </div>
    ))}
  </div>
);

export function Year2026Report() {
  return (
    <div>
      <ReportCover
        report={report}
        picture={
          <>
            <SquareGrid rows={data.yearBlock} fills={fills} label={report.cover.label} land className="sm:hidden" />
            <SquareGrid rows={data.yearRow} fills={fills} label={report.cover.label} land className="max-sm:hidden" />
          </>
        }
        legend={
          <Legend
            items={programmeKeys.map((g) => ({ name: groupNames[g], swatch: groupSwatch[g] }))}
          />
        }
      />
      <ReportBar title="2026 report" chapters={chapters} />

      <Chapter id="letters" title="Two letters from our founders" tone="white">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 items-start">
          <Letter
            name="Hongpeng Wei"
            role="Co-founder and President"
            photo="/assets/hongpeng_profile.webp"
            width={800}
            height={1000}
            excerpt="We didn’t know if we would succeed"
            paragraphs={presidentLetter}
          />
          <Letter
            name="Brian Lim"
            role="Co-founder and Vice-President"
            photo="/assets/brian_profile.webp"
            width={750}
            height={1000}
            excerpt="I didn’t actually think we would get far."
            paragraphs={vicePresidentLetter}
          />
        </div>
      </Chapter>

      <Chapter
        id="glance"
        title="A year of showing up"
        lead="Bit by Bit Coding teaches young people in Singapore to code, for free. We started in January 2026. By 20 December, volunteers had taught a bootcamp, two full terms, two partner sessions and the first five weeks of a third term."
      >
        <Figures items={data.headline} />
      </Chapter>

      <Chapter id="learned" tone="tint">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="type-section lg:col-span-4 lg:sticky lg:top-36 lg:self-start">What we learned</h2>
          <ul className="lg:col-span-7 lg:col-start-6">
            {learned.map((item) => (
              <li key={item.title} className="border-t border-ink-black/20 py-7 first:border-t-0 first:pt-0">
                <h3 className="type-quote max-w-[24ch]">{item.title}</h3>
                <p className="type-body mt-3 max-w-[58ch]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Chapter>

      <section id="visits" className="scroll-mt-32 pt-16 md:pt-24 pb-8">
        <Container>
          <h2 className="type-section">The year, one class at a time</h2>
          <p className="type-body muted mt-4 max-w-[62ch]">Each square is one person in class that week. Keep scrolling and they sort themselves.</p>
        </Container>
        <div className="mt-6">
          <YearFigure />
        </div>
        <Container className="mt-12">
          <ReportTable
            caption="Programmes of 2026"
            head={['Programme', 'Dates in 2026', 'Where', 'Signed up', 'Came', 'Visits']}
            rows={data.programmes.map((p) => [p.name, p.dates, p.where, p.signedUp, p.came, p.visits])}
          />
          <p className="type-small muted mt-4 max-w-[70ch]">
            We have no register for the last class of Term 1, so that term’s total is a little low. The partner sessions are
            shown together, without sign-ups.
          </p>
        </Container>
      </section>

      <Chapter id="programmes" title="Each programme" tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <Programme group="bootcamp" title="Twenty strangers came to find out what a variable is">
              <p>
                On 28 March we ran a three-hour bootcamp to test whether anyone wanted this. Twenty-nine people signed up
                and 20 came, aged 14 to 53. Fifteen of them had never written code. By lunch they had each built a small
                text adventure game.
              </p>
            </Programme>
          </div>
          <Photo
            src="/assets/term1_mar28_csm_class_from_back.webp"
            alt="A full room at the March bootcamp, seen from the back, with students coding along to a tutor at the screen"
            width={1600}
            height={1200}
            cut="b"
            className="lg:col-span-6"
          />
        </div>
        <Pair
          items={[
            {
              title: 'What it showed',
              children: (
                <>
                  <p>All 20 said they felt more confident, and all 20 said they were more likely to keep coding. A Reddit post brought most of them in.</p>
                  <p className="type-quote">“I feel more confident and less intimidated by coding.”</p>
                </>
              ),
            },
            {
              title: 'What we got wrong',
              children: <p>We went too fast. Eleven of the 20 said the pace was fast or too fast, because we had squeezed about two lessons into one. That finding shaped everything we changed later.</p>,
            },
          ]}
        />

        <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:items-start">
          <Photo
            src="/assets/scape_class_frombackmiddle_term1.webp"
            alt="A packed Term 1 class at *SCAPE, seen from the back, with tutors leaning in to help"
            width={1600}
            height={1200}
            cut="c"
            className="lg:col-span-5 lg:sticky lg:top-36 order-last lg:order-none"
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <Programme group="term1" title="Twelve Saturdays, from print() to a finished project">
              <p>
                Our first full term went from variables to object-oriented programming, and ended with a project built
                from scratch. Thirty of the 33 who signed up came at least once, and 15 answered our end-of-term survey.
                Twelve of those 15 had never coded before.
              </p>
              <h4 className="type-item mt-3">What students said</h4>
              <p>All 15 felt more confident. Fourteen were more likely to explore coding and 13 wanted to continue. They rated our explanations 4.2 out of 5, and their confidence with a new problem 3.9.</p>
              <h4 className="type-item mt-3">What we changed next</h4>
              <p>First-time coders scored how easy it was to follow at only 3.7. File handling, sorting and object-oriented programming moved too quickly, and Git confused people. So we added a gentle four-week taster to the start of Term 2.</p>
            </Programme>
          </div>
        </div>

        <div className="mt-24 bg-tint cut-a p-6 sm:p-10">
          <Programme group="partner" title="Going to students who would never have found us">
            <p>
              Reddit reaches young people who are already looking for a coding class. In the middle of the year we worked
              with two partners to reach some who were not.
            </p>
          </Programme>
          <Pair
            items={[
              {
                title: 'Club Rainbow, July',
                children: (
                  <>
                    <p>Club Rainbow supports children with chronic illnesses. We ran a bootcamp with a coding game, basic Python and a mini project.</p>
                    <p>Five students answered our survey. All five wanted to continue, and three felt more confident.</p>
                    <p>Club Rainbow’s staff saw more change than our survey did. They told us that “initial self-doubt gave way to vibrant engagement”.</p>
                  </>
                ),
              },
              {
                title: 'ComLink+, September',
                children: (
                  <>
                    <p>We ran a Python session alongside the ComLink+ office in Boon Lay, which works with lower-income families. Very few young people signed up and came.</p>
                    <p>We had assumed that being free and nearby would be enough. It was not. A family may not have the time, or a child may already have decided that coding is for someone else.</p>
                  </>
                ),
              },
            ]}
          />
          <p className="type-quote mt-10 max-w-[34ch]">A free class does not fill itself. Next time, we want to plan it with people families already trust.</p>
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Programme group="term2" title="Fewer people came, and ten of them finished">
              <p>Term 2 ran for 16 weeks, starting with the new taster. Fewer people joined. Our Reddit post came down, and Reddit had been our main way in. 17 of 26 applicants came at least once, and 10 finished the term.</p>
            </Programme>
          </div>
          <Photo
            src="/assets/term2_jul18_class_lecture.webp"
            alt="The first Term 2 class on 18 July, seen from the back: students with laptops facing a tutor and a screen"
            width={1600}
            height={1200}
            cut="a"
            className="lg:col-span-6"
          />
        </div>
        <Pair
          items={[
            { title: 'After week six, people stayed', children: <p>Six of the seven students who left had gone by week six. Of the 11 who came after that, ten finished: they attended more than half the main classes and came to the final showcase.</p> },
            { title: 'Seven replies', children: <p>All seven who answered our survey felt more confident, and rated our explanations 4.9 out of 5. It is a good score from very few people, so we treat it with care.</p> },
          ]}
        />

        <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:items-start">
          <Photo
            src="/assets/term3_nov21_buona_vista_class.webp"
            alt="The first Term 3 class at Buona Vista: students at desks with laptops while tutors teach"
            width={1600}
            height={1200}
            cut="b"
            className="lg:col-span-7 order-last lg:order-none"
          />
          <div className="lg:col-span-5">
            <Programme group="term3" title="Our biggest sign-up, in two places at once">
              <p>Term 3 opened on 21 November at Hub with a Heart in Serangoon and with the Buona Vista Zone D residents’ network. It runs until 13 March 2027. It has 39 sign-ups, up from 26 in Term 2, and 29 have come to class at least once.</p>
            </Programme>
          </div>
        </div>
        <Pair
          items={[
            { title: 'Who joined', children: <p>Thirty of the 38 people who signed up had never programmed. Twenty-one are girls or women.</p> },
            { title: 'What to watch', children: <p>Attendance went from 22 in the first week to 11 in the fifth. The next few weeks decide how this term ends.</p> },
          ]}
        />
      </Chapter>

      <Chapter id="who" title="Who came to learn" lead="Our classes are meant for ages 13 to 22, with no fees, no income test and no experience needed." tone="tint">
        <div className="grid gap-16 lg:grid-cols-12">
          <Chart className="lg:col-span-7" title="Girls and women" legend={[{ name: 'Girls and women', swatch: 'bg-primary' }, { name: 'Others', swatch: 'bg-primary-fixed-dim' }]} caption="Term 1 comes from a survey 26 people answered before class. Terms 2 and 3 come from sign-up forms.">
            <UnitRows
              rows={data.women.map((w) => ({
                label: `${w.term}: ${w.count} of ${w.of}`,
                parts: [
                  { value: w.count, name: 'girls and women', swatch: 'bg-primary' },
                  { value: w.of - w.count, name: 'others', swatch: 'bg-primary-fixed-dim' },
                ],
              }))}
              showParts={false}
            />
          </Chart>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="type-item">New to coding</h3>
            <p className="type-body mt-3">
              {data.newToCoding[0].count} of {data.newToCoding[0].of} applicants in Term 2 had never programmed. In Term 3 it is{' '}
              {data.newToCoding[1].count} of {data.newToCoding[1].of}.
            </p>
          </div>
        </div>

        <Chart
          className="mt-20"
          title="Age when each term began"
          legend={[{ name: 'Ages 13 to 18', swatch: 'bg-primary' }, { name: 'Younger or older', swatch: 'bg-primary-fixed-dim' }]}
          caption="One square per applicant: 33 in Term 1, 23 in Term 2 and 38 in Term 3. For Term 2 we left out two adults who did not take part and one birth year that looks like a typing error."
        >
          <div className="grid gap-10 lg:grid-cols-3">
            {data.ages.map((a) => (
              <div key={a.term}>
                <p className="type-body font-bold">{a.term}</p>
                <p className="type-small mb-3">average age {a.average}</p>
                <UnitColumns
                  label={`Ages in ${a.term}`}
                  max={Math.max(...data.ages.flatMap((t) => t.counts))}
                  bins={data.ageLabels.map((label, i) => ({
                    label,
                    short: label === '12 and under' ? '≤12' : label === '21 and over' ? '21+' : label,
                    value: a.counts[i],
                    swatch: i >= 1 && i <= 6 ? 'bg-primary' : 'bg-primary-fixed-dim',
                  }))}
                />
              </div>
            ))}
          </div>
        </Chart>

        <div className="mt-20 grid gap-10 border-t border-ink-black/20 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="type-quote">Who we are missing</h3>
            <p className="type-body mt-4 max-w-[50ch]">
              Of the 68 students who told us their ethnicity, 50 were Chinese, 12 were Indian and two were Malay. We said
              after Term 1 that we wanted to reach more Malay students, and we have not done it.
            </p>
          </div>
          <Chart className="lg:col-span-6 lg:col-start-7" caption="68 students across Terms 1 to 3 who told us their ethnicity.">
            <BarRows rows={data.ethnicity.map((e) => ({ label: e.label, value: e.count }))} />
          </Chart>
        </div>
      </Chapter>

      <Chapter
        id="income"
        title="Most families who told us their income are at or below the median"
        lead="Across three terms, 52 applicants shared their household’s monthly income. Forty of them were at or below $12,446, which was Singapore’s median in 2025. By definition, about half of all households are."
        tone="white"
      >
        <div className="grid gap-16 lg:grid-cols-12">
          <Chart
            className="lg:col-span-7"
            title="Monthly household income, Terms 1 to 3"
            legend={[{ name: 'At or below the median', swatch: 'bg-primary' }, { name: 'Above it', swatch: 'bg-primary-fixed-dim' }]}
            caption="52 applicants who gave their household income, reported by students."
          >
            <BarRows rows={data.income.map((b) => ({ label: b.label, value: b.count, swatch: b.atOrBelowMedian ? 'bg-primary' : 'bg-primary-fixed-dim' }))} />
          </Chart>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="type-item">How far to trust this</h3>
            <p className="type-body mt-3">
              We do not claim our students are poorer than Singapore as a whole. In Term 1, 15 of 26 people chose not to
              give their income. Teenagers are often guessing. In Term 2, nine of 26 applicants lived in a condominium or
              landed home. What we can say is that lower-income families are in the room without anyone being asked to
              prove it.
            </p>
          </div>
        </div>
        <div className="mt-16">
          <h3 className="type-item mb-4">Assistance schemes</h3>
          <ReportTable
            caption="People on assistance schemes in each term"
            head={['', 'Term 1', 'Term 2', 'Term 3 so far']}
            rows={data.schemes.map((s) => [s.label, s.term1, s.term2, s.term3])}
          />
          <p className="type-small muted mt-4 max-w-[70ch]">
            Some people are on more than one scheme. Bursaries mostly go to older students, which is why they fell as our
            classes got younger.
          </p>
        </div>
      </Chapter>

      <Chapter id="survey" title="What 47 people told us" lead="We asked for feedback after the bootcamp, Term 1, the Club Rainbow session and Term 2. Each square is one reply.">
        <Chart
          legend={[{ name: 'Yes', swatch: 'bg-primary' }, { name: 'No', swatch: noSwatch }]}
          caption={`${data.survey.replies} replies: ${data.survey.groups.map((r) => `${r.group} ${r.replies}`).join(', ')}. Squares are counts, not the same person followed from row to row.`}
        >
          <UnitRows
            showParts={false}
            rows={data.survey.questions.map((q) => ({
              label: `${q.label}: ${q.count} of ${data.survey.replies}`,
              parts: [
                { value: q.count, name: 'yes', swatch: 'bg-primary' },
                { value: data.survey.replies - q.count, name: 'no', swatch: noSwatch },
              ],
            }))}
          />
        </Chart>
        <Pair
          items={[
            {
              title: 'Confidence is the clearest change',
              children: (
                <>
                  <p>Forty-five of 47 said they felt more confident. Those who did not were at the Club Rainbow session, where students had been signed up by a school or parent.</p>
                  <p>Wanting to code and choosing to be there seem to go together. We should design partner sessions for students who have not chosen yet.</p>
                </>
              ),
            },
            {
              title: 'What these numbers cannot show',
              children: (
                <>
                  <p>Most replies come from people who stayed. Those who left are missing, and they may have had a harder time.</p>
                  <p>We asked people how confident they felt. We did not test what they could write. Feeling able and being able are different things, and we have only measured the first.</p>
                </>
              ),
            },
          ]}
        />
        <div className="mt-12">
          <h3 className="type-item">What gets in the way</h3>
          <p className="type-body mt-2 max-w-[65ch]">
            After Terms 1 and 2, 13 of 22 students said a lack of time made it hard to practise between classes, and six
            said the questions were too tough. Across all four surveys, transport costs came up six times. Some said not
            having a device was a problem for them or a sibling.
          </p>
        </div>
      </Chapter>

      <Chapter id="words" title="In their own words" tone="tint">
        <Quotes quotes={data.quotes} />
      </Chapter>

      <Chapter id="leaving" title="Where we lose people" lead="This is our biggest problem. Each row shows everyone who signed up for a term, and how far they got." tone="white">
        <Chart caption="One square per person who signed up. Our registers were kept differently each term, so the three rows end at different points and cannot be ranked against each other.">
          <UnitRows
            size="w-4 h-4"
            rows={data.dropOff.map((d) => ({
              label: d.term,
              parts: [
                { value: d.never, name: 'never came', swatch: noSwatch },
                { value: d.stopped, name: d.stoppedLabel, swatch: 'bg-primary-fixed-dim' },
                // White would read as "never came", so Term 3 is lime here, as in the printed report
                { value: d.stayed, name: d.stayedLabel, swatch: d.group === 'term3' ? stillComing : groupSwatch[d.group] },
              ],
            }))}
          />
        </Chart>
        <Pair
          items={[
            { title: 'Before the first class', children: <p>In Term 1, three of 33 never came. In each of the two terms since, nine have not. Signing up online costs nothing, and it is easy to forget. We have never asked these people why.</p> },
            { title: 'In the first few weeks', children: <p>Someone who misses a class falls behind, and coming back gets harder. In Term 2 almost everyone who made it past week six finished. The best place to spend our effort is those first six weeks.</p> },
          ]}
        />
      </Chapter>

      <Chapter id="challenge" title="Two weeks to build something for someone else" lead="Every term ends with the Grand Challenge. Students get two weeks to build a Python project for a cause they care about, then present it to people who work in the field." tone="purple">
        <Photo
          src="/assets/term2_oct24_showcase_presentation.webp"
          alt="The Term 2 showcase: a presenter speaks to rows of students, parents and judges, seen from behind"
          width={1600}
          height={1200}
          cut="c"
          imgClassName="max-h-[32rem]"
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="type-item">Three things they made</h3>
            <ul className="mt-4">
              {projects.map((p) => (
                <li key={p.name} className="border-t border-white/30 py-4">
                  <p className="type-quote">{p.name}</p>
                  <p className="type-body mt-1 max-w-[52ch]">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="type-body flex flex-col gap-4">
            <h3 className="type-item">Who came to listen</h3>
            <p>Term 2’s theme was “Code for Tomorrow”. It opened with small-group talks between students and mentors from technology, finance, law and healthcare.</p>
            <p>On 24 October students presented to judges from SMU, Cognizant, GovTech, Forensights and Republic Polytechnic. Ms Elysa Chen, MP, was our guest of honour.</p>
            <p>Across both terms, 13 of 22 students said two weeks was enough. Nine wanted longer.</p>
          </div>
        </div>
      </Chapter>

      <Chapter id="costs" title="What it takes to run">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-display font-semibold text-primary leading-none text-[clamp(4rem,2rem+8vw,8rem)]">24</p>
            <p className="type-lead mt-4 max-w-[36ch]">
              volunteer tutors, none of them paid. They are students, recent graduates and people who work in technology,
              from places including NUS, NTU, VJC, HCI, SP and NYP.
            </p>
          </div>
          <Photo
            src="/assets/scape_class_pannteaching_term1.webp"
            alt="A tutor helps students during a Term 1 class"
            width={1600}
            height={1200}
            cut="a"
            className="lg:col-span-7"
          />
        </div>
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <Chart className="lg:col-span-7" title="What Term 2 cost, S$1,215.09" caption="Spending on Term 2, in Singapore dollars.">
            <BarRows rows={spending.map((s) => ({ label: s.label, value: s.amount, display: `S$${s.amount.toFixed(2)}` }))} />
          </Chart>
          <div className="type-body flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
            <p>That is about S$122 for each student who finished, or S$3.12 for each hour a student spent in class. It includes S$77 for three more extension cords, bought just before Term 3 because we had run short.</p>
            <p>It leaves out two large gifts: our tutors’ time and the rooms our partners let us use. Students paid nothing.</p>
            <p>We raised more than S$8,000 in grants from three organisations during the year. This report does not include accounts for the whole of 2026.</p>
          </div>
        </div>
        <div className="mt-20 border-t border-ink-black/15 pt-10">
          <h3 className="type-item">Thank you</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-2 type-body sm:grid-cols-2 lg:grid-cols-4">
            {data.partners.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </Chapter>

      <Chapter id="plan" title="What we propose to do in 2027" lead="Each change answers something in this report, and each has a number we can check next December." tone="white">
        <ReportTable caption="Plan for 2027" head={['What we saw', 'What we propose', 'How we will know']} rows={data.plan} />
      </Chapter>

      <Chapter id="counted" title="How we counted">
        <HowWeCounted
          items={[
            { term: 'Period', text: 'January to 20 December 2026. Term 3 is still running, so its figures will change.' },
            { term: 'Sign-ups', text: '29 for the bootcamp, and 33, 26 and 39 for Terms 1 to 3. One Term 3 form was sent twice, so we describe 38 people. Partner sessions are not in the total of 127.' },
            { term: 'People who came', text: '96 across the bootcamp and three terms. At least five people came to both the bootcamp and Term 1, so we say “90+”. We matched names on our registers and may have missed some.' },
            { term: 'Visits and hours', text: 'Counted from class registers. Hours assume three-hour classes, and six hours for Club Rainbow. In Term 1 we counted only the classes marked green, which means present.' },
            { term: 'Finished, Term 2', text: 'Came to more than half of the 12 main classes and to the showcase.' },
            { term: 'Surveys', text: '20 replies from the bootcamp, 15 from Term 1, five from Club Rainbow and seven from Term 2. Bootcamp survey results come from our bootcamp report.' },
            { term: 'Income and schemes', text: 'Reported by students. Terms 2 and 3 used a form without “prefer not to say” for income. Term 3 has 16 replies so far, after removing one sent twice.' },
            { term: 'Privacy', text: 'Our figures and quotes leave out names, schools, health details and anything that could point to one student. The two opening messages are personal letters. Quotes are unedited but may be shortened.' },
            { term: 'Where this differs from our Term 1 report', text: 'We went back to the raw data and found mistakes. One person had answered the Term 1 pre-survey twice, so 10 of 26 people were on a scheme, not 11 of 27. First-time coders rated how easy Term 1 was to follow at 3.7 out of 5, not 4.1. Explanations scored 4.2, not 4.1. On the first day of term 26 of the 33 applicants were 18 or younger, not 14. Classes ran in person from 11 April to 27 June.' },
            { term: 'Source', text: 'Median monthly household market income of $12,446: Singapore Department of Statistics, Key Household Income Trends 2025, February 2026. The national figure includes employer CPF contributions, which students may have left out, so the gap may be smaller than it looks.' },
          ]}
        />
      </Chapter>

      <Container className="pb-20">
        <ReportPager slug={report.slug} />
      </Container>
    </div>
  );
}
