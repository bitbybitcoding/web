import type { ReactNode } from 'react';
import { groupFill, groupSwatch } from '../../components/report/colors';
import { Legend } from '../../components/report/Chart';
import { MovingSquares, type PlacedSquare } from '../../components/report/MovingSquares';
import { ScrollFigure, type Step } from '../../components/report/ScrollFigure';
import { groupNames, sessions, totalVisits, type ClassGroup } from '../../data/attendance';
import { visitsIn, yearDigits } from '../../data/reports/year2026';
import { useMediaQuery } from '../../lib/useMediaQuery';

const WIDTH = 456;
const HEIGHT = 345;

const groups = Object.keys(groupNames) as ClassGroup[];
const marks: Record<string, ClassGroup> = { C: 'bootcamp', P: 'term1', K: 'partner', T: 'term2', W: 'term3' };

/** A place in the drawing. */
interface Spot {
  x: number;
  y: number;
  size: number;
}

/**
 * The 2026 digits, in a row or two by two. Returns the spots of each group in reading order,
 * so a visit keeps its colour from the digits to the chart.
 */
function digitSpots(twoByTwo: boolean): Record<ClassGroup, Spot[]> {
  const gap = 2;
  const columns = twoByTwo ? 20 + gap : 40 + 3 * gap;
  const rows = twoByTwo ? 26 + gap : 13;
  const pitch = Math.min(WIDTH / columns, HEIGHT / rows);
  const left = (WIDTH - columns * pitch) / 2;
  const top = (HEIGHT - rows * pitch) / 2;
  const spots: Record<ClassGroup, Spot[]> = { bootcamp: [], term1: [], partner: [], term2: [], term3: [] };
  yearDigits.forEach((digit, d) => {
    const dx = (twoByTwo ? d % 2 : d) * (10 + gap);
    const dy = twoByTwo ? Math.floor(d / 2) * (13 + gap) : 0;
    digit.forEach((row, y) =>
      [...row].forEach((mark, x) => {
        if (mark !== '.')
          spots[marks[mark]].push({ x: left + (dx + x) * pitch, y: top + (dy + y) * pitch, size: pitch * 0.9 });
      }),
    );
  });
  return spots;
}

/** Columns of the chart: one for each class, with an empty one between programmes. */
const columns = sessions.map((s, i) => i + sessions.slice(1, i + 1).filter((t, j) => t.group !== sessions[j].group).length);
const PITCH = WIDTH / (columns[columns.length - 1] + 1);
const BASE = HEIGHT - 22;

function chartSpots(): Record<ClassGroup, Spot[]> {
  const spots: Record<ClassGroup, Spot[]> = { bootcamp: [], term1: [], partner: [], term2: [], term3: [] };
  sessions.forEach((session, i) => {
    for (let row = 0; row < session.students; row++) {
      spots[session.group].push({ x: columns[i] * PITCH + PITCH * 0.07, y: BASE - (row + 1) * PITCH, size: PITCH * 0.86 });
    }
  });
  return spots;
}

/** Flat list, grouped by programme. The index is each square's id. */
const flat = (spots: Record<ClassGroup, Spot[]>) => groups.flatMap((group) => spots[group].map((spot) => ({ ...spot, group })));

const layouts = { row: flat(digitSpots(false)), block: flat(digitSpots(true)), chart: flat(chartSpots()) };

const axisNames: Record<ClassGroup, string> = {
  bootcamp: 'Bootcamp',
  term1: 'Term 1',
  partner: 'Partners',
  term2: 'Term 2',
  term3: 'Term 3',
};

function Axis({ show }: { show: boolean }) {
  return (
    <g aria-hidden="true" className="transition-opacity duration-500" style={{ opacity: show ? 1 : 0 }}>
      <rect x={0} y={BASE + 1} width={WIDTH} height={1.5} className="fill-ink-black" />
      <g className="hidden lg:block">
        {groups.map((group) => {
          const own = sessions.flatMap((s, i) => (s.group === group ? [columns[i]] : []));
          const middle = ((own[0] + own[own.length - 1] + 1) / 2) * PITCH;
          return (
            <text key={group} x={group === 'bootcamp' ? 0 : middle} y={BASE + 16} textAnchor={group === 'bootcamp' ? 'start' : 'middle'} className="fill-ink-black text-[11px] font-bold">
              {axisNames[group]}
            </text>
          );
        })}
      </g>
    </g>
  );
}

/** Which programme each step picks out; null shows all of them. */
const focus: (ClassGroup | null)[] = [null, null, 'bootcamp', 'term1', 'partner', 'term2', 'term3'];

const stepText: { title: string; text: string }[] = [
  { title: `${totalVisits} visits to class`, text: 'These squares spell 2026. Each one is a student who turned up to one class, counted up to 20 December.' },
  { title: 'Every term starts tall and gets shorter', text: 'The same squares, stacked by class. One column is one class, from March on the left to December on the right.' },
  { title: `Bootcamp, ${visitsIn('bootcamp')} visits`, text: 'One Saturday in March, to find out whether anyone would come.' },
  { title: `Term 1, ${visitsIn('term1')} visits`, text: 'Eleven classes with a register. The busiest had 26 students, the last recorded one 11.' },
  { title: `Partner sessions, ${visitsIn('partner')} visits`, text: 'July and September, with two partners who reach children we would not. Shown as one column.' },
  { title: `Term 2, ${visitsIn('term2')} visits`, text: 'Sixteen Saturdays. Fewer people joined, and the class held steadier.' },
  { title: `Term 3 so far, ${visitsIn('term3')} visits`, text: 'Twenty-two came in the first week and 11 in the fifth. The term runs until 13 March 2027.' },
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
  const wide = useMediaQuery('(min-width: 1024px)');
  const chart = step > 0;
  const only = focus[step];
  const layout = chart ? layouts.chart : wide ? layouts.row : layouts.block;
  const squares: PlacedSquare[] = layout.map((s, id) => ({
    id,
    x: s.x,
    y: s.y,
    size: s.size,
    className: groupFill[s.group],
    dim: only !== null && s.group !== only,
  }));
  const label = !chart
    ? `The number 2026 spelled by ${totalVisits} squares, one for each visit to class.`
    : only
      ? `Weekly attendance with ${groupNames[only]} picked out: ${visitsIn(only)} of ${totalVisits} visits.`
      : `Students in each class of 2026, ${totalVisits} squares stacked in columns by date.`;

  const legend: ReactNode = (
    <Legend items={groups.map((g) => ({ name: groupNames[g], swatch: groupSwatch[g] }))} className="justify-center !gap-x-3" />
  );

  return (
    <figure className="flex h-full flex-col gap-2">
      <div className="min-h-0 flex-1">
        <MovingSquares width={WIDTH} height={HEIGHT} label={label} squares={squares}>
          <Axis show={chart} />
        </MovingSquares>
      </div>
      <figcaption>{legend}</figcaption>
    </figure>
  );
}

/** The 403 squares: from the number 2026 to who came to each class, then programme by programme. */
export function YearFigure() {
  return (
    <>
      <ScrollFigure steps={steps} finalStep={1}>
        {(step) => <Stage step={step} />}
      </ScrollFigure>
      {/* A wrapper, because a table ignores the 1px size of sr-only */}
      <div className="sr-only">
        <table>
          <caption>Students in each class in 2026, from the class registers</caption>
          <thead>
            <tr>
              <th scope="col">Programme</th>
              <th scope="col">Class</th>
              <th scope="col">Students</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={`${s.group}-${s.date}`}>
                <td>{groupNames[s.group]}</td>
                <td>{s.date}</td>
                <td>{s.students}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
