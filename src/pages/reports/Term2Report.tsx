import type { CSSProperties } from 'react';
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
import { UnitColumns } from '../../components/report/UnitColumns';
import { UnitRows } from '../../components/report/UnitRows';
import { Container, Photo } from '../../components/ui';
import { findReport } from '../../data/reports';
import * as data from '../../data/reports/term2';
import { useInView } from '../../lib/useInView';
import { cn } from '../../lib/utils';
import { Term2Figure } from './Term2Figure';

const report = findReport('term-2')!;

const chapters = [
  { id: 'glance', label: 'At a glance' },
  { id: 'learned', label: 'What we learned' },
  { id: 'attendance', label: 'Who stayed' },
  { id: 'saturdays', label: 'Each Saturday' },
  { id: 'outcomes', label: 'Where 26 ended up' },
  { id: 'who', label: 'Who applied' },
  { id: 'start', label: 'What they knew and want' },
  { id: 'income', label: 'Household income' },
  { id: 'survey', label: 'What seven told us' },
  { id: 'pace', label: 'Lesson pace' },
  { id: 'challenge', label: 'The Grand Challenge' },
  { id: 'costs', label: 'What it cost' },
  { id: 'fits', label: 'Where Term 2 fits' },
  { id: 'changes', label: 'What we would change' },
  { id: 'counted', label: 'How we counted' },
];

const learned = [
  { title: 'The first six weeks decide who stays', text: 'Seven students left during the term, and six of them had gone by 22 August. Of the 11 who came after that date, ten finished.' },
  { title: 'Everyone who answered our survey felt more confident', text: 'That is seven students out of seven. It is what they told us, and we did not test their skills.' },
  { title: 'The same number were on lower-income schemes', text: 'Six of 26 applicants were on MOE financial assistance or held a CHAS card, the same as in Term 1. Bursaries fell from 8 to 1.' },
  { title: 'We lost our gender balance', text: 'Eight of 26 applicants were women, down from 14 of 26 in Term 1.' },
];

const outcomeSwatches = [noSwatch, 'bg-primary-fixed-dim', 'bg-tertiary-fixed-dim', 'bg-ink-black', 'bg-bit-teal'];

const projects = [
  { award: 'Best Project', name: 'Pathfinder', text: 'Finds a walking route that balances distance with shade and heat, using Dijkstra’s algorithm. It runs on sample data.' },
  { award: 'Peer Choice', name: 'Math Tutor', text: 'Solves simple linear equations step by step to help students who find maths hard. It can tell when an equation has no solution or endless solutions.' },
];

const maxFast = Math.max(...data.lessonPace.map((l) => l.fast));
const maxRight = Math.max(...data.lessonPace.map((l) => l.replies - l.fast - l.slow));
/** The two lessons that most students found fast. */
const hard = (fast: number) => fast === maxFast;

/**
 * Thirteen lessons, one square per rating. "Just right" ends and "fast" begins on the same line in every
 * row, so the slow and fast squares can be compared down the page.
 */
function Pace() {
  const { ref, animates, seen } = useInView<HTMLDivElement>(true, 0.15);
  const square = 'cut-square w-3 h-3 sm:w-4 sm:h-4';
  const landing = (i: number) => ({
    className: animates ? (seen ? 'square-drop' : 'invisible print:visible') : undefined,
    style: animates && seen ? { animationDelay: `${i * 22}ms` } : undefined,
  });
  const run = (n: number, swatch: string, row: number) =>
    Array.from({ length: n }, (_, i) => {
      const l = landing(row * 2 + i);
      return <span key={i} className={cn(square, swatch, l.className)} style={l.style} />;
    });
  const cols = 'grid grid-cols-[0.75rem_auto_1fr] sm:grid-cols-[1rem_auto_1fr] md:grid-cols-[15rem_1rem_auto_1fr] items-center gap-x-1.5 sm:gap-x-2';
  // As wide as the longest run of each kind, so the dividing line is straight
  const rightWidth = 'flex justify-end gap-[3px] w-[calc(var(--right)*0.9375rem)] sm:w-[calc(var(--right)*1.1875rem)]';
  return (
    <div ref={ref} data-units="" style={{ '--right': maxRight } as CSSProperties}>
      <div aria-hidden="true" className={cn(cols, 'type-small muted pb-2 px-2')}>
        <span className="max-md:hidden">Lesson</span>
        <span />
        <span className="text-right pr-2">Just right</span>
        <span className="pl-2">Fast or too fast</span>
      </div>
      <ul>
        {data.lessonPace.map((l, row) => {
          const right = l.replies - l.fast - l.slow;
          return (
            <li key={l.lesson} className={cn('border-t border-ink-black/15 px-2 py-2', hard(l.fast) && 'bg-bit-green')}>
              <div className={cols}>
                <p className={cn('type-small col-span-full md:col-span-1', hard(l.fast) && 'font-bold')}>
                  {l.lesson}
                  <span className="sr-only">
                    : {right} just right, {l.fast} fast or too fast, {l.slow} slow, of {l.replies} ratings
                  </span>
                </p>
                <span aria-hidden="true" className="flex">
                  {run(l.slow, noSwatch, row)}
                </span>
                <span aria-hidden="true" className={cn(rightWidth, 'border-r-2 border-ink-black pr-2 box-content py-1')}>
                  {run(right, hard(l.fast) ? 'bg-ink-black/35' : 'bg-primary-fixed-dim', row)}
                </span>
                <span aria-hidden="true" className="flex items-center gap-[3px] pl-0.5">
                  {run(l.fast, 'bg-primary', row + right)}
                  <span className="type-small ml-auto whitespace-nowrap tabular-nums font-bold">
                    {l.fast} of {l.replies}
                  </span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const saturdayBins = data.saturdays.map((s, i) => {
  const [day] = s.date.split(' ');
  return { label: s.date, short: day, value: s.students, swatch: i < data.tasterWeeks ? 'bg-primary-fixed-dim' : 'bg-bit-teal' };
});
const busiest = Math.max(...data.saturdays.map((s) => s.students));

export function Term2Report() {
  return (
    <div>
      <ReportCover
        report={report}
        legend={
          <Legend
            items={[
              { name: 'The ten who finished', swatch: 'bg-bit-green' },
              { name: 'Visits by others', swatch: 'bg-white' },
            ]}
          />
        }
      />
      <ReportBar title="Term 2" chapters={chapters} />

      <Chapter
        id="glance"
        title="Term 2 at a glance"
        lead="Bit by Bit Coding teaches young people in Singapore to code, free of charge. Term 2 was a 16-week Python course held on Saturdays at the Ismaili CIVIC Community Space in Geylang and taught by volunteers."
      >
        <Figures
          items={[
            { value: data.applicants, label: 'people applied' },
            { value: data.came, label: 'came at least once' },
            { value: 11, label: 'were still coming after 22 August' },
            { value: data.finished, label: 'finished' },
          ]}
        />
        <p className="type-body mt-10 max-w-[65ch]">
          A student finished if they came to more than half of the 12 main classes and to the showcase on 24 October. Six
          students also met the stricter promise made at sign-up, to attend 9 of the 12.
        </p>
      </Chapter>

      <Chapter id="learned" tone="tint">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="type-section lg:col-span-4 lg:sticky lg:top-36 lg:self-start">What we learned</h2>
          <ul className="lg:col-span-7 lg:col-start-6">
            {learned.map((item) => (
              <li key={item.title} className="border-t border-ink-black/20 py-7 first:border-t-0 first:pt-0">
                <h3 className="type-quote max-w-[26ch]">{item.title}</h3>
                <p className="type-body mt-3 max-w-[58ch]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 grid gap-10 border-t border-ink-black/20 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="type-item">Three groups, three sizes</h3>
            <p className="type-body mt-3 max-w-[44ch]">
              The numbers in this report describe different groups. We always say which one we mean. In groups this small,
              one person can move a percentage by several points, so we mostly give counts.
            </p>
          </div>
          <UnitRows
            className="lg:col-span-7 lg:col-start-6"
            size="w-4 h-4"
            showParts={false}
            rows={[
              { label: `${data.applicants} applicants`, parts: [{ value: data.applicants, name: 'applicants', swatch: 'bg-primary-fixed-dim' }] },
              { label: `${data.came} students who came`, parts: [{ value: data.came, name: 'students', swatch: 'bg-bit-teal' }] },
              { label: `${data.survey.replies} who answered the survey`, parts: [{ value: data.survey.replies, name: 'replies', swatch: 'bg-primary' }] },
            ]}
          />
        </div>
      </Chapter>

      <section id="attendance" className="scroll-mt-32 bg-primary text-white on-dark pt-16 md:pt-24 pb-8 print:bg-white print:text-ink-black">
        <Container>
          <h2 className="type-section max-w-[22ch]">After week six, almost everyone stayed</h2>
          <p className="type-body muted mt-4 max-w-[62ch]">
            On an average Saturday, {data.averageInClass} students were in the room. Over the term they made{' '}
            {data.visits} visits, which adds up to {data.hours} hours of class time.
          </p>
        </Container>
        <div className="mt-6">
          <Term2Figure />
        </div>
      </section>

      <Chapter id="saturdays" title="Students in class each Saturday" tone="white">
        <Chart
          legend={[
            { name: 'Taster', swatch: 'bg-primary-fixed-dim' },
            { name: 'Main classes, including the showcase', swatch: 'bg-bit-teal' },
          ]}
          caption={`From the class register. One square is one student; ${data.visits} visits over ${data.saturdays.length} Saturdays.`}
        >
          <div className="grid gap-10 md:grid-cols-[4fr_12fr] md:gap-6">
            <div className="max-md:max-w-[12rem]">
              <UnitColumns label="Students in each taster class" bins={saturdayBins.slice(0, data.tasterWeeks)} max={busiest} showValues />
              <p className="type-small mt-2">18 July to 8 August</p>
            </div>
            <div>
              <UnitColumns label="Students in each main class" bins={saturdayBins.slice(data.tasterWeeks)} max={busiest} showValues />
              <p className="type-small mt-2">15 August to 31 October</p>
            </div>
          </div>
        </Chart>
      </Chapter>

      <Chapter id="outcomes" title="Where the 26 applicants ended up">
        <Chart caption="One square for each of the 26 applicants.">
          <UnitRows
            size="w-5 h-5 sm:w-7 sm:h-7"
            rows={[
              {
                label: `${data.applicants} applicants`,
                parts: data.outcomes.map((o, i) => ({ value: o.count, name: o.label.toLowerCase(), swatch: outcomeSwatches[i] })),
              },
            ]}
          />
        </Chart>
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
          <Photo
            src="/assets/term2_jul18_class_lecture.webp"
            alt="The first Term 2 class on 18 July, seen from the back: students at computers facing a tutor and a screen"
            width={1600}
            height={1200}
            cut="b"
            className="lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <h3 className="type-item">The taster</h3>
            <p className="type-body mt-3">
              We added four gentler weeks at the start after Term 1 students asked for a slower pace. Fourteen students came to at
              least one taster class, and nine of them finished. Of the three who joined later, one did.
            </p>
            <h3 className="type-item mt-8">The bigger loss</h3>
            <p className="type-body mt-3">
              Nine applicants never came to a class, more than left during the whole term. We do not know why, because we did
              not ask them. Term 1 attendance was not recorded in a way that lets us compare.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="who" title="A younger group, with fewer women" tone="tint">
        <div className="grid gap-14 lg:grid-cols-12">
          <Chart
            className="lg:col-span-7"
            title="Age on 1 August 2026"
            legend={[
              { name: 'Ages 13 to 18', swatch: 'bg-primary' },
              { name: 'Younger or older', swatch: 'bg-primary-fixed-dim' },
            ]}
            caption="One square per applicant, 23 shown. We left out one birth year that looks like a typing error and two adults who did not take part."
          >
            <UnitColumns
              showValues
              label="Ages of 23 Term 2 applicants"
              bins={data.ages.map((a) => ({
                label: a.label,
                short: a.label === '12 and under' ? '≤12' : a.label,
                value: a.count,
                swatch: ['13', '14', '15', '16', '17', '18'].includes(a.label) ? 'bg-primary' : 'bg-primary-fixed-dim',
              }))}
            />
          </Chart>
          <div className="type-body flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
            <p className="type-quote">16 of 23 were 15 or younger</p>
            <p>The average age was {data.averageAge}, against 17 in Term 1.</p>
            <p>Secondary school students made up 15 of the 26 applicants, compared with 6 of 33 in Term 1.</p>
          </div>
        </div>
        <div className="mt-20 grid gap-14 border-t border-ink-black/20 pt-12 lg:grid-cols-12">
          <Chart
            className="lg:col-span-7"
            title="Compared with Term 1"
            legend={[
              { name: 'Women', swatch: 'bg-primary' },
              { name: 'Others', swatch: 'bg-primary-fixed-dim' },
            ]}
            caption="Term 1 comes from 26 people who answered a survey before that term; Term 2 from all 26 applicants. The Term 1 figure is corrected from our first report."
          >
            <UnitRows
              showParts={false}
              rows={(['term1', 'term2'] as const).map((t) => ({
                label: `${t === 'term1' ? 'Term 1' : 'Term 2'}: ${data.women[t].count} of ${data.women[t].of} were women`,
                parts: [
                  { value: data.women[t].count, name: 'women', swatch: 'bg-primary' },
                  { value: data.women[t].of - data.women[t].count, name: 'others', swatch: 'bg-primary-fixed-dim' },
                ],
              }))}
            />
          </Chart>
          <div className="type-body flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
            <h3 className="type-item">Who we did not reach</h3>
            <p>
              Sixteen of the 26 applicants were Chinese. Reaching more Malay students was one of our aims for this term, and Malay
              applicants did not increase.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="start" title="What they already knew, and what they want next" tone="white">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Chart
              legend={[
                { name: 'Never programmed', swatch: 'bg-primary' },
                { name: 'Had programmed', swatch: 'bg-primary-fixed-dim' },
              ]}
              caption="26 applicants, from the sign-up form."
            >
              <UnitRows
                size="w-4 h-4"
                showParts={false}
                rows={[
                  {
                    label: '15 of 26 had never programmed',
                    parts: [
                      { value: 15, name: 'never programmed', swatch: 'bg-primary' },
                      { value: 11, name: 'had programmed', swatch: 'bg-primary-fixed-dim' },
                    ],
                  },
                ]}
              />
            </Chart>
            <p className="type-body mt-6 max-w-[52ch]">Ten of the other 11 had used Python, and most rated their own skill at 5 out of 10 or lower.</p>
            <figure className="mt-8 border-t border-ink-black/15 pt-5">
              <blockquote>
                <p className="type-quote max-w-[30ch]">“I tried learning python myself, but I could not understand the difference between len and if.”</p>
              </blockquote>
              <figcaption className="type-small muted mt-3">Term 2 applicant</figcaption>
            </figure>
          </div>
          <Chart
            className="lg:col-span-5 lg:col-start-8"
            title="What else they want to learn"
            caption="Of 26 applicants, who could tick as many courses as they liked. These show interest and are not enrolments."
          >
            <BarRows max={data.applicants} rows={data.learnNext.map((l) => ({ label: l.label, value: l.count, display: `${l.count} of 26` }))} />
          </Chart>
        </div>
      </Chapter>

      <Chapter
        id="income"
        title="Most families report income at or below the national median"
        lead="Of the 25 applicants who told us their household income, 18 were at or below $12,446 a month. That was Singapore’s median household income in 2025, so nationally about half of households fall below it."
      >
        <div className="grid gap-14 lg:grid-cols-12">
          <Chart
            className="lg:col-span-7"
            title="Monthly household income"
            legend={[
              { name: 'At or below the median', swatch: 'bg-primary' },
              { name: 'Above it', swatch: 'bg-primary-fixed-dim' },
            ]}
            caption="25 applicants. Families estimated their own income and may have left out employer CPF, which the national figure includes, so the gap may be smaller than it looks."
          >
            <BarRows rows={data.income.map((b, i) => ({ label: b.label, value: b.count, swatch: i < 4 ? 'bg-primary' : 'bg-primary-fixed-dim' }))} />
          </Chart>
          <div className="type-body flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
            <h3 className="type-item">Not every sign points the same way</h3>
            <p>
              Nine of 26 applicants live in a condominium or landed home. That is more than the 23% of households nationally. We
              do not claim the group is poorer than Singapore as a whole.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-14 border-t border-ink-black/15 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="type-item mb-4">Assistance schemes</h3>
            <ReportTable
              caption="Applicants on assistance schemes, Term 1 and Term 2, of 26 each"
              head={['Of 26 applicants each term', 'Term 1', 'Term 2']}
              rows={data.schemes.map((s) => [s.label, s.term1, s.term2])}
            />
            <p className="type-small muted mt-4 max-w-[60ch]">
              Some are on more than one. The drop is in bursaries, which mostly go to older students. Term 1 figures are
              corrected from our first report.
            </p>
          </div>
          <div className="type-body flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
            <h3 className="type-item">What partner referrals changed</h3>
            <p>
              From 31 July our form asked applicants whether Ismaili CIVIC or another partner had referred them.{' '}
              Seven of the last nine applicants were referred.
            </p>
            <p>
              A larger share of them were women than of the other applicants, but the referrals did not bring in students on
              assistance schemes. To reach more lower-income families, we need partners who already work with them.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter
        id="survey"
        title="What seven students told us"
        lead="We asked every student for feedback and seven replied. Ten finished, so we heard from most of them at best. Students who left early are probably missing, and they may have had a harder time."
        tone="tint"
      >
        <Chart
          legend={[
            { name: 'Yes', swatch: 'bg-primary' },
            { name: 'No', swatch: noSwatch },
          ]}
          caption="7 replies from Term 2 students. Squares are counts, not the same person followed from row to row."
        >
          <UnitRows
            className="md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-8"
            size="w-6 h-6"
            showParts={false}
            rows={data.surveyQuestions.map((q) => ({
              label: `${q.label}: ${q.count} of ${data.survey.replies}`,
              parts: [
                { value: q.count, name: 'yes', swatch: 'bg-primary' },
                { value: data.survey.replies - q.count, name: 'no', swatch: noSwatch },
              ],
            }))}
          />
        </Chart>

        <div className="mt-20 border-t border-ink-black/20 pt-12">
          <h3 className="type-item mb-4">Average ratings out of 5</h3>
          <ReportTable
            caption="Average ratings out of 5, Term 1 and Term 2"
            head={['Question', 'Term 1 (15 replies)', 'Term 2 (7 replies)']}
            rows={data.ratings.map((r) => [
              r.label,
              `${r.term1.toFixed(1)}${r.replies ? ` (${r.replies.term1} replies)` : ''}`,
              `${r.term2.toFixed(1)}${r.replies ? ` (${r.replies.term2} replies)` : ''}`,
            ])}
          />
          <p className="type-small muted mt-4 max-w-[65ch]">
            The scores went up, but from fewer replies. They do not show that teaching improved. Term 1 figures are corrected
            from our first report.
          </p>
        </div>

        <div className="mt-16 grid gap-6 border-t border-ink-black/20 pt-12 lg:grid-cols-12">
          <h3 className="type-quote max-w-[20ch] lg:col-span-5">Feeling confident and being able to code are different</h3>
          <p className="type-body max-w-[60ch] lg:col-span-6 lg:col-start-7">
            In a 2024 study of 371 first-year programming students in Munich, students often overrated their own answers, and
            confidence was only moderately linked to getting them right. We have measured confidence so far. Next we need to
            measure skill.
          </p>
        </div>
      </Chapter>

      <Chapter
        id="pace"
        title="Most lessons ran at the right pace, but two felt fast"
        lead={`Students rated the pace of 13 lessons from 1 (too slow) to 5 (too fast), where 3 is just right. Of ${data.paceTotals.replies} ratings, ${data.paceTotals.right} were just right, ${data.paceTotals.fast} were fast or too fast, and one was slow.`}
        tone="white"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Chart
            className="lg:col-span-8"
            legend={[
              { name: 'Just right', swatch: 'bg-primary-fixed-dim' },
              { name: 'Fast or too fast', swatch: 'bg-primary' },
              { name: 'Slow', swatch: noSwatch },
            ]}
            caption="One square is one student’s rating, from the 7 who replied. Rows with six squares are lessons that one of them did not rate."
          >
            <Pace />
          </Chart>
          <div className="type-body flex flex-col gap-4 lg:col-span-4 lg:sticky lg:top-36">
            <p className="type-quote">Four of seven found File I/O fast, and four said the same of recursion</p>
            <p>No other lesson had more than two students say so.</p>
          </div>
        </div>
      </Chapter>

      <Chapter id="challenge" title="Two weeks to build something and present it">
        <Photo
          src="/assets/term2_oct24_showcase_presentation.webp"
          alt="The showcase on 24 October, seen from behind: rows of students, parents and judges watching a presenter beside a screen"
          width={1600}
          height={1200}
          cut="c"
          imgClassName="max-h-[34rem]"
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="type-body flex flex-col gap-4 lg:col-span-5">
            <p>
              The term ended with the Grand Challenge, a two-week project on the theme “Code for Tomorrow”. Students worked
              alone or in pairs.
            </p>
            <p>
              They met mentors from industry on the first day, then presented on 24 October to five judges from SMU,
              Cognizant, GovTech, Forensights and Republic Polytechnic. Ms Elysa Chen, MP, was guest of honour.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="type-item">Two of the winning projects</h3>
            <ul className="mt-4">
              {projects.map((p) => (
                <li key={p.name} className="border-t border-ink-black/15 py-5">
                  <p className="type-quote">{p.name}</p>
                  <p className="type-small muted">{p.award}</p>
                  <p className="type-body mt-2 max-w-[52ch]">{p.text}</p>
                </li>
              ))}
            </ul>
            <p className="type-small muted">A second project shared the Peer Choice award. We leave out names and links to protect students’ privacy.</p>
          </div>
        </div>
        <Quotes
          className="mt-20 border-t border-ink-black/15 pt-14"
          quotes={[
            { text: 'I used to only be able to print and now i can print but better.', by: 'Term 2 student' },
            { text: 'encouraging tchers and they all around my age so they are all relatable to HAHA', by: 'Term 2 student' },
            { text: 'I want to build something with the knowledge I gained', by: 'Term 2 student' },
          ]}
        />
      </Chapter>

      <Chapter id="costs" title="What it cost" tone="tint">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-display font-semibold text-primary leading-none text-[clamp(4rem,2rem+8vw,8rem)]">S$3.12</p>
            <p className="type-lead mt-4 max-w-[32ch]">for each hour a student spent in class</p>
            <div className="type-body mt-6 flex max-w-[50ch] flex-col gap-4">
              <p>
                We spent S${data.spendingTotal.toLocaleString('en-SG', { minimumFractionDigits: 2 })} on Term 2 and charged students
                nothing. That comes to about S$122 for each student who finished.
              </p>
              <p>It does not count our volunteers’ time or the room, which Ismaili CIVIC let us use.</p>
            </div>
          </div>
          <Chart
            className="lg:col-span-6 lg:col-start-7"
            title="What we spent"
            caption="Spending on Term 2, in Singapore dollars. Extension cords include S$77 for three more bought just before Term 3, because we had run short."
          >
            <BarRows rows={data.spending.map((s) => ({ label: s.label, value: s.amount, display: `S$${s.amount.toFixed(2)}` }))} />
          </Chart>
        </div>
      </Chapter>

      <Chapter
        id="fits"
        title="Where Term 2 fits"
        lead="Free coding programmes in Singapore tend to be short introductions, and longer courses usually cost money. Term 2 offered 48 hours for free."
        tone="white"
      >
        <ReportTable caption="Term 2 beside other Python courses" head={['Programme', 'Open to', 'Hours', 'Fee']} rows={data.programmesCompared} />
        <p className="type-small muted mt-4 max-w-[70ch]">
          Hours and fees are as published on each provider’s website when we checked in December 2026. Code in the Community’s
          page may be out of date.
        </p>
        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h3 className="type-item">Who taught</h3>
            <p className="type-body mt-3 max-w-[50ch]">
              We draw on a pool of 24 volunteer tutors, and none of them are paid. The course covered Python basics, data
              structures, functions, files, recursion, searching and sorting, object-oriented programming and data
              representation.
            </p>
          </div>
          <Photo
            src="/assets/term2_aug22_class_wide.webp"
            alt="A Term 2 class on 22 August: students on high stools around tables with laptops, mostly seen from behind, and a tutor standing beside them"
            width={1600}
            height={1200}
            cut="a"
            className="lg:col-span-7"
          />
        </div>
      </Chapter>

      <Chapter id="changes" title="What went wrong, and what we propose to change">
        <ReportTable caption="What happened, the proposed change and how we will know" head={['What happened', 'Proposed change', 'How we will know']} rows={data.changes} />
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div className="border-t border-ink-black/15 pt-5">
            <h3 className="type-item">Other things students asked for</h3>
            <p className="type-body mt-3 max-w-[55ch]">
              Suggestions included shorter classes and more topics, and the cost of getting to class came up. Of the four who
              told us what made practice hard, three said they were short of time.
            </p>
          </div>
          <div className="border-t border-ink-black/15 pt-5">
            <h3 className="type-item">What we still do not know</h3>
            <p className="type-body mt-3 max-w-[55ch]">
              Six of seven students said they want to keep learning with us. That is what they intend, and we have not yet
              reported how many came back for Term 3. We also do not know why nine applicants never came, or how much Python
              the ten who finished can now write on their own.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="counted" title="How we counted" tone="white">
        <div className="bg-tint cut-a mb-10 p-6 sm:p-8">
          <h3 className="type-item">Term 1 comparisons use corrected figures</h3>
          <p className="type-body mt-3 max-w-[70ch]">
            We went back to the Term 1 data and found mistakes, so some numbers here differ from the first version of this
            report. Term 1 had 14 of 26 women, not 14 of 27. It rated explanations 4.2, not 4.1, and ease for first-time
            coders 3.7, not 4.1. The same number of applicants as in Term 1, 6 of 26, were on MOE financial assistance or a
            CHAS card, so we no longer say there were more.
          </p>
        </div>
        <HowWeCounted
          items={[
            { term: 'Applicants', text: 'The registration form holds 27 rows from 10 May to 14 September 2026. One is blank, leaving 26. Two are adults who did not take part. Without them, 16 of 23 families are at or below the median income, and 6 of 24 applicants are on a scheme.' },
            { term: 'Attendance', text: 'Counted from the class register, which lists 25 students over 16 Saturdays. Each class ran for three hours.' },
            { term: 'Feedback', text: 'Seven replies came in between 31 October and 16 November 2026. We did not use the question on completing the term, because most replies left it blank.' },
            { term: 'Term 1', text: 'Figures come from our Term 1 data, as corrected. We do not compare completion, because Term 1 counted survey replies and Term 2 counts attendance.' },
            { term: 'Spending and winners', text: 'From Bit by Bit Coding’s own records.' },
            { term: 'Privacy', text: 'We did not match applicants, attendance and feedback by person. We grouped answers that could point to one student. Quotes are unedited but may be shortened, with one symbol removed for reading.' },
            {
              term: 'Sources',
              text: (
                <ol className="list-decimal pl-5">
                  <li>Singapore Department of Statistics, Key Household Income Trends 2025: median household market income of $12,446.</li>
                  <li>Singapore Department of Statistics, General Household Survey 2025: 17.9% of households in condominiums and other apartments, 4.7% in landed homes.</li>
                  <li>S. Strickroth, Exploring Students’ Self-Confidence in Their Programming Solutions, ITiCSE 2024.</li>
                  <li>IMDA, Code for Fun for Secondary Schools, imda.gov.sg.</li>
                  <li>Code in the Community, codeinthecommunity.com/about: eight weekly lessons of two hours.</li>
                  <li>Coding Lab, S102 Python 1, codinglab.com.sg.</li>
                </ol>
              ),
            },
          ]}
        />
        <div className="mt-14">
          <h3 className="type-item">Thank you</h3>
          <p className="type-body mt-3 max-w-[65ch]">
            To the students who came back week after week, and to the volunteers who taught them. To Ismaili CIVIC for the
            room, to our judges, mentors and guests, and to BAGUS Together, the Temasek Foundation OSCAR Fund and the Singapore
            Government Partnerships Fund for their support.
          </p>
        </div>
      </Chapter>

      <Container className="py-16 md:py-20">
        <ReportPager slug={report.slug} />
      </Container>
    </div>
  );
}
