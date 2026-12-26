import { noFill } from '../../components/report/colors';
import { MovingSquares, type PlacedSquare } from '../../components/report/MovingSquares';
import { ScrollFigure, type Step } from '../../components/report/ScrollFigure';
import * as data from '../../data/reports/term1';

const { signedUp, came, surveyReplies: replied, survey } = data;
const never = signedUp - came;
const silent = came - replied;

const WIDTH = 400;
const HEIGHT = 360;

/** `count` squares, `columns` to a row, with the top left corner at (x, y). */
function cluster(count: number, columns: number, x: number, y: number, pitch: number, className: string, opacity = 1) {
  return Array.from({ length: count }, (_, i) => ({
    x: x + (i % columns) * pitch,
    y: y + Math.floor(i / columns) * pitch,
    size: pitch * 0.85,
    className,
    opacity,
  }));
}

interface Note {
  x: number;
  y: number;
  text: string;
  big?: boolean;
}

interface Scene {
  squares: Omit<PlacedSquare, 'id'>[];
  notes: Note[];
  label: string;
}

/** The people who did not answer, small along the foot, while we look at the replies. */
const aside = [
  ...cluster(silent, silent + never, 20, 326, 20, 'fill-primary-fixed-dim', 0.7),
  ...cluster(never, never, 20 + silent * 20, 326, 20, noFill, 0.7),
];
const asideNote = { x: 20, y: 312, text: `${signedUp - replied} who signed up did not answer` };

/** The first `count` of the replies against the rest, in two clusters. */
function split(count: number, yes: string, no: string, rest = noFill): Scene {
  return {
    squares: [...cluster(count, 5, 20, 110, 40, 'fill-primary'), ...cluster(replied - count, 1, 300, 110, 40, rest), ...aside],
    notes: [
      { x: 20, y: 62, text: String(count), big: true },
      { x: 20, y: 90, text: yes },
      { x: 300, y: 62, text: String(replied - count), big: true },
      { x: 300, y: 90, text: no },
      asideNote,
    ],
    label: `Of ${replied} replies, ${count} ${yes} and ${replied - count} ${no}.`,
  };
}

/** Each square keeps its number: first those who answered, then those who came, then those who never did. */
const scenes: Scene[] = [
  {
    squares: cluster(signedUp, 11, 13, 140, 34, 'fill-primary'),
    notes: [
      { x: 13, y: 84, text: String(signedUp), big: true },
      { x: 13, y: 116, text: 'signed up' },
    ],
    label: `${signedUp} squares, one for each person who signed up.`,
  },
  {
    squares: [...cluster(came, 10, 30, 110, 34, 'fill-primary'), ...cluster(never, never, 30, 270, 34, noFill)],
    notes: [
      { x: 30, y: 54, text: String(came), big: true },
      { x: 30, y: 84, text: 'came at least once' },
      { x: 144, y: 290, text: `${never} never came` },
    ],
    label: `${came} of the ${signedUp} came at least once; ${never} never came.`,
  },
  {
    squares: [
      ...cluster(replied, 5, 20, 110, 34, 'fill-primary'),
      ...cluster(silent, 5, 215, 110, 34, 'fill-primary-fixed-dim'),
      ...cluster(never, never, 20, 280, 34, noFill),
    ],
    notes: [
      { x: 20, y: 62, text: String(replied), big: true },
      { x: 20, y: 90, text: 'answered the survey' },
      { x: 215, y: 62, text: String(silent), big: true },
      { x: 215, y: 90, text: 'came, no reply' },
      { x: 134, y: 301, text: `${never} never came` },
    ],
    label: `${signedUp} squares: ${replied} answered the end survey, ${silent} came but did not, and ${never} never came.`,
  },
  split(survey.neverCoded, 'were new to coding', 'had coded', 'fill-primary-fixed-dim'),
  {
    squares: [...cluster(survey.confident, 5, 90, 115, 44, 'fill-primary'), ...aside],
    notes: [
      { x: 90, y: 62, text: `${survey.confident} of ${replied}`, big: true },
      { x: 90, y: 92, text: 'felt more confident' },
      asideNote,
    ],
    label: `All ${survey.confident} of ${replied} replies felt more confident.`,
  },
  split(survey.continue, 'want to continue', 'said no'),
];

const stepText = [
  { title: `${signedUp} people signed up`, text: 'For twelve Saturdays of Python, in person, from 11 April.' },
  { title: `${came} came at least once`, text: `${never} never made it to a class. The register shows ${data.visits} visits.` },
  { title: `${replied} answered at the end`, text: `Another ${silent} came but did not reply, so what follows is what ${replied} people told us.` },
  { title: `${survey.neverCoded} of the ${replied} were new to coding`, text: 'This was the first code they had written.' },
  { title: `All ${survey.confident} felt more confident`, text: `${survey.explore} of the ${replied} also said they were more likely to explore coding.` },
  { title: `${survey.continue} of ${replied} want to continue`, text: `With us, in a later term. ${replied - survey.continue} said no.` },
];

const steps: Step[] = stepText.map((s, i) => ({
  id: String(i),
  content: (
    <>
      <h3 className="type-item">{s.title}</h3>
      <p className="type-body mt-2 max-w-[36ch]">{s.text}</p>
    </>
  ),
}));

function Stage({ step }: { step: number }) {
  const scene = scenes[step];
  return (
    <figure className="mx-auto flex h-full max-w-[38rem] flex-col gap-2">
      <div className="min-h-0 flex-1">
        <MovingSquares width={WIDTH} height={HEIGHT} label={scene.label} squares={scene.squares.map((s, id) => ({ ...s, id }))}>
          <g aria-hidden="true">
            {scene.notes.map((n) => (
              <text
                key={n.text + n.x}
                x={n.x}
                y={n.y}
                fontSize={n.big ? 46 : 17}
                className={n.big ? 'fill-primary font-display font-semibold' : 'fill-ink-black'}
              >
                {n.text}
              </text>
            ))}
          </g>
        </MovingSquares>
      </div>
      <figcaption className="type-small muted text-center">Squares are counts, not one person followed from step to step.</figcaption>
    </figure>
  );
}

/** 33 squares regrouping from sign-up to the end survey. */
export function Term1Figure() {
  return (
    <ScrollFigure steps={steps} finalStep={2}>
      {(step) => <Stage step={step} />}
    </ScrollFigure>
  );
}

/** Average scores placed on their 1 to 5 scale. */
export function RatingScale() {
  return (
    <ul className="flex flex-col gap-8">
      {data.ratings.map((r) => (
        <li key={r.label}>
          <p className="flex items-baseline justify-between gap-4">
            <span className="type-body">{r.label}</span>
            <span className="type-item whitespace-nowrap">
              {r.score.toFixed(1)}
              <span className="sr-only"> out of 5</span>
            </span>
          </p>
          <div aria-hidden="true" className="relative mx-2.5 mt-3 h-5">
            <span className="absolute inset-x-0 top-[9px] h-0.5 bg-ink-black/25" />
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className="absolute top-1 h-3 w-0.5 bg-ink-black/40" style={{ left: `${(n - 1) * 25}%` }} />
            ))}
            <span className="cut-square absolute top-0 h-5 w-5 -translate-x-1/2 bg-primary" style={{ left: `${(r.score - 1) * 25}%` }} />
          </div>
        </li>
      ))}
      <li aria-hidden="true" className="-mt-6 flex justify-between type-small muted px-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="w-3 text-center">{n}</span>
        ))}
      </li>
    </ul>
  );
}
