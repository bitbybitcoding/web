import { Legend } from '../../components/report/Chart';
import { MovingSquares, type PlacedSquare } from '../../components/report/MovingSquares';
import { ScrollFigure, type Step } from '../../components/report/ScrollFigure';
import { attendanceGrid, came, finished, saturdays, showcaseColumn, tasterWeeks, visits } from '../../data/reports/term2';
import { squarePath } from '../../lib/wobble';

const PITCH = 20;
const SIZE = 16.5;
const TOP = 36;
/** Space between the ten who finished and the rest. */
const GAP = 10;
const columns = saturdays.length;
const WIDTH = columns * PITCH;
const HEIGHT = TOP + came * PITCH + GAP;
/** Week six, 22 August: the last column by which six of the seven who left had stopped. */
const WEEK_SIX = 5;

const colX = (col: number) => col * PITCH + (PITCH - SIZE) / 2;
const rowY = (row: number) => TOP + row * PITCH + (row >= finished ? GAP : 0);

/** One cell for each student and Saturday, present or not. */
const cells = attendanceGrid.flatMap((row, r) => [...row].map((mark, c) => ({ r, c, present: mark === '1' })));
const present = cells.filter((cell) => cell.present);
const absent = cells.filter((cell) => !cell.present);
/** Rows whose last visit was by week six. */
const goneEarly = attendanceGrid.map((row) => row.lastIndexOf('1') <= WEEK_SIX);

const months = saturdays.flatMap((s, col) => {
  const month = s.date.split(' ')[1];
  return col === 0 || saturdays[col - 1].date.split(' ')[1] !== month ? [{ col, name: month.slice(0, 3) }] : [];
});

interface View {
  /** Which cells stand out; the others fade. */
  lit: (cell: { r: number; c: number }) => boolean;
  /** The ten who finished turn lime. */
  lime: boolean;
  /** A dashed line after this column. */
  after?: number;
  /** A frame around this column. */
  column?: number;
  label: string;
}

/** The five steps, then the complete grid for readers who get no scrolling effect. */
const views: View[] = [
  { lit: () => true, lime: false, label: `${visits} squares, one for each visit: a row for each of ${came} students, a column for each of ${columns} Saturdays.` },
  { lit: (c) => c.c < tasterWeeks, lime: false, after: tasterWeeks - 1, label: 'The first four Saturdays picked out: the taster, which 14 students came to.' },
  { lit: (c) => goneEarly[c.r], lime: false, after: WEEK_SIX, label: 'Six students picked out, whose last visit was by 22 August.' },
  { lit: (c) => c.r < finished, lime: true, label: `The ${finished} students who finished, in the top ten rows, picked out in lime.` },
  { lit: (c) => c.c === showcaseColumn, lime: true, column: showcaseColumn, label: 'The showcase on 24 October picked out: ten students in class, the ten who finished.' },
  { lit: () => true, lime: true, label: `${visits} squares, one for each visit, a row for each of ${came} students. The top ten rows, in lime, finished.` },
];

const texts = [
  { title: `${visits} visits`, text: `Each square is one student on one Saturday. Each row is one of the ${came} who came, and each column a Saturday from 18 July to 31 October.` },
  { title: 'Four weeks of taster', text: 'Gentler classes, added after Term 1 students asked for a slower pace. Fourteen students came to at least one, and nine of them finished.' },
  { title: 'Six were gone by 22 August', text: 'Seven students left during the term. Six of them had stopped coming by week six.' },
  { title: 'Ten finished', text: 'They came to more than half of the 12 main classes and to the showcase. They are the top ten rows, in lime.' },
  { title: 'The showcase, 24 October', text: 'Ten students were in class, the same ten who finished. Six of them had also kept the sign-up promise of 9 main classes out of 12.' },
];

const steps: Step[] = texts.map((s, i) => ({
  id: String(i),
  content: (
    <>
      <h3 className="type-item">{s.title}</h3>
      <p className="type-body mt-2 max-w-[36ch]">{s.text}</p>
    </>
  ),
}));

function Stage({ step }: { step: number }) {
  const view = views[step];
  const squares: PlacedSquare[] = present.map((cell, id) => ({
    id,
    x: colX(cell.c),
    y: rowY(cell.r),
    size: SIZE,
    // Print has white paper, so the squares turn purple and teal there
    className: view.lime && cell.r < finished ? 'fill-bit-green print:fill-bit-teal' : 'fill-white print:fill-primary',
    dim: !view.lit(cell),
  }));
  return (
    <figure className="flex h-full flex-col gap-2">
      <div className="min-h-0 flex-1">
        <MovingSquares width={WIDTH} height={HEIGHT} label={view.label} squares={squares}>
          <g aria-hidden="true">
            {absent.map((cell) => (
              <path
                key={`${cell.r}-${cell.c}`}
                d={squarePath(colX(cell.c) + 0.5, rowY(cell.r) + 0.5, SIZE - 1, cell.r * 31 + cell.c)}
                className="fill-none stroke-white/30 print:stroke-ink-black/25"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {months.map((m) => (
              <text key={m.name} x={colX(m.col)} y={14} className="fill-white print:fill-ink-black text-[16px] font-bold lg:text-[10px]">
                {m.name}
              </text>
            ))}
            <rect x={colX(0)} y={TOP - 11} width={tasterWeeks * PITCH - (PITCH - SIZE)} height={3} className="fill-bit-green print:fill-ink-black" />
            <line x1={0} x2={WIDTH} y1={rowY(finished) - GAP / 2 - 1} y2={rowY(finished) - GAP / 2 - 1} className="stroke-white/50 print:stroke-ink-black" vectorEffect="non-scaling-stroke" />
            {view.after !== undefined && (
              <line
                x1={(view.after + 1) * PITCH}
                x2={(view.after + 1) * PITCH}
                y1={TOP - 6}
                y2={HEIGHT}
                className="stroke-bit-green print:stroke-ink-black [stroke-dasharray:5_4] [stroke-width:2px]"
                vectorEffect="non-scaling-stroke"
              />
            )}
            {view.column !== undefined && (
              <rect
                x={view.column * PITCH}
                y={TOP - 5}
                width={PITCH}
                height={HEIGHT - TOP + 4}
                className="fill-none stroke-bit-green print:stroke-ink-black [stroke-width:2px]"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </g>
        </MovingSquares>
      </div>
      <figcaption>
        <Legend
          // Room for two lines on a phone, so the grid doesn't jump when a third key appears
          className="content-start justify-center !gap-x-4 max-sm:min-h-[3.25rem]"
          items={[
            { name: view.lime ? 'Finished' : 'In class', swatch: view.lime ? 'bg-bit-green print:bg-bit-teal' : 'bg-white print:bg-primary' },
            ...(view.lime ? [{ name: 'Did not finish', swatch: 'bg-white print:bg-primary' }] : []),
            { name: 'Away', swatch: 'shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.5)] print:shadow-[inset_0_0_0_1.5px_#7b7487]' },
          ]}
        />
      </figcaption>
    </figure>
  );
}

/** The 130 visits as a grid that stays in view while the text picks out the taster, the leavers and the finishers. */
export function Term2Figure() {
  return (
    <ScrollFigure steps={steps} finalStep={steps.length} stageClassName="bg-primary border-white/25">
      {(step) => <Stage step={step} />}
    </ScrollFigure>
  );
}
