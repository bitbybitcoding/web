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
import { BitCount, Container, Photo } from '../../components/ui';
import { sessions } from '../../data/attendance';
import { findReport } from '../../data/reports';
import * as data from '../../data/reports/term1';
import { RatingScale, Term1Figure } from './Term1Figure';

const report = findReport('term-1')!;
const replied = data.surveyReplies;
const asked = data.preSurvey.replies;
const classes = sessions.filter((s) => s.group === 'term1');

const chapters = [
  { id: 'glance', label: 'At a glance' },
  { id: 'sorted', label: 'Follow the squares' },
  { id: 'attendance', label: 'Class by class' },
  { id: 'who', label: 'Who came' },
  { id: 'income', label: 'Income and schemes' },
  { id: 'found', label: 'How they found us' },
  { id: 'learned', label: 'What they learned' },
  { id: 'fast', label: 'Where it was too fast' },
  { id: 'practice', label: 'Practice between classes' },
  { id: 'words', label: 'In their words' },
  { id: 'challenge', label: 'The Grand Challenge' },
  { id: 'changed', label: 'What we planned to change' },
  { id: 'corrected', label: 'Corrections' },
  { id: 'counted', label: 'How we counted' },
];

const changes = [
  ['Lessons felt rushed, above all file handling and object-oriented programming. Some found the Saturday morning start early.', 'Run Term 2 for 16 weeks instead of 12, build in more time to stop and practise, and look again at the start time.'],
  [`${data.practiceBarriers[1].count} of ${replied} found the practice questions too tough.`, 'Offer practice questions at three levels.'],
  [`${data.wantedPdfNotes} of ${replied} would have liked PDF notes as well as the demo notebooks.`, 'Add PDF notes and keep the notebooks as the main material.'],
  ['Setting up GitHub and Codespaces was confusing.', 'Write a step-by-step guide and give setup its own session at the start of term.'],
  ['The Grand Challenge mixed very different skill levels, and it was not clear what a finished project looked like.', 'Limit entry to students who came to lessons, and show sample projects first.'],
];

const corrections = [
  ['The term ran online on Google Colab', 'It ran in person at *SCAPE and WeWork Funan'],
  ['May to July 2026', '11 April to 27 June 2026'],
  [`15 completed the term`, `${data.came} came at least once and ${replied} answered the end survey. We did not measure completion`],
  ['27 answered the survey before class', `${asked}, after removing a duplicate`],
  ['41% were on at least one assistance scheme', `${data.preSurvey.onAScheme} of ${asked}`],
  ['Average age 18.2, with 14 of 33 aged 13 to 18', `Average age ${data.averageAge}, with ${data.eighteenOrYounger} of ${data.signedUp} aged 18 or younger`],
  ['Explanations rated 4.1, and ease for first-time coders 4.1', 'Explanations 4.2, and ease for first-time coders 3.7'],
  ['A breakdown of ethnicity for Term 1', 'Removed. We now publish it only for the year as a whole, in the 2026 report'],
];

export function Term1Report() {
  return (
    <div>
      <ReportCover
        report={report}
        legend={<Legend items={[{ name: 'Came', swatch: 'bg-primary' }, { name: 'Never came', swatch: noSwatch }]} />}
      />
      <ReportBar title="Term 1" chapters={chapters} />

      <Chapter
        id="glance"
        title={`${data.came} of ${data.signedUp} came, and ${data.visits} visits are on the register`}
        lead="Our first full term of Python ran on Saturdays from 11 April to 27 June 2026, in person, free, and taught by volunteers. It went from variables to object-oriented programming and ended with a project of each student’s choosing."
      >
        <Figures
          items={[
            { value: data.came, suffix: ` of ${data.signedUp}`, label: 'who signed up came at least once' },
            { value: data.visits, label: 'visits to class, with one class not recorded' },
            { value: data.survey.neverCoded, suffix: ` of ${replied}`, label: 'who answered at the end were new to coding' },
            { value: data.survey.confident, suffix: ` of ${replied}`, label: 'felt more confident' },
          ]}
        />
      </Chapter>

      <section id="sorted" className="scroll-mt-32 bg-surface pt-4 pb-8">
        <Container>
          <h2 className="type-section">Follow the {data.signedUp} squares</h2>
          <p className="type-body muted mt-4 max-w-[62ch]">One square for each person who signed up. Keep scrolling and they regroup.</p>
        </Container>
        <div className="mt-6">
          <Term1Figure />
        </div>
      </section>

      <Chapter id="attendance" title="Busiest in the second week, thinner by June" tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Chart className="lg:col-span-6" caption="Students in each class, from the registers. There is no register for the twelfth and last class.">
            <BarRows rows={classes.map((s) => ({ label: s.date, value: s.students }))} className="!gap-2.5" />
          </Chart>
          <div className="lg:col-span-5 lg:col-start-8 lg:sticky lg:top-36">
            <Photo
              src="/assets/wework_class_frombackleft_term1.webp"
              alt="A Term 1 class at WeWork Funan seen from the back, with students at laptops facing two screens of code"
              width={1600}
              height={1200}
              cut="b"
            />
            <p className="type-body mt-6 max-w-[46ch]">
              {classes[1].students} people came on {classes[1].date}. By {classes[classes.length - 1].date} there were{' '}
              {classes[classes.length - 1].students}. The registers count who came, and do not say why others did not.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="who" title={`${data.eighteenOrYounger} of ${data.signedUp} applicants were 18 or younger`} lead={`The average age was ${data.averageAge}.`} tone="tint">
        <Chart
          title="Age"
          legend={[{ name: '18 or younger', swatch: 'bg-primary' }, { name: '19 or older', swatch: 'bg-primary-fixed-dim' }]}
          caption={`One square for each of the ${data.signedUp} applicants, from their dates of birth.`}
        >
          <UnitColumns
            label="Ages of applicants"
            className="max-w-3xl"
            bins={data.ages.map((a, i) => ({
              label: a.label,
              short: a.label === '21 and over' ? '21+' : a.label,
              value: a.count,
              swatch: i < 5 ? 'bg-primary' : 'bg-primary-fixed-dim',
            }))}
          />
        </Chart>
        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <Chart className="lg:col-span-6" title="Where they studied" caption={`${data.signedUp} applicants. Other covers university, ITE, homeschooling and those who listed none.`}>
            <BarRows rows={data.schools.map((s) => ({ label: s.label, value: s.count }))} />
          </Chart>
          <Chart
            className="lg:col-span-5 lg:col-start-8"
            title={`${data.preSurvey.womenAndGirls} of ${asked} were women or girls`}
            legend={[{ name: 'Women and girls', swatch: 'bg-primary' }, { name: 'Others', swatch: 'bg-primary-fixed-dim' }]}
            caption={`${asked} people who answered a survey before class.`}
          >
            <UnitRows
              showParts={false}
              size="w-5 h-5"
              rows={[
                {
                  label: 'Survey before class',
                  parts: [
                    { value: data.preSurvey.womenAndGirls, name: 'women and girls', swatch: 'bg-primary' },
                    { value: asked - data.preSurvey.womenAndGirls, name: 'others', swatch: 'bg-primary-fixed-dim' },
                  ],
                },
              ]}
            />
          </Chart>
        </div>
      </Chapter>

      <Chapter
        id="income"
        title="Most did not give an income, so read it with care"
        lead={`${data.incomeNotGiven} of the ${asked} people asked before class chose not to say what their household earns each month.`}
        tone="white"
      >
        <div className="grid gap-16 lg:grid-cols-12">
          <Chart
            className="lg:col-span-7"
            title="Monthly household income"
            legend={[{ name: 'Gave an income', swatch: 'bg-primary' }, { name: 'Did not say', swatch: 'bg-primary-fixed-dim' }]}
            caption={`${asked} people, survey before class. Reported by students, who may be guessing.`}
          >
            <BarRows
              rows={[
                ...data.income.map((b) => ({ label: b.label, value: b.count })),
                { label: 'Did not say', value: data.incomeNotGiven, swatch: 'bg-primary-fixed-dim' },
              ]}
            />
          </Chart>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="type-quote">
              {data.preSurvey.onAScheme} of {asked} were on an assistance scheme or bursary
            </h3>
            <p className="type-body mt-4">
              {data.preSurvey.assistance} were on MOE financial assistance or held a CHAS card, and {data.preSurvey.bursary} held a
              bursary. Some were on both. We do not ask anyone to prove need, and no one was turned away for it.
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="found" title="Reddit was how most heard of us">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <p className="lg:col-span-5">
            <span className="block font-display font-semibold leading-none whitespace-nowrap text-primary text-[clamp(4rem,2rem+9vw,9rem)]">
              {data.heardOfUs[0].count} of {replied}
            </span>
            <span className="type-lead mt-4 block max-w-[28ch]">who answered the end survey had heard of us on Reddit.</span>
          </p>
          <Chart className="lg:col-span-6 lg:col-start-7" caption={`${replied} replies. People could choose more than one.`}>
            <BarRows rows={data.heardOfUs.map((h) => ({ label: h.label, value: h.count }))} />
          </Chart>
        </div>
      </Chapter>

      <Chapter id="learned" title="More confident, though first-time coders found it harder to follow" tone="tint">
        <div className="grid gap-16 lg:grid-cols-12">
          <Chart className="lg:col-span-6" title="Average scores, out of 5" caption={`${replied} replies, except ease of following, which we asked of the ${data.survey.neverCoded} first-time coders.`}>
            <RatingScale />
          </Chart>
          <div className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
            <BitCount animate label="More confident in coding" count={data.survey.confident} of={replied} />
            <BitCount animate label="More likely to explore coding" count={data.survey.explore} of={replied} />
            <BitCount animate label="Want to continue with us" count={data.survey.continue} of={replied} />
          </div>
        </div>
      </Chapter>

      <Chapter id="fast" title="Files, sorting and classes went too fast" tone="ink">
        <div className="grid gap-16 lg:grid-cols-12">
          <Chart className="lg:col-span-6" title="Named as needing to be clearer" caption={`Times each lesson was named, from ${replied} replies.`}>
            <BarRows swatch="bg-bit-green" rows={data.clearerPlease.map((c) => ({ label: c.label, value: c.count }))} />
          </Chart>
          <div className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
            <figure>
              <blockquote>
                <p className="type-quote">“I didn’t understand when to use classes and what’s the purpose. Concept was unclear.”</p>
              </blockquote>
              <figcaption className="type-small muted mt-3">Term 1 student</figcaption>
            </figure>
            <figure className="border-t border-white/25 pt-6">
              <blockquote>
                <p className="type-quote">“GitHub was a little rushed. Mini Library Project felt a little early for me as my foundation was still not too strong.”</p>
              </blockquote>
              <figcaption className="type-small muted mt-3">Term 1 student</figcaption>
            </figure>
          </div>
        </div>
      </Chapter>

      <Chapter id="practice" title="Time, more than anything, limited practice" tone="white">
        <p className="type-lead max-w-[52ch]">
          {data.survey.challengesValuable} of {replied} found the weekly challenges valuable, and {data.survey.extraPracticeValuable} of{' '}
          {replied} said the same of the extra practice. Doing them was harder.
        </p>
        <div className="mt-14 grid gap-16 md:grid-cols-2">
          <Chart title="What made it hard" caption={`The two most common answers from ${replied} replies. People could choose more than one.`}>
            <BarRows max={replied} rows={data.practiceBarriers.map((b) => ({ label: b.label, value: b.count, display: `${b.count} of ${replied}` }))} />
          </Chart>
          <Chart title="Hours a week outside class" caption={`${replied} replies.`}>
            <BarRows max={replied} rows={data.hoursOutsideClass.map((h) => ({ label: h.label, value: h.count }))} />
          </Chart>
          <Chart title="How much of the practice they tried" caption={`${replied} replies.`}>
            <BarRows max={replied} rows={data.practiceAttempted.map((h) => ({ label: h.label, value: h.count }))} />
          </Chart>
          <Photo
            src="/assets/wework_class_nicholasguiding_term1.webp"
            alt="A tutor leaning over a desk to help a student with code during a Term 1 class"
            width={1600}
            height={1200}
            cut="c"
          />
        </div>
      </Chapter>

      <Chapter id="words" title="In their words">
        <Quotes
          quotes={[
            { text: 'I went from no knowledge to actually being able to code something simple.', by: 'Term 1 student' },
            { text: 'It is a great way to start learning code with zero background. The tutors are really dedicated and patient in helping us.', by: 'Term 1 student' },
            { text: 'Compared to self-learning, learning under the guidance of an experienced mentor with a structured roadmap helps me to stay on the right track.', by: 'Term 1 student' },
            { text: 'It really helped to build my foundation in Python and the basic concepts. The practice questions provided the means for me to apply these concepts into actual questions.', by: 'Term 1 student' },
          ]}
        />
      </Chapter>

      <Chapter id="challenge" title="A project of their own, on a tight two weeks" tone="tint">
        <Photo
          src="/assets/wework_class_hackathonfrombackleft_term1.webp"
          alt="Teams working on laptops at separate desks during the Grand Challenge, while tutors confer by the screens"
          width={1600}
          height={1200}
          imgClassName="aspect-[4/3] md:aspect-[21/9]"
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="type-body max-w-[52ch]">
              For the last two weeks students picked a prompt or proposed their own, built it in Python, presented it, and got
              feedback from people who work in the industry.
            </p>
            <figure className="mt-8">
              <blockquote>
                <p className="type-quote">“My favourite part was being able to choose any idea we wanted and being given the freedom to explore different problems that a simple Python code could fix.”</p>
              </blockquote>
              <figcaption className="type-small muted mt-3">Term 1 student</figcaption>
            </figure>
          </div>
          <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
            <Chart
              title="Was two weeks enough?"
              legend={[{ name: 'Just right', swatch: 'bg-primary' }, { name: 'Too little', swatch: noSwatch }]}
              caption={`${replied} replies. No one said there was too much time.`}
            >
              <UnitRows
                size="w-4 h-4 sm:w-5 sm:h-5"
                rows={[
                  {
                    label: 'Time for the project',
                    parts: [
                      { value: data.survey.timeJustRight, name: 'just right', swatch: 'bg-primary' },
                      { value: data.survey.timeTooLittle, name: 'too little', swatch: noSwatch },
                    ],
                  },
                ]}
              />
            </Chart>
            <BitCount animate label="Found the requirements clear" count={data.survey.requirementsClear} of={replied} />
          </div>
        </div>
      </Chapter>

      <Chapter
        id="changed"
        title="What we planned to change"
        lead="We wrote these down at the end of Term 1. Term 2 did run for 16 weeks and opened with a new four-week taster."
        tone="white"
      >
        <ReportTable caption="What students said after Term 1 and what we planned" head={['What students told us', 'What we planned']} rows={changes} />
      </Chapter>

      <Chapter
        id="corrected"
        title="Corrected since this report was first written"
        lead="Checking our records for the 2026 report turned up mistakes in the first version of this one. The figures on this page are the corrected ones."
      >
        <ReportTable caption="Corrections to the first Term 1 report" head={['First written', 'Correct']} rows={corrections} />
      </Chapter>

      <Chapter id="counted" title="How we counted" tone="white">
        <HowWeCounted
          items={[
            { term: 'Period', text: 'Twelve Saturdays, 11 April to 27 June 2026, at *SCAPE and WeWork Funan.' },
            { term: 'Sign-ups and ages', text: `${data.signedUp} applications. Ages come from dates of birth.` },
            { term: 'Attendance', text: `Class registers: ${data.visits} visits by ${data.came} people. A visit is one person at one class. The last class has no register.` },
            { term: 'Before class', text: `A survey answered by ${asked} people, used for gender, income and assistance schemes.` },
            { term: 'End of term', text: `A survey answered by ${replied} people. They chose to reply, so those who stopped coming are probably missing from it.` },
            { term: 'Privacy', text: 'Counts only. No names, and nothing that points to one student.' },
          ]}
        />
      </Chapter>

      <Container className="py-16 md:py-24">
        <ReportPager slug={report.slug} />
      </Container>
    </div>
  );
}
