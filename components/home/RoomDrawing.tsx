import type { CSSProperties, ReactNode } from "react";

/**
 * A room that builds up over the six stages in content/process.ts: the
 * surveyed shell, the working drawing, the materials, the furniture, the
 * site work, and the finished room with its lights on. Everything up to
 * `stage` (0 to 5) is shown; the drawing-in is CSS (see "Room drawing" in
 * globals.css).
 *
 * The room is set out in metres and projected in one-point perspective, so
 * anything added lines up: x runs from -3 (left wall) to 3, y is height
 * above the floor, z is distance from the back wall towards the viewer.
 * Elements are listed from back to front.
 */
type Point = [x: number, y: number, z: number];

const scaleAt = (z: number) => 640 / (8 - z);
const px = (n: number) => Math.round(n * 10) / 10;
const at = ([x, y, z]: Point) => `${px(400 + x * scaleAt(z))} ${px(289 - (y - 1.45) * scaleAt(z))}`;
/** Open line through points; `shape` closes it. */
const line = (...points: Point[]) => `M${points.map(at).join("L")}`;
const shape = (...points: Point[]) => `${line(...points)}Z`;

// Flat panels facing the viewer, lying on the floor, or on a side wall.
const facing = (x0: number, x1: number, y0: number, y1: number, z = 0) => shape([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
const lying = (x0: number, x1: number, z0: number, z1: number, y = 0) => shape([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
const sideways = (x: number, z0: number, z1: number, y0: number, y1: number) => shape([x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]);

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

/** Part of the drawing that arrives at a stage. `d` delays it a little. */
function Part({ on, d = 0, children }: { on: boolean; d?: number; children: ReactNode }) {
  return <g className={on ? "part is-on" : "part"} style={{ "--d": d } as CSSProperties}>{children}</g>;
}

const Line = ({ d, className = "" }: { d: string; className?: string }) => <path className={`line ${className}`} pathLength={1} d={d} />;

/** A solid box: front, top if below eye level, and whichever side can be seen. */
function Box({ x, y, z, tone }: { x: [number, number]; y: [number, number]; z: [number, number]; tone: "oak" | "sofa" | "stone" | "linen" | "ink" }) {
  const side = x[1] <= 0 ? x[1] : x[0] >= 0 ? x[0] : null;
  return (
    <g className="solid">
      {side !== null && <path fill={`var(--${tone}-side)`} d={sideways(side, z[0], z[1], y[0], y[1])} />}
      {y[1] < 1.45 && <path fill={`var(--${tone}-top)`} d={lying(x[0], x[1], z[0], z[1], y[1])} />}
      <path fill={`var(--${tone})`} d={facing(x[0], x[1], y[0], y[1], z[1])} />
    </g>
  );
}

// — Left wall: six wardrobe bays, the third an open display —
const BAYS = range(6).map((i) => ({ z0: i * 0.6, z1: (i + 1) * 0.6, open: i === 2 }));
const GRAIN = BAYS.filter((bay) => !bay.open).flatMap(({ z0 }, bay) =>
  [0.12, 0.25, 0.36, 0.49].map((offset, i) => {
    const sway = ((bay + i) % 2 ? 1 : -1) * 0.025;
    return line([-3, 0.14, z0 + offset], [-3, 0.8, z0 + offset + sway], [-3, 1.5, z0 + offset - sway], [-3, 2.42, z0 + offset]);
  }),
).join("");

// — Floor: chevron oak boards, as one path —
const BOARDS = range(8).flatMap((column) => {
  const x0 = -3 + column * 0.75;
  const rise = column % 2 ? 0.36 : -0.36;
  return range(23).map((i) => {
    const z = i * 0.26 - 0.18;
    const ends = [z - rise / 2, z + rise / 2].map((end) => Math.min(Math.max(end, 0), 5.6));
    return line([x0, 0, ends[0]], [x0 + 0.75, 0, ends[1]]);
  });
}).join("") + range(7).map((i) => line([-2.25 + i * 0.75, 0, 0], [-2.25 + i * 0.75, 0, 5.6])).join("");

// — Right wall: shelving, 3 bays by 4 shelves over cupboards —
const SHELF_Z = [0.95, 1.6, 2.25, 2.9];
const SHELF_Y = [0.75, 1.25, 1.75, 2.25, 2.8];
/** Books standing on a shelf: [height, thickness, tint] from the back of the bay. */
const BOOKS: { shelf: number; z: number; row: [number, number, string][] }[] = [
  { shelf: 0, z: 1.02, row: [[0.32, 0.05, "sofa"], [0.36, 0.06, "linen"], [0.3, 0.04, "oak-side"], [0.34, 0.06, "ink-soft"], [0.28, 0.05, "linen"]] },
  { shelf: 1, z: 1.95, row: [[0.3, 0.05, "oak"], [0.35, 0.05, "linen"], [0.35, 0.05, "sofa"], [0.31, 0.06, "ink-soft"]] },
  { shelf: 2, z: 1.05, row: [[0.33, 0.06, "linen"], [0.29, 0.05, "leaf"], [0.34, 0.05, "oak-side"]] },
  { shelf: 3, z: 2.4, row: [[0.32, 0.06, "sofa-side"], [0.36, 0.06, "linen"], [0.3, 0.06, "oak"], [0.34, 0.05, "leaf"]] },
];

// — The city through the window: [x, width, height] and its lit windows —
const TOWERS: [number, number, number][] = [[0.7, 0.3, 1.15], [0.98, 0.24, 1.7], [1.26, 0.3, 0.95], [1.6, 0.22, 1.95], [1.86, 0.32, 1.3], [2.2, 0.3, 1.6]];
const LIT = TOWERS.flatMap(([x, width, height], tower) =>
  range(10).filter((i) => (i * 7 + tower * 3) % 4 !== 0).map((i) => {
    const wx = x + 0.05 + (i % 2) * (width - 0.14);
    const wy = 0.4 + height - 0.12 - Math.floor(i / 2) * 0.17;
    return facing(wx, wx + 0.045, wy - 0.07, wy);
  }),
).join("");

/** A curtain between two x positions: scalloped hem and folds that lean a little. */
function curtain(x0: number, x1: number, lean: number) {
  const folds = 6;
  const step = (x1 - x0) / folds;
  const outline = shape([x0, 2.95, 0.12], [x1, 2.95, 0.12], [x1 + lean, 1.2, 0.12], ...range(folds + 1).map((i): Point => [x1 - i * step, i % 2 ? 0.05 : 0.02, 0.12]));
  const lines = range(folds - 1).map((i) => line([x0 + (i + 1) * step, 2.95, 0.12], [x0 + (i + 1) * step + (lean * (i + 1)) / folds, 1.2, 0.12], [x0 + (i + 1) * step, 0.04, 0.12])).join("");
  return { outline, lines };
}
const CURTAINS = [curtain(0.62, 1.0, -0.06), curtain(2.62, 2.24, 0.06)];

// Veins on one half of the stone; the other half is its mirror image, as in book-matched slabs.
const VEINS = [
  "M312 188C292 200 288 222 262 230S222 262 196 266",
  "M312 236C300 252 282 250 270 276S236 300 228 330 208 352 196 356",
  "M312 300C296 308 290 332 274 340S256 372 252 405",
  "M262 230C258 212 240 206 236 186S224 172 220 165",
];

/** A leaf from a stem at (x, y), in drawing units. */
const leaf = (x: number, y: number, dx: number, dy: number) =>
  `M${x} ${y}Q${x + dx * 0.2 - dy * 0.35} ${y + dy * 0.5 + dx * 0.2} ${x + dx} ${y + dy}Q${x + dx * 0.75 + dy * 0.2} ${y + dy * 0.35 - dx * 0.1} ${x} ${y}Z`;

export function RoomDrawing({ stage }: { stage: number }) {
  const survey = stage <= 1;
  return (
    <svg viewBox="0 0 800 620" className="room" aria-hidden="true" focusable="false">
      {/* ————— Ceiling ————— */}
      <Part on={stage >= 5}>
        <path className="fill" fill="var(--glow)" d={lying(-2, 2, 0.5, 2.9, 3.4)} />
      </Part>
      <Part on={stage >= 4}>
        <path className="fill" fill="var(--wall)" d={lying(-1.72, 1.72, 0.72, 2.66, 3.4)} />
        <Line d={lying(-1.72, 1.72, 0.72, 2.66, 3.4)} />
        <Line className="fine" d={lying(-2.08, 2.08, 0.44, 2.98, 3.4)} />
        <g className="solid">
          {[-2.5, 2.5].flatMap((x) => [0.5, 1.4, 2.3].map((z) => {
            const [cx, cy] = at([x, 3.4, z]).split(" ");
            return <ellipse key={`${x}${z}`} cx={cx} cy={cy} rx={px(0.09 * scaleAt(z))} ry={px(0.028 * scaleAt(z))} fill="var(--linen)" />;
          }))}
        </g>
      </Part>
      <Part on={stage >= 1}><Line d={lying(-2, 2, 0.5, 2.9, 3.4)} /></Part>

      {/* ————— Back wall ————— */}
      <Part on={stage >= 2}>
        <path className="fill" fill="var(--wall)" d={facing(-3, 3, 0, 3.4)} />
        <path className="fill" fill="var(--stone)" d={facing(-2.55, 0.35, 0, 3)} />
        {[undefined, "matrix(-1 0 0 1 624 0)"].map((transform) => (
          <g key={transform ?? "left"} transform={transform}>{VEINS.map((d) => <Line key={d} className="vein" d={d} />)}</g>
        ))}
        <path className="fill" fill="var(--oak)" d={facing(0.35, 0.6, 0, 3)} />
        <Line className="grain" d={range(6).map((i) => line([0.39 + i * 0.035, 0, 0], [0.39 + i * 0.035, 3, 0])).join("")} />
        <Line className="fine" d={line([-1.1, 0, 0], [-1.1, 3, 0]) + line([-2.55, 1.5, 0], [0.35, 1.5, 0])} />
      </Part>

      {/* The window: open sky at first, the city at dusk once finished. */}
      <Part on={stage >= 2}><path className="fill" fill="var(--glass)" d={facing(0.7, 2.55, 0.25, 2.75)} /></Part>
      <Part on={stage >= 5}>
        <path className="fill" fill="var(--dusk)" d={facing(0.7, 2.55, 0.25, 2.75)} />
        <circle className="fill" cx="572" cy="206" r="8" fill="var(--glow)" />
        <path className="fill" fill="var(--dusk-deep)" d={TOWERS.map(([x, w, h]) => facing(x, Math.min(x + w, 2.55), 0.25, 0.4 + h)).join("")} />
      </Part>
      <Part on={stage >= 5} d={5}><path className="fill" fill="var(--glow)" d={LIT} /></Part>
      <Part on={stage < 5}>
        <path className="fill outline-soft" d={TOWERS.map(([x, w, h]) => line([x, 0.25, 0], [x, 0.4 + h, 0], [Math.min(x + w, 2.55), 0.4 + h, 0], [Math.min(x + w, 2.55), 0.25, 0])).join("")} />
      </Part>
      <Part on>
        <Line d={facing(0.7, 2.55, 0.25, 2.75)} />
      </Part>
      <Part on={stage >= 1}>
        <Line d={line([1.625, 0.25, 0], [1.625, 2.75, 0]) + line([0.7, 2.1, 0], [2.55, 2.1, 0])} />
        <Line className="fine" d={facing(0.75, 1.585, 0.3, 2.06) + facing(1.665, 2.5, 0.3, 2.06) + facing(0.75, 1.585, 2.14, 2.7) + facing(1.665, 2.5, 2.14, 2.7)} />
        <Line d={facing(-2.55, 0.35, 0, 3)} />
        <Line d={facing(0.35, 0.6, 0, 3)} />
      </Part>
      <Part on={stage >= 4}>
        {/* Cornice, skirting, pelmet and curtains. */}
        <Line className="fine" d={line([-3, 3.32, 0], [3, 3.32, 0]) + line([-3, 3.26, 0], [3, 3.26, 0]) + line([2.62, 0.1, 0], [3, 0.1, 0])} />
        <g className="solid">
          {CURTAINS.map(({ outline, lines }) => <g key={outline}><path fill="var(--curtain)" d={outline} /><path className="fold" d={lines} /></g>)}
          <path fill="var(--linen)" d={facing(0.5, 2.74, 2.92, 3.08, 0.16)} />
        </g>
      </Part>

      {/* Light washing down the stone, and the picture. */}
      <Part on={stage >= 5} d={2}>
        <path className="fill wash" d={[-2.1, -1.1, -0.1].map((x) => shape([x - 0.05, 3, 0], [x + 0.05, 3, 0], [x + 0.42, 1.0, 0], [x - 0.42, 1.0, 0])).join("")} />
      </Part>
      <Part on={stage >= 5} d={3}>
        <g className="solid">
          <path fill="var(--ink-soft)" d={facing(-1.86, -0.34, 1.12, 2.2, 0.04)} />
          <path fill="var(--wall)" d={facing(-1.8, -0.4, 1.18, 2.14, 0.04)} />
          <path fill="var(--oak-top)" stroke="none" d="M262 292Q286 260 308 276T361 252V304H262Z" />
          <path fill="var(--sofa)" stroke="none" d="M262 304V297Q296 280 318 292T361 284V304Z" />
          <circle cx="334" cy="252" r="8" fill="var(--glow)" stroke="none" />
          <path fill="none" d={facing(-1.72, -0.48, 1.26, 2.06, 0.04)} strokeWidth=".6" />
        </g>
      </Part>

      {/* ————— Left wall: wardrobes ————— */}
      <Part on={stage >= 2} d={1}>
        {BAYS.map(({ z0, z1, open }, i) => (
          <path key={z0} className="fill" fill={open ? "var(--oak-side)" : i % 2 ? "var(--oak)" : "var(--oak-top)"} d={sideways(-3, z0, z1, 0.1, 2.95)} />
        ))}
        <path className="fill" fill="var(--ink-soft)" d={sideways(-3, 0, 3.6, 0, 0.1)} />
        <Line className="grain" d={GRAIN} />
      </Part>
      <Part on={stage >= 1}>
        <Line d={BAYS.map(({ z0, z1 }) => sideways(-3, z0, z1, 0.1, 2.95)).join("")} />
        <Line className="fine" d={line([-3, 2.48, 0], [-3, 2.48, 1.2]) + line([-3, 2.48, 1.8], [-3, 2.48, 3.6])} />
      </Part>
      <Part on={stage >= 3}>
        {/* Handles, and the shelves of the open bay. */}
        <Line className="bronze" d={[0.55, 0.65, 2.35, 2.45, 2.95, 3.05].map((z) => line([-2.97, 0.95, z], [-2.97, 1.6, z])).join("")} />
        <g className="solid">
          {[0.55, 1, 1.45, 1.9, 2.35].map((y) => <path key={y} fill="var(--oak-top)" d={sideways(-3, 1.2, 1.8, y, y + 0.05)} />)}
        </g>
      </Part>
      <Part on={stage >= 5} d={4}>
        <path className="fill" fill="var(--glow)" d={[0.55, 1, 1.45, 1.9, 2.35].map((y) => sideways(-3, 1.24, 1.76, y - 0.03, y)).join("")} />
        <g className="solid">
          <path fill="var(--sofa)" d={sideways(-3, 1.32, 1.52, 0.6, 0.82)} />
          <path fill="var(--linen)" d={sideways(-3, 1.4, 1.65, 1.05, 1.15) + sideways(-3, 1.43, 1.62, 1.15, 1.24)} />
          <path fill="var(--ink-soft)" d={sideways(-3, 1.3, 1.42, 1.5, 1.76)} />
          <path fill="var(--glow)" d={sideways(-3, 1.52, 1.64, 1.5, 1.68)} />
          <path fill="var(--leaf)" d={sideways(-3, 1.38, 1.6, 1.95, 2.14)} />
        </g>
      </Part>

      {/* ————— Right wall: shelving ————— */}
      <Part on={stage >= 2} d={2}>
        <path className="fill" fill="var(--oak-top)" d={sideways(3, 0.95, 2.9, 0.75, 2.8)} />
        <path className="fill" fill="var(--oak)" d={sideways(3, 0.95, 2.9, 0.08, 0.75)} />
      </Part>
      <Part on={stage >= 1}>
        <Line d={sideways(3, 0.95, 2.9, 0.08, 2.8)} />
        <Line className="fine" d={SHELF_Z.slice(1, 3).map((z) => line([3, 0.08, z], [3, 2.8, z])).join("") + SHELF_Y.slice(0, 4).map((y) => line([3, y, 0.95], [3, y, 2.9])).join("")} />
      </Part>
      <Part on={stage >= 3} d={1}>
        <g className="solid">
          {SHELF_Y.map((y) => <path key={y} fill="var(--oak-side)" d={sideways(2.98, 0.93, 2.92, y - 0.025, y + 0.025)} />)}
          {SHELF_Z.map((z) => <path key={z} fill="var(--oak-side)" d={sideways(2.98, z - 0.02, z + 0.02, 0.08, 2.8)} />)}
        </g>
        <Line className="bronze" d={[1.5, 1.7, 2.8].map((z) => line([2.96, 0.45, z], [2.96, 0.62, z])).join("")} />
      </Part>
      <Part on={stage >= 5} d={4}>
        <path className="fill" fill="var(--glow)" d={SHELF_Y.slice(1).map((y) => sideways(2.98, 0.98, 2.88, y - 0.06, y - 0.03)).join("")} />
        <g className="solid">
          {BOOKS.map(({ shelf, z, row }) => row.map(([height, width, tint], i) => {
            const from = z + row.slice(0, i).reduce((sum, book) => sum + book[1], 0);
            return <path key={`${shelf}${i}`} fill={`var(--${tint})`} d={sideways(2.97, from, from + width, SHELF_Y[shelf] + 0.03, SHELF_Y[shelf] + 0.03 + height)} />;
          }))}
          {/* A bowl, two vases, a framed picture and boxes between the books. */}
          <path fill="var(--stone)" d={sideways(2.97, 1.75, 1.95, 0.78, 1.08)} />
          <path fill="var(--sofa)" d={sideways(2.97, 2.4, 2.7, 0.78, 0.94) + sideways(2.97, 2.45, 2.65, 0.94, 1.05)} />
          <path fill="var(--linen)" d={sideways(2.97, 1.12, 1.4, 1.28, 1.6)} />
          <path fill="var(--oak-side)" d={sideways(2.97, 1.17, 1.35, 1.33, 1.55)} />
          <path fill="var(--ink-soft)" d={sideways(2.97, 2.45, 2.58, 1.28, 1.6)} />
          <path fill="var(--stone)" d={sideways(2.97, 1.75, 2.05, 1.78, 1.96) + sideways(2.97, 2.45, 2.56, 1.78, 2.08) + sideways(2.97, 2.6, 2.72, 1.78, 1.98)} />
          <path fill="var(--leaf)" d={sideways(2.97, 1.78, 1.96, 2.28, 2.5)} />
          <path fill="var(--linen)" d={sideways(2.97, 1.1, 1.4, 2.28, 2.42)} />
        </g>
      </Part>

      {/* ————— Floor ————— */}
      <Part on={stage >= 2}>
        <path className="fill" fill="var(--floor)" d={lying(-3, 3, 0, 5.6)} />
        <Line className="board" d={BOARDS} />
      </Part>
      <Part on>
        <Line d={facing(-3, 3, 0, 3.4)} />
        {[[-3, 3.4], [3, 3.4], [-3, 0], [3, 0]].map(([x, y]) => <Line key={`${x}${y}`} d={line([x, y, 0], [x, y, 3.3])} />)}
      </Part>

      {/* The survey: a metre grid and the main sizes. Gone once work begins. */}
      <Part on={survey}>
        <path className="fill grid" d={range(5).map((i) => line([i - 2, 0, 0], [i - 2, 0, 5])).join("") + range(5).map((i) => line([-3, 0, i + 1], [3, 0, i + 1])).join("")} />
      </Part>
      <Part on={survey} d={4}>
        <g className="fill measure">
          <path d="M160 152H640M160 146V158M640 146V158M170 133V405M164 133H176M164 405H176M456 178H604M456 173V183M604 173V183" />
          <text x="400" y="147">6000</text>
          <text transform="translate(188 280) rotate(-90)">3400</text>
          <text x="530" y="173">1850</text>
        </g>
      </Part>
      {/* Setting out: where the furniture will stand. */}
      <Part on={stage === 1} d={3}>
        <path className="fill plan" d={lying(-1.75, 1.75, 1.1, 4.95) + lying(-1.2, 1.2, 3.5, 4.4) + lying(-0.72, 0.72, 1.65, 2.4) + lying(1.6, 2.4, 2.1, 2.9) + facing(-2.3, 0.1, 0.12, 0.6, 0.45)} />
      </Part>

      {/* ————— Furniture, back to front ————— */}
      <Part on={stage >= 3}>
        <g className="solid">
          <path fill="var(--shade)" stroke="none" d={lying(-2.32, 0.14, 0, 0.55)} />
          <path fill="var(--ink-soft)" d={facing(-2.15, -2.1, 0, 0.15, 0.4) + facing(-0.1, -0.05, 0, 0.15, 0.4)} />
        </g>
        <Box x={[-2.3, 0.1]} y={[0.14, 0.62]} z={[0, 0.45]} tone="oak" />
        <Line className="fine" d={[-1.7, -1.1, -0.5].map((x) => line([x, 0.14, 0.45], [x, 0.62, 0.45])).join("") + line([-2.3, 0.56, 0.45], [0.1, 0.56, 0.45])} />
        <Line className="grain" d={[0.22, 0.31, 0.4, 0.48].map((y, i) => line([-2.27, y, 0.45], [-1.5, y + (i % 2 ? 0.015 : -0.015), 0.45], [-0.7, y, 0.45], [0.07, y + 0.01, 0.45])).join("")} />
      </Part>
      <Part on={stage >= 5} d={4}>
        {/* On the sideboard: lamp, books, a bowl and branches. */}
        <g className="solid">
          <path fill="var(--glow)" d="M206 316H232L238 340H200Z" /><path fill="var(--ink-soft)" d="M217 340H221V354H217ZM211 354H227V358H211Z" />
          <path fill="var(--linen)" d="M262 352H296V358H262Z" /><path fill="var(--sofa)" d="M265 346H293V352H265Z" />
          <path fill="var(--stone)" d="M316 348H346Q342 358 331 358T316 348Z" />
          <path fill="var(--ink)" d="M384 358Q376 346 384 334H394Q402 346 394 358Z" />
          <path fill="none" d="M389 334Q386 306 372 288M389 334Q392 304 406 284M389 334Q389 310 388 292M380 306L370 304M397 306L408 304M382 302L382 290" />
          <path fill="var(--leaf)" stroke="none" d={leaf(372, 288, -6, -10) + leaf(406, 284, 7, -10) + leaf(388, 292, 1, -12) + leaf(370, 304, -10, -3) + leaf(408, 304, 10, -4) + leaf(382, 290, -4, -10)} />
        </g>
      </Part>
      <Part on={stage >= 5} d={5}>
        {/* A tall plant in the corner by the window. */}
        <g className="solid">
          <path fill="none" d="M622 398Q620 350 608 318M622 398Q626 344 634 306M622 398Q622 356 622 326" />
          <path fill="var(--leaf)" d={leaf(608, 318, -14, -16) + leaf(612, 340, -20, -6) + leaf(622, 326, -2, -28) + leaf(634, 306, 6, -24) + leaf(630, 336, 14, -16) + leaf(618, 362, -16, -10) + leaf(626, 358, 14, -10)} />
          <path fill="var(--stone)" d="M608 392H637L633 418H612Z" />
        </g>
      </Part>

      <Part on={stage >= 3} d={1}>
        {/* Rug, with a double border. */}
        <g className="solid">
          <path fill="var(--rug)" d={lying(-1.75, 1.75, 1.1, 4.95)} />
          <path className="weave" d={lying(-1.64, 1.64, 1.24, 4.84) + lying(-1.56, 1.56, 1.32, 4.76)} />
        </g>
      </Part>
      <Part on={stage >= 3} d={3}>
        {/* Coffee table: stone top on a timber frame. */}
        <g className="solid">
          <path fill="var(--shade)" stroke="none" d={lying(-0.66, 0.66, 1.8, 2.55)} />
          {[-0.62, 0.56].map((x) => <path key={x} fill="var(--oak-side)" d={facing(x, x + 0.06, 0, 0.3, 2.35)} />)}
        </g>
        <Box x={[-0.72, 0.72]} y={[0.3, 0.37]} z={[1.65, 2.4]} tone="stone" />
      </Part>
      <Part on={stage >= 5} d={6}>
        <g className="solid">
          <path fill="var(--sofa)" d="M346 405L384 405 383 411 344 411Z" /><path fill="var(--linen)" d="M350 400L381 400 380 405 349 405Z" />
          <ellipse cx="436" cy="407" rx="17" ry="4" fill="var(--oak-top)" /><path fill="var(--ink-soft)" d="M430 406V393H437V406Z" /><circle cx="433.500" cy="389" r="2.500" fill="var(--glow)" />
        </g>
      </Part>
      <Part on={stage >= 3} d={4}>
        {/* Armchair, turned towards the table. */}
        <g className="solid">
          <path fill="var(--shade)" stroke="none" d={lying(1.55, 2.5, 2.05, 3.05)} />
          <path fill="var(--oak-side)" d={facing(1.66, 1.7, 0, 0.2, 2.86) + facing(2.3, 2.34, 0, 0.2, 2.86)} />
        </g>
        <Box x={[1.62, 2.4]} y={[0.18, 0.62]} z={[2.05, 2.2]} tone="linen" />
        <Box x={[2.24, 2.44]} y={[0.18, 0.92]} z={[2.05, 2.9]} tone="linen" />
        <Box x={[1.62, 2.26]} y={[0.18, 0.44]} z={[2.2, 2.78]} tone="linen" />
        <Box x={[1.62, 2.4]} y={[0.18, 0.62]} z={[2.76, 2.92]} tone="linen" />
        <Line className="fine" d={line([1.66, 0.24, 2.92], [2.36, 0.24, 2.92]) + line([1.62, 0.36, 2.2], [1.62, 0.36, 2.76])} />
      </Part>
      <Part on={stage >= 5} d={7}>
        {/* A cushion on the armchair. */}
        <g className="solid">
          <path fill="var(--sofa)" d="M612 388Q626 382 638 390L635 411Q622 415 610 409Z" />
        </g>
      </Part>
      <Part on={stage >= 3} d={5}>
        {/* Round pouffe. */}
        <g className="solid">
          <path fill="var(--oak-side)" d="M104 432V470A34 10 0 0 0 172 470V432Z" />
          <ellipse cx="138" cy="432" rx="34" ry="10" fill="var(--oak-top)" />
          <path fill="none" strokeWidth=".6" d="M120 441V478M138 442V480M156 441V478" />
        </g>
      </Part>

      {/* ————— Ring light ————— */}
      <Part on={stage >= 4} d={2}>
        <Line className="fine" d="M400 88V160M400 160L330 196M400 160L470 196M400 160L400 184" />
        <Line className="bronze" d="M390 88H410" />
        <ellipse className="line ring" pathLength={1} cx="400" cy="198" rx="76" ry="15" />
        <ellipse className="line bronze" pathLength={1} cx="400" cy="203" rx="76" ry="15" />
        <ellipse className="line bronze" pathLength={1} cx="400" cy="226" rx="46" ry="9" />
        <Line className="fine" d="M356 211V224M444 211V224M400 218V235" />
      </Part>
      <Part on={stage >= 5} d={1}>
        <ellipse className="fill halo" cx="400" cy="203" rx="73" ry="12" />
        <ellipse className="fill halo" cx="400" cy="227" rx="43" ry="7" />
      </Part>

      {/* ————— Sofa, nearest the viewer ————— */}
      <Part on={stage >= 5} d={6}>
        <g className="solid">
          <path fill="var(--glow)" d="M232 398Q252 387 276 393L282 440H228Z" />
          <path fill="var(--oak-top)" d="M268 403Q288 392 306 399L310 440H266Z" />
          <path fill="var(--linen)" d="M508 398Q534 386 558 396L562 440H504Z" />
        </g>
      </Part>
      <Part on={stage >= 3} d={6}>
        <g className="solid">
          <path fill="var(--shade)" stroke="none" d={lying(-1.18, 1.18, 4, 4.6)} />
          {[-1.08, 1.02].map((x) => <path key={x} fill="var(--ink-soft)" d={facing(x, x + 0.06, 0, 0.12, 4.36)} />)}
          {/* Seat back and its three cushions, then the arms in front. */}
          <path fill="var(--sofa-top)" d="M216 426Q216 414 230 414H570Q584 414 584 426Z" />
          <path fill="var(--sofa)" d="M214 528V432Q214 421 226 421H574Q586 421 586 432V528Z" />
          <path fill="var(--sofa-side)" d="M184 528V460Q184 446 199 446Q215 446 215 460V528Z" />
          <path fill="var(--sofa-side)" d="M616 528V460Q616 446 601 446Q585 446 585 460V528Z" />
        </g>
        <Line className="stitch" d="M338 422Q335 474 338 528M462 422Q465 474 462 528M218 434Q278 428 335 434Q400 428 465 434Q522 428 582 434M216 517H584" />
        <Line className="stitch" d="M189 528V462Q189 452 199 451M611 528V462Q611 452 601 451" />
      </Part>
      <Part on={stage >= 5} d={7}>
        {/* A throw over the back of the sofa. */}
        <g className="solid">
          <path fill="var(--linen)" d="M478 414H546L550 421 553 492H484L480 421Z" />
          <path className="weave" d={"M481 436H551M481 440H551M483 474H552M483 478H552" + range(10).map((i) => `M${486 + i * 7.2} 492v9`).join("")} />
        </g>
      </Part>
    </svg>
  );
}
