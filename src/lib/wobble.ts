/** Small, repeatable wobble, so every square looks cut by hand and never moves between renders. */
export function wobble(seed: number) {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return (x - Math.floor(x) - 0.5) * 1.5;
}

/** SVG path of a hand-cut square with its top left corner near (x, y). The wobble scales with the size. */
export function squarePath(x: number, y: number, size: number, seed: number) {
  const scale = size / 10.2;
  const w = (n: number) => wobble(seed + n) * scale;
  const p = (px: number, py: number) => `${px.toFixed(2)} ${py.toFixed(2)}`;
  return `M${p(x + w(1), y + w(2))}L${p(x + size + w(3), y + w(4))}L${p(x + size + w(5), y + size + w(6))}L${p(x + w(7), y + size + w(8))}Z`;
}
