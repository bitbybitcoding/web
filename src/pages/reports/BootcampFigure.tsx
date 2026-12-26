import { noFill } from '../../components/report/colors';
import { MovingSquares, type PlacedSquare } from '../../components/report/MovingSquares';
import { ScrollFigure, type Step } from '../../components/report/ScrollFigure';
import * as data from '../../data/reports/bootcamp2026';

const { signedUp, came, survey, pace } = data;
const away = signedUp - came;

const WIDTH = 400;
const HEIGHT = 360;
const BASE = 296;
const PITCH = 34;

interface Column {
  count: number;
  /** Squares across. */
  across: number;
  label: string;
  className: string;
}

/**
 * Columns of squares standing on one line, spread across the drawing. Squares left over, up to the
 * number who signed up, are hidden above the chart.
 */
function scene(columns: Column[], description: string) {
  const widths = columns.map((c) => c.across * PITCH);
  const gap = (WIDTH - widths.reduce((a, b) => a + b, 0)) / (columns.length + 1);
  const squares: Omit<PlacedSquare, 'id'>[] = [];
  let left = gap;
  const notes = columns.map((c, i) => {
    for (let n = 0; n < c.count; n++) {
      squares.push({
        x: left + (n % c.across) * PITCH,
        y: BASE - (Math.floor(n / c.across) + 1) * PITCH,
        size: PITCH * 0.84,
        className: c.className,
      });
    }
    const note = { x: left + widths[i] / 2 - 2, top: BASE - Math.ceil(c.count / c.across) * PITCH - 12, count: c.count, label: c.label };
    left += widths[i] + gap;
    return note;
  });
  while (squares.length < signedUp) {
    squares.push({ x: WIDTH / 2, y: 0, size: PITCH * 0.5, className: noFill, opacity: 0 });
  }
  return { squares, notes, description };
}

const solid = 'fill-tertiary-container';
const pale = 'fill-tertiary-fixed-dim';

const scenes = [
  scene([{ count: signedUp, across: 6, label: 'signed up', className: solid }], `${signedUp} squares, one for each person who signed up.`),
  scene(
    [
      { count: came, across: 5, label: 'came', className: solid },
      { count: away, across: 5, label: 'did not', className: noFill },
    ],
    `${came} came and ${away} did not.`,
  ),
  scene(
    [
      { count: survey.neverCoded, across: 5, label: 'never coded', className: solid },
      { count: came - survey.neverCoded, across: 5, label: 'had coded', className: pale },
    ],
    `Of ${came} replies, ${survey.neverCoded} had never written code and ${came - survey.neverCoded} had.`,
  ),
  scene(
    pace.map((p, i) => ({ count: p.count, across: 3, label: p.label.toLowerCase(), className: i === 0 ? pale : solid })),
    `Pace, from ${came} replies: ${pace.map((p) => `${p.count} ${p.label.toLowerCase()}`).join(', ')}.`,
  ),
  scene(
    [
      { count: survey.continue, across: 5, label: 'want to continue', className: solid },
      { count: came - survey.continue, across: 3, label: 'said no', className: noFill },
    ],
    `${survey.continue} of ${came} want to continue.`,
  ),
];

const stepText = [
  { title: `${signedUp} people signed up`, text: 'For a free three-hour class from an organisation they had not heard of.' },
  { title: `${came} came`, text: `${away} did not. All ${came} who came filled in our survey.` },
  { title: `${survey.neverCoded} had never written code`, text: `The other ${came - survey.neverCoded} had tried it before.` },
  {
    title: `${pace[1].count + pace[2].count} found it fast or too fast`,
    text: `${pace[0].count} said the pace was just right, ${pace[1].count} fast and ${pace[2].count} too fast. No one said slow.`,
  },
  { title: `${survey.continue} want to continue`, text: `${came - survey.continue} said no.` },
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
  const { squares, notes, description } = scenes[step];
  return (
    <figure className="mx-auto flex h-full max-w-[38rem] flex-col gap-2">
      <div className="min-h-0 flex-1">
        <MovingSquares width={WIDTH} height={HEIGHT} label={description} squares={squares.map((s, id) => ({ ...s, id }))}>
          <g aria-hidden="true">
            <rect x={0} y={BASE} width={WIDTH} height={2} className="fill-ink-black" />
            {notes.map((n) => (
              <g key={n.label} textAnchor="middle">
                <text x={n.x} y={n.top} fontSize={34} className="fill-ink-black font-display font-semibold">
                  {n.count}
                </text>
                <text x={n.x} y={BASE + 26} fontSize={17} className="fill-ink-black">
                  {n.label}
                </text>
              </g>
            ))}
          </g>
        </MovingSquares>
      </div>
      <figcaption className="type-small muted text-center">Squares are counts, not one person followed from step to step.</figcaption>
    </figure>
  );
}

/** 29 squares standing in columns: who came, what they knew, how fast it felt, whether they would return. */
export function BootcampFigure() {
  return (
    <ScrollFigure steps={steps} finalStep={3}>
      {(step) => <Stage step={step} />}
    </ScrollFigure>
  );
}
