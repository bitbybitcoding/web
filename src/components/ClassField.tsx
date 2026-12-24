import { useState } from 'react';
import { cn } from '../lib/utils';
import { countedTo, groupNames, sessions, totalVisits, type ClassGroup } from '../data/attendance';

const fills: Record<ClassGroup, string> = {
  bootcamp: 'fill-tertiary-fixed-dim',
  term1: 'fill-primary-fixed-dim',
  partner: 'fill-ink-black',
  term2: 'fill-bit-green',
  term3: 'fill-white',
};

const swatches: Record<ClassGroup, string> = {
  bootcamp: 'bg-tertiary-fixed-dim',
  term1: 'bg-primary-fixed-dim',
  partner: 'bg-ink-black',
  term2: 'bg-bit-green',
  term3: 'bg-white',
};

const PITCH = 12;
const SIZE = 10.2;
const rows = Math.max(...sessions.map((s) => s.students));
const width = sessions.length * PITCH;
const height = rows * PITCH;

/** Small, repeatable wobble, so every square looks cut by hand and never moves between renders. */
function wobble(seed: number) {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return (x - Math.floor(x) - 0.5) * 1.5;
}

function square(col: number, row: number) {
  const x = col * PITCH + 1;
  const y = height - (row + 1) * PITCH + 1;
  const w = (n: number) => wobble(col * 131 + row * 17 + n);
  const p = (px: number, py: number) => `${px.toFixed(2)} ${py.toFixed(2)}`;
  return `M${p(x + w(1), y + w(2))}L${p(x + SIZE + w(3), y + w(4))}L${p(x + SIZE + w(5), y + SIZE + w(6))}L${p(x + w(7), y + SIZE + w(8))}Z`;
}

/**
 * One square for every student in every class of the year, one column per class.
 * Pointing at (or tapping) a column names that class.
 */
export function ClassField({ className }: { className?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : sessions[active];

  return (
    <figure className={cn('relative text-white', className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full h-auto"
        role="img"
        aria-label={`${totalVisits} squares, one for each student in each class of 2026, stacked by class date.`}
        // On a phone, lifting the finger also counts as leaving, and the label should stay
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setActive(null);
        }}
      >
        {sessions.map((session, col) => (
          <g
            key={`${session.date}-${session.group}`}
            onPointerEnter={() => setActive(col)}
            onPointerDown={() => setActive(col)}
            className={cn('transition-opacity duration-150', active !== null && active !== col && 'opacity-70')}
          >
            <rect x={col * PITCH} y={0} width={PITCH} height={height} fill="transparent" />
            {Array.from({ length: session.students }, (_, row) => (
              <path
                key={row}
                d={square(col, row)}
                className={cn(fills[session.group], 'bit-drop')}
                style={{ animationDelay: `${col * 28 + row * 14}ms` }}
              />
            ))}
          </g>
        ))}
      </svg>
      <div className="sr-only">
        <table>
        <caption>Students in each class in 2026</caption>
        <thead>
          <tr>
            <th scope="col">Class</th>
            <th scope="col">Date</th>
            <th scope="col">Students</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((s) => (
            <tr key={`${s.date}-${s.group}`}>
              <td>{groupNames[s.group]}</td>
              <td>{s.date}</td>
              <td>{s.students}</td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
      <figcaption className="mt-4 flex flex-col gap-3 text-[15px] leading-snug">
        <span className="min-h-[2.6em] sm:min-h-0">
          {current
            ? `${groupNames[current.group]}, ${current.date}: ${current.students} ${current.students === 1 ? 'student' : 'students'} in class.`
            : `Each square is one student in one class. There were ${totalVisits} by ${countedTo}.`}
        </span>
        <span className="flex flex-wrap gap-x-3.5 gap-y-1.5">
          {(Object.keys(groupNames) as ClassGroup[]).map((group) => (
            <span key={group} className="inline-flex items-center gap-2">
              <span aria-hidden="true" className={cn('cut-square w-3 h-3', swatches[group])} />
              {groupNames[group]}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
