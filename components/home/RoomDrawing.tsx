/**
 * A room that builds up over the six stages in content/process.ts: the bare
 * shell, the working drawing, the materials, the furniture, the site work,
 * and the finished room with its lights on. Everything up to `stage` (0 to
 * 5) is shown; the drawing-in is CSS (see "Room drawing" in globals.css).
 */
export function RoomDrawing({ stage }: { stage: number }) {
  const at = (n: number) => `part${stage >= n ? " is-on" : ""}`;
  // The left wall runs back in perspective: top and bottom edge at a given x.
  const top = (x: number) => 130 - (160 - x) * 0.625;
  const bottom = (x: number) => 430 + (160 - x) * 1.0625;
  const doors = [160, 134, 101, 58, 2];

  return (
    <svg viewBox="0 0 800 620" className="room" aria-hidden="true" focusable="false">
      {/* 3 Materials: laid first so every line stays on top. */}
      <g className={at(2)}>
        <polygon className="fill" fill="var(--room-floor)" points="160,430 640,430 800,600 800,620 0,620 0,600" />
        {doors.slice(0, -1).map((x, i) => (
          <polygon key={x} className="fill" style={{ "--d": i } as React.CSSProperties} fill={i % 2 ? "var(--room-oak)" : "var(--room-oak-2)"}
            points={`${x},${top(x)} ${doors[i + 1]},${top(doors[i + 1])} ${doors[i + 1]},${bottom(doors[i + 1])} ${x},${bottom(x)}`} />
        ))}
        <rect className="fill" fill="var(--room-stone)" x="190" y="165" width="210" height="265" />
        <path className="line thin" pathLength={1} d="M190 215 C240 235 262 190 312 228 S372 262 400 240" />
        <path className="line thin" pathLength={1} d="M205 430 C232 372 282 366 300 318 S372 300 400 322" />
      </g>

      {/* 6 Handover: evening outside, lights on inside. */}
      <g className={at(5)}>
        <rect className="fill" fill="var(--room-dusk)" x="436" y="170" width="164" height="260" />
        <polygon className="fill" fill="var(--room-light)" points="216,108 584,108 686,48 114,48" />
      </g>

      {/* 1 Brief: the empty shell and its measurements. */}
      <g className={at(0)}>
        <rect className="line" pathLength={1} x="160" y="130" width="480" height="300" />
        <path className="line" pathLength={1} d="M160 130 L0 30" />
        <path className="line" pathLength={1} d="M640 130 L800 30" />
        <path className="line" pathLength={1} d="M160 430 L0 600" />
        <path className="line" pathLength={1} d="M640 430 L800 600" />
      </g>
      <g className={`part${stage <= 1 ? " is-on" : ""}`}>
        <path className="fill measure" d="M160 452 H640 M160 445 V459 M640 445 V459" />
        <path className="fill measure" d="M662 130 V430 M655 130 H669 M655 430 H669" />
      </g>

      {/* 2 Drawings: joinery, window and ceiling set out. */}
      <g className={at(1)}>
        {doors.map((x) => <path key={x} className="line" pathLength={1} d={`M${x} ${top(x)} V${bottom(x)}`} />)}
        <rect className="line" pathLength={1} x="190" y="165" width="210" height="265" />
        <rect className="line" pathLength={1} x="436" y="170" width="164" height="260" />
        <path className="line" pathLength={1} d="M518 170 V430 M436 250 H600" />
        <path className="line" pathLength={1} d="M216 108 H584 L686 48 H114 Z" />
        <path className="line" pathLength={1} d="M668 160 L772 96 V528 L668 458 Z" />
      </g>

      {/* 4 Factory: what the workshop makes. */}
      <g className={at(3)}>
        <path className="line" pathLength={1} d="M668 235 L772 204 M668 310 L772 312 M668 385 L772 420" />
        <path className="line bronze" pathLength={1} d="M139 262 V316 M129 262 V318 M65 256 V340 M50 254 V344" />
        <g className="fill" style={{ "--d": 1 } as React.CSSProperties}>
          <rect fill="var(--room-oak-2)" stroke="var(--ink)" x="180" y="378" width="230" height="46" />
          <path fill="none" stroke="var(--ink)" d="M257 378 V424 M333 378 V424" />
        </g>
        <g className="fill" style={{ "--d": 2 } as React.CSSProperties} stroke="var(--ink)">
          <polygon fill="var(--room-rug)" stroke="none" points="262,474 560,474 652,606 168,606" />
          <rect fill="var(--room-stone)" x="338" y="474" width="146" height="13" />
          <path fill="none" d="M352 487 V512 M470 487 V512" />
          <path fill="var(--room-sofa)" d="M246 592 V528 Q246 516 258 516 H290 V508 Q290 500 298 500 H524 Q532 500 532 508 V516 H564 Q576 516 576 528 V592 Z" />
          <path fill="none" d="M290 516 V592 M532 516 V592 M411 500 V592" />
        </g>
      </g>

      {/* 5 Site: ceiling, curtains and the light fitting go in. */}
      <g className={at(4)}>
        <path className="line" pathLength={1} d="M240 98 H560 L640 54 H160 Z" />
        <g className="fill" fill="var(--paper)" stroke="var(--ink)">
          <path d="M424 160 H462 Q456 300 466 430 H424 Z M437 160 V430 M449 160 Q446 300 451 430" />
          <path d="M612 160 H574 Q580 300 570 430 H612 Z M599 160 V430 M587 160 Q590 300 585 430" />
        </g>
        <path className="line bronze" pathLength={1} d="M356 78 V206 M444 78 V206" />
        <ellipse className="line bronze ring" pathLength={1} cx="400" cy="208" rx="74" ry="15" />
        <ellipse className="line bronze" pathLength={1} cx="400" cy="232" rx="46" ry="9" />
      </g>

      {/* 6 Handover, in front of the furniture: the last things in. */}
      <g className={at(5)}>
        <g className="fill" style={{ "--d": 2 } as React.CSSProperties} stroke="var(--ink)">
          <rect fill="var(--paper)" x="238" y="250" width="112" height="82" />
          <path fill="none" stroke="var(--bronze)" d="M250 318 Q276 268 300 300 T340 270" />
          <path fill="var(--room-light)" d="M690 268 h22 v38 h-22 Z M728 356 h26 v52 h-26 Z M694 200 h18 v28 h-18 Z" />
          <path fill="var(--ink)" d="M392 378 v-22 h14 v22 Z" />
          <path fill="none" d="M399 356 q-3 -28 -16 -40 M399 356 q2 -32 12 -46 M399 356 q0 -24 -2 -52" />
          <rect fill="var(--room-light)" x="306" y="524" width="54" height="34" transform="rotate(-6 333 541)" />
          <rect fill="var(--room-oak)" x="462" y="524" width="54" height="34" transform="rotate(5 489 541)" />
        </g>
      </g>
    </svg>
  );
}
