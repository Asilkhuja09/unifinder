import { useId, type CSSProperties, type ReactNode } from "react";
import type { RootId } from "@/lib/direction";

/**
 * One illustration per root direction. Drawn in the site's gold and teal on a glowing disc, so they
 * sit on the dark theme without any image files. Motion is CSS only and switches off with
 * prefers-reduced-motion (see dir-* in styles.css).
 */

const GOLD = "var(--gold)";
const SOFT = "var(--gold-soft)";
const TEAL = "var(--accent)";
const PANEL = "color-mix(in oklab, var(--velvet) 80%, transparent)";

const center: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

function Frame({ label, children }: { label: string; children: (gold: string) => ReactNode }) {
  const uid = useId().replace(/:/g, "");
  const glow = `${uid}-glow`;
  const gold = `${uid}-gold`;
  return (
    <svg viewBox="0 0 240 240" role="img" aria-label={label} className="size-full overflow-visible">
      <defs>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0" style={{ stopColor: GOLD, stopOpacity: 0.3 }} />
          <stop offset="0.65" style={{ stopColor: TEAL, stopOpacity: 0.08 }} />
          <stop offset="1" style={{ stopColor: GOLD, stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id={gold} gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="200" y2="200">
          <stop offset="0" style={{ stopColor: SOFT }} />
          <stop offset="1" style={{ stopColor: GOLD }} />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="116" fill={`url(#${glow})`} />
      <circle
        cx="120"
        cy="120"
        r="104"
        fill="none"
        stroke={GOLD}
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeDasharray="1.5 8"
        strokeLinecap="round"
        className="dir-spin"
        style={center}
      />
      <circle
        cx="120"
        cy="120"
        r="88"
        fill="none"
        stroke={GOLD}
        strokeOpacity="0.14"
        strokeWidth="1"
      />
      {children(`url(#${gold})`)}
    </svg>
  );
}

const f = (n: number) => n.toFixed(1);

/** Outline of a toothed wheel. */
function gearPath(
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  teeth: number,
  rot = 0,
): string {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = rot + i * step;
    for (const [r, d] of [
      [inner, -0.31],
      [outer, -0.17],
      [outer, 0.17],
      [inner, 0.31],
    ] as const) {
      pts.push(`${f(cx + r * Math.cos(a + d * step))} ${f(cy + r * Math.sin(a + d * step))}`);
    }
  }
  return `M${pts.join(" L")} Z`;
}

function Tech() {
  const pins = [0, 1, 2, 3];
  return (
    <Frame label="Circuit chip">
      {(gold) => (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* circuit traces */}
          <g stroke={TEAL} strokeWidth="1.6" strokeOpacity="0.85">
            <path d="M98 84 V64 H66 V50" className="dir-draw" pathLength={1} />
            <path
              d="M128 84 V58 H168 V74"
              className="dir-draw"
              pathLength={1}
              style={{ animationDelay: "0.35s" }}
            />
            <path
              d="M156 106 H178 V132 H196"
              className="dir-draw"
              pathLength={1}
              style={{ animationDelay: "0.5s" }}
            />
            <path
              d="M84 134 H60 V160 H44"
              className="dir-draw"
              pathLength={1}
              style={{ animationDelay: "0.65s" }}
            />
            <path
              d="M113 156 V178 H150 V192"
              className="dir-draw"
              pathLength={1}
              style={{ animationDelay: "0.8s" }}
            />
          </g>
          <g fill={TEAL}>
            <circle cx="66" cy="50" r="3.4" className="dir-twinkle" />
            <circle
              cx="168"
              cy="74"
              r="3.4"
              className="dir-twinkle"
              style={{ animationDelay: "0.6s" }}
            />
            <circle
              cx="196"
              cy="132"
              r="3.4"
              className="dir-twinkle"
              style={{ animationDelay: "1.2s" }}
            />
            <circle
              cx="44"
              cy="160"
              r="3.4"
              className="dir-twinkle"
              style={{ animationDelay: "0.3s" }}
            />
            <circle
              cx="150"
              cy="192"
              r="3.4"
              className="dir-twinkle"
              style={{ animationDelay: "0.9s" }}
            />
          </g>
          {/* pins */}
          <g stroke={gold} strokeWidth="3">
            {pins.map((i) => (
              <g key={i}>
                <path d={`M${98 + i * 15} 84 V70`} />
                <path d={`M${98 + i * 15} 156 V170`} />
                <path d={`M84 ${98 + i * 15} H70`} />
                <path d={`M156 ${98 + i * 15} H170`} />
              </g>
            ))}
          </g>
          {/* package */}
          <rect
            x="84"
            y="84"
            width="72"
            height="72"
            rx="11"
            fill={PANEL}
            stroke={gold}
            strokeWidth="2.6"
          />
          <rect x="99" y="99" width="42" height="42" rx="6" stroke={TEAL} strokeWidth="1.8" />
          <path
            d="M111 114 L103 120 L111 126 M129 114 L137 120 L129 126"
            stroke={gold}
            strokeWidth="2.4"
          />
          <path d="M123 112 L117 128" stroke={SOFT} strokeWidth="2.4" />
        </g>
      )}
    </Frame>
  );
}

function Engineering() {
  return (
    <Frame label="Interlocking gears">
      {(gold) => (
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          {/* big gear */}
          <g className="dir-spin-slow" style={center}>
            <path d={gearPath(102, 132, 52, 41, 12)} fill={PANEL} stroke={gold} strokeWidth="2.6" />
            <circle cx="102" cy="132" r="27" stroke={TEAL} strokeWidth="1.6" strokeOpacity="0.8" />
            <circle cx="102" cy="132" r="9" fill={gold} />
            {[0, 1, 2, 3, 4].map((i) => {
              const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
              return (
                <circle
                  key={i}
                  cx={102 + 18 * Math.cos(a)}
                  cy={132 + 18 * Math.sin(a)}
                  r="3"
                  fill={TEAL}
                />
              );
            })}
          </g>
          {/* small gear, offset by half a tooth so the teeth mesh */}
          <g className="dir-spin-rev" style={center}>
            <path
              d={gearPath(166, 78, 30, 23, 8, Math.PI / 8)}
              fill={PANEL}
              stroke={gold}
              strokeWidth="2.4"
            />
            <circle cx="166" cy="78" r="12" stroke={TEAL} strokeWidth="1.6" strokeOpacity="0.8" />
            <circle cx="166" cy="78" r="5" fill={gold} />
          </g>
          {/* dimension marks */}
          <g stroke={SOFT} strokeOpacity="0.55" strokeWidth="1.2">
            <path d="M50 198 H154" />
            <path d="M50 193 V203 M154 193 V203" />
          </g>
        </g>
      )}
    </Frame>
  );
}

function Life() {
  const rungs: ReactNode[] = [];
  const a: string[] = [];
  const b: string[] = [];
  for (let y = 50; y <= 190; y += 3) {
    const ph = ((y - 50) / 140) * Math.PI * 4;
    const dx = 30 * Math.sin(ph);
    a.push(`${a.length ? "L" : "M"}${f(120 + dx)} ${y}`);
    b.push(`${b.length ? "L" : "M"}${f(120 - dx)} ${y}`);
  }
  for (let y = 56; y <= 186; y += 13) {
    const ph = ((y - 50) / 140) * Math.PI * 4;
    const dx = 30 * Math.sin(ph);
    rungs.push(
      <path
        key={y}
        d={`M${f(120 + dx)} ${y} H${f(120 - dx)}`}
        stroke={SOFT}
        strokeOpacity={0.25 + 0.55 * Math.abs(Math.cos(ph))}
        strokeWidth="2"
      />,
    );
  }
  return (
    <Frame label="DNA helix">
      {(gold) => (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g className="dir-sway" style={center}>
            {rungs}
            <path
              d={a.join(" ")}
              stroke={gold}
              strokeWidth="3.6"
              className="dir-draw"
              pathLength={1}
            />
            <path
              d={b.join(" ")}
              stroke={TEAL}
              strokeWidth="3.6"
              className="dir-draw"
              pathLength={1}
              style={{ animationDelay: "0.25s" }}
            />
          </g>
          {/* leaf */}
          <g className="dir-float" style={center}>
            <path
              d="M178 112 C176 86 192 70 214 68 C216 92 202 112 178 112 Z"
              fill={PANEL}
              stroke={gold}
              strokeWidth="2.2"
            />
            <path d="M180 110 C192 98 200 88 208 76" stroke={TEAL} strokeWidth="1.6" />
          </g>
          {/* cells */}
          <circle
            cx="62"
            cy="86"
            r="11"
            fill={PANEL}
            stroke={TEAL}
            strokeWidth="2"
            className="dir-twinkle"
          />
          <circle cx="62" cy="86" r="4" fill={TEAL} />
          <circle
            cx="76"
            cy="160"
            r="7"
            fill={PANEL}
            stroke={gold}
            strokeWidth="2"
            className="dir-twinkle"
            style={{ animationDelay: "0.8s" }}
          />
          <circle
            cx="188"
            cy="170"
            r="9"
            fill={PANEL}
            stroke={gold}
            strokeWidth="2"
            className="dir-twinkle"
            style={{ animationDelay: "1.4s" }}
          />
        </g>
      )}
    </Frame>
  );
}

function Humanities() {
  const xs = [68, 94, 120, 146, 172];
  return (
    <Frame label="Classical building with columns">
      {(gold) => (
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M120 56 L192 94 H48 Z"
            fill={PANEL}
            stroke={gold}
            strokeWidth="2.6"
            className="dir-draw"
            pathLength={1}
          />
          <circle cx="120" cy="82" r="6" fill={gold} className="dir-twinkle" />
          <rect
            x="54"
            y="94"
            width="132"
            height="9"
            rx="1.5"
            fill={PANEL}
            stroke={gold}
            strokeWidth="2.2"
          />
          {xs.map((x, i) => (
            <g key={x}>
              <rect
                x={x - 6}
                y="103"
                width="12"
                height="56"
                fill={PANEL}
                stroke={gold}
                strokeWidth="2"
              />
              <path
                d={`M${x - 2} 108 V154 M${x + 2} 108 V154`}
                stroke={TEAL}
                strokeOpacity="0.7"
                strokeWidth="1.2"
              />
              {i === 2 && <path d={`M${x - 9} 103 h18`} stroke={SOFT} strokeWidth="2" />}
            </g>
          ))}
          <rect
            x="46"
            y="159"
            width="148"
            height="8"
            rx="1.5"
            fill={PANEL}
            stroke={gold}
            strokeWidth="2.2"
          />
          <rect
            x="38"
            y="167"
            width="164"
            height="8"
            rx="1.5"
            fill={PANEL}
            stroke={gold}
            strokeWidth="2.2"
          />
          {/* laurel dots */}
          <g fill={TEAL}>
            <circle cx="58" cy="52" r="2.6" className="dir-twinkle" />
            <circle
              cx="182"
              cy="52"
              r="2.6"
              className="dir-twinkle"
              style={{ animationDelay: "0.7s" }}
            />
            <circle
              cx="42"
              cy="78"
              r="2"
              className="dir-twinkle"
              style={{ animationDelay: "1.1s" }}
            />
            <circle
              cx="198"
              cy="78"
              r="2"
              className="dir-twinkle"
              style={{ animationDelay: "0.4s" }}
            />
          </g>
        </g>
      )}
    </Frame>
  );
}

function Creative() {
  return (
    <Frame label="Paint palette and brush">
      {(gold) => (
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <g className="dir-float" style={center}>
            <path
              d="M118 48 C72 48 40 82 40 122 C40 164 76 194 120 194 C138 194 144 182 137 171 C130 160 137 148 152 148 H176 C200 148 210 130 204 108 C195 71 162 48 118 48 Z"
              fill={PANEL}
              stroke={gold}
              strokeWidth="2.8"
            />
            <circle cx="88" cy="158" r="10" stroke={gold} strokeWidth="2.2" />
            <circle cx="92" cy="94" r="9.5" fill={GOLD} stroke="none" />
            <circle cx="122" cy="76" r="9.5" fill={TEAL} stroke="none" />
            <circle cx="156" cy="88" r="9.5" fill={SOFT} stroke="none" />
            <circle cx="176" cy="118" r="9.5" fill="var(--primary)" stroke="none" />
            <circle cx="70" cy="124" r="9.5" fill={TEAL} fillOpacity="0.55" stroke="none" />
          </g>
          {/* brush */}
          <g transform="translate(176 170) rotate(-38)">
            <rect x="-5" y="-2" width="10" height="62" rx="5" fill={gold} stroke="none" />
            <rect
              x="-7"
              y="-14"
              width="14"
              height="12"
              rx="2"
              fill={PANEL}
              stroke={gold}
              strokeWidth="2"
            />
            <path
              d="M-7 -14 C-7 -32 -1 -42 0 -52 C1 -42 7 -32 7 -14 Z"
              fill={TEAL}
              stroke={gold}
              strokeWidth="1.6"
            />
          </g>
          <path
            d="M56 206 C84 196 110 214 140 204"
            stroke={TEAL}
            strokeWidth="3"
            strokeOpacity="0.7"
            className="dir-draw"
            pathLength={1}
          />
        </g>
      )}
    </Frame>
  );
}

function Quant() {
  // [x, wick low, wick high, body top, body bottom, up?]
  const candles: Array<[number, number, number, number, number, boolean]> = [
    [76, 134, 176, 146, 166, true],
    [102, 118, 164, 128, 152, true],
    [128, 122, 156, 130, 148, false],
    [154, 96, 146, 104, 134, true],
    [180, 72, 130, 80, 118, true],
  ];
  return (
    <Frame label="Rising market chart">
      {(gold) => (
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M54 186 H196 M54 186 V70" stroke={SOFT} strokeOpacity="0.4" strokeWidth="1.6" />
          <g stroke={SOFT} strokeOpacity="0.14" strokeWidth="1">
            <path d="M54 158 H196 M54 130 H196 M54 102 H196" />
          </g>
          {candles.map(([x, lo, hi, top, bottom, up], i) => (
            <g key={x} className="dir-rise" style={{ ...center, animationDelay: `${i * 0.12}s` }}>
              <path d={`M${x} ${lo} V${hi}`} stroke={up ? gold : TEAL} strokeWidth="2.2" />
              <rect
                x={x - 8}
                y={top}
                width="16"
                height={bottom - top}
                rx="2.5"
                fill={up ? gold : PANEL}
                stroke={up ? gold : TEAL}
                strokeWidth="2"
              />
            </g>
          ))}
          <path
            d="M64 122 L100 100 L128 106 L156 76 L186 48"
            stroke={SOFT}
            strokeWidth="3"
            className="dir-draw"
            pathLength={1}
            style={{ animationDelay: "0.5s" }}
          />
          <path d="M172 46 H188 V62" stroke={SOFT} strokeWidth="3" />
          <g className="dir-float" style={center}>
            <circle cx="62" cy="60" r="16" fill={PANEL} stroke={gold} strokeWidth="2.4" />
            <circle cx="62" cy="60" r="9.5" stroke={TEAL} strokeWidth="1.6" />
            <path d="M62 54 V66 M57.5 57 H66.5 M57.5 63 H66.5" stroke={gold} strokeWidth="1.8" />
          </g>
        </g>
      )}
    </Frame>
  );
}

const ART: Record<RootId, () => ReactNode> = {
  tech: Tech,
  engineering: Engineering,
  life: Life,
  humanities: Humanities,
  creative: Creative,
  quant: Quant,
};

export function DirectionArt({ root, className }: { root: RootId; className?: string }) {
  const Art = ART[root];
  return (
    <div className={className} aria-hidden={false}>
      <Art />
    </div>
  );
}
