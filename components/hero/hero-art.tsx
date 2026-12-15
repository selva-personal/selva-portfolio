import s from "./hero.module.css";

/*
 * The artwork around the portrait is drawn on the portrait's own 410 x 444
 * frame and spills out of it, so everything scales with the photo.
 */
const FRAME = "0 0 410 444";
const ORBIT = "translate(171 311) rotate(-12.7)";

/** Where the light breaks past the arm: a hot core, streaks and sparks. */
export function Flare({ className }: { className: string }) {
  return (
    <svg viewBox={FRAME} aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="streak">
          <stop stopColor="#f6f0ff" />
          <stop offset="0.35" stopColor="#a58bff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#4a3bff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="disc" x1="0.1" y1="0.6" x2="0.9" y2="0.4">
          <stop stopColor="#5a1ee0" stopOpacity="0" />
          <stop offset="0.6" stopColor="#5a1ee0" stopOpacity="0.3" />
          <stop offset="1" stopColor="#3a1fe0" stopOpacity="0.1" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>
      {/* The edge of a larger, darker disc behind the pane. */}
      <path
        d="M-190 372C-150 250-40 160 90 128C160 112 240 180 200 300Z"
        fill="url(#disc)"
      />
      <g transform="translate(10 344)" fill="url(#streak)" filter="url(#soft)">
        {[
          [7, 112, 2.6],
          [-13, 96, 1.6],
          [-27, 74, 1.3],
          [22, 84, 1.5],
          [-52, 50, 1.2],
          [41, 58, 1.1],
        ].map(([angle, length, width]) => (
          <ellipse
            key={angle}
            rx={length}
            ry={width}
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
      {[
        [-31, 335, 1.9],
        [-74, 347, 1.1],
        [-58, 312, 0.9],
        [-92, 322, 1.2],
        [-40, 378, 1.1],
        [-110, 366, 0.8],
        [-20, 300, 1],
        [424, 318, 1.2],
        [398, 340, 0.9],
        [446, 296, 0.8],
      ].map(([x, y, r]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={r} fill="#cdbfff" />
      ))}
    </svg>
  );
}

/** The tilted, rounded pane of light behind the shoulders. */
export function LitPanel({ className }: { className: string }) {
  const pane = { width: 339, height: 236, rx: 34 };
  return (
    <svg viewBox={FRAME} aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="pane-fill" x1="0" y1="0.2" x2="1" y2="0.7">
          <stop stopColor="#3d0aa0" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="#2a10c4" stopOpacity="0.6" />
          <stop offset="1" stopColor="#2f5cff" />
        </linearGradient>
        <linearGradient id="pane-edge" x1="0" y1="0" x2="1" y2="0.3">
          <stop stopColor="#c45cff" />
          <stop offset="0.5" stopColor="#7a4bff" />
          <stop offset="1" stopColor="#5fa0ff" />
        </linearGradient>
        <filter id="pane-glow" x="-30%" y="-40%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>
      <g transform="translate(43 144) rotate(-12.6)" fill="none">
        <rect
          {...pane}
          stroke="url(#pane-edge)"
          strokeWidth="13"
          filter="url(#pane-glow)"
        />
        <rect {...pane} fill="url(#pane-fill)" />
        <rect {...pane} stroke="url(#pane-edge)" strokeWidth="3.2" />
        <rect {...pane} stroke="#e8dcff" strokeOpacity="0.55" strokeWidth="1" />
      </g>
    </svg>
  );
}

function RingColour({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="-329" x2="329" gradientUnits="userSpaceOnUse">
      <stop stopColor="#a44bff" />
      <stop offset="0.35" stopColor="#4a22e8" />
      <stop offset="0.62" stopColor="#3f6bff" />
      <stop offset="0.88" stopColor="#8d96ff" />
      <stop offset="1" stopColor="#6a4bff" />
    </linearGradient>
  );
}

/** The far side of the orbit, drawn before the portrait. */
export function RingBack({ className }: { className: string }) {
  return (
    <svg viewBox={FRAME} aria-hidden="true" className={className}>
      <defs>
        <RingColour id="ring-back" />
      </defs>
      <g transform={ORBIT}>
        <path
          d="M-329 0A329 62 0 0 1 329 0L321 0A321 57 0 0 0-321 0Z"
          fill="url(#ring-back)"
          opacity="0.85"
        />
        <path
          d="M326 0A326 59 0 0 0-326 0"
          pathLength="50"
          className={`${s.comet} ${s.cometBack}`}
        />
      </g>
    </svg>
  );
}

/** The near side, drawn over the shirt. */
export function RingFront({ className }: { className: string }) {
  return (
    <svg viewBox={FRAME} aria-hidden="true" className={className}>
      <defs>
        <RingColour id="ring-front" />
        <filter id="ring-glow" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g transform={ORBIT}>
        <path
          d="M-326 0A326 57 0 0 0 326 0"
          fill="none"
          stroke="url(#ring-front)"
          strokeWidth="13"
          opacity="0.75"
          filter="url(#ring-glow)"
        />
        <path
          d="M-329 0A329 62 0 0 0 329 0L321 0A321 50 0 0 1-321 0Z"
          fill="url(#ring-front)"
        />
        <path
          d="M-316 8A320 50 0 0 0 316 8"
          fill="none"
          stroke="#c9d2ff"
          strokeOpacity="0.6"
          strokeWidth="0.9"
        />
        <path
          d="M-325 0A325 56 0 0 0 325 0"
          pathLength="50"
          className={`${s.comet} ${s.cometFront}`}
        />
      </g>
    </svg>
  );
}

const stars = [
  [5.2, 18, 2], [7.6, 11, 2], [5.1, 91, 5], [12, 60, 1.5], [38.5, 73, 2.5],
  [44, 12, 1.5], [52, 39, 2], [49, 86, 2], [54, 26, 2], [57.5, 8, 1.5],
  [86, 12, 1.5], [91, 58, 2], [88, 68, 2.5], [95, 33, 1.5], [83.5, 46, 1.5],
];

/** Corner sweeps, dots and stars: the light that frames the window. */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className={s.backdrop}>
      <svg viewBox="0 0 138 153" className={s.cornerLeft}>
        <defs>
          <linearGradient id="corner" x1="0.1" y1="0" x2="0.45" y2="1">
            <stop stopColor="#7a14f0" />
            <stop offset="0.5" stopColor="#4a0cc8" />
            <stop offset="1" stopColor="#12043c" />
          </linearGradient>
          <linearGradient id="corner-edge" x1="1" y1="0" x2="0" y2="1">
            <stop stopColor="#c45cff" />
            <stop offset="0.45" stopColor="#ff9bf0" />
            <stop offset="1" stopColor="#4a22e8" />
          </linearGradient>
        </defs>
        <path d="M0 0H138C112 46 66 108 0 153Z" fill="url(#corner)" />
        <path
          d="M138 0C112 46 66 108 0 153"
          fill="none"
          stroke="url(#corner-edge)"
          strokeWidth="1.4"
        />
      </svg>
      <svg viewBox="0 0 200 360" className={s.cornerRight}>
        <defs>
          <linearGradient id="sweep" x1="1" y1="0" x2="0.2" y2="1">
            <stop stopColor="#3a0fb0" />
            <stop offset="0.6" stopColor="#16064e" stopOpacity="0.7" />
            <stop offset="1" stopColor="#16064e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M128 0C112 120 60 240 0 330C90 290 170 190 200 96V0Z"
          fill="url(#sweep)"
          opacity="0.7"
        />
        <path
          d="M144 0C130 90 100 160 62 222C130 180 182 108 200 48V0Z"
          fill="url(#sweep)"
        />
      </svg>
      <div className={`${s.dots} ${s.dotsLeft}`} />
      <div className={`${s.dots} ${s.dotsRight}`} />
      {stars.map(([x, y, size]) => (
        <span
          key={`${x}-${y}`}
          className={s.star}
          style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
        />
      ))}
    </div>
  );
}
