import { LAND, MAP } from "./map-dots";
import { CityClock } from "./city-clock";

/**
 * Visuals for the three LP annexes. Server components (the clocks are a small client island).
 * Data colours validated with the dataviz palette checks on a white surface:
 *   blue #2a5596 · gold #cc9c1a (Israel · Argentina), slate #7c8798 for a third region. Values live in globals.css.
 * Every chart has a legend or direct labels, and a table view (visible or visually hidden).
 */
export const C = { blue: "var(--color-data-1)", gold: "var(--color-data-2)", slate: "var(--color-data-3)", neutral: "var(--color-data-0)" };

/* ------------------------------------------------------------ power law */
export function DotGrid({ groups, annotation, title }: { groups: readonly { label: string; n: number }[]; annotation: string; title: string }) {
  // The few winners in Malbec red (Hagai, Dec 2026); the rest neutral and slate.
  const colors = [C.neutral, C.slate, "var(--color-accent)"];
  const dots = groups.flatMap((g, gi) => Array.from({ length: g.n }, () => gi));
  return (
    <figure className="rounded-xl border border-line bg-paper p-5 sm:p-7">
      <figcaption className="eyebrow">{title}</figcaption>
      <div className="mt-5 grid gap-8 md:grid-cols-[minmax(0,22rem)_1fr] md:items-center">
        <div role="img" aria-label={groups.map((g) => `${g.n} ${g.label}`).join("; ")} className="grid grid-cols-10 gap-1.5">
          {dots.map((gi, i) => (
            <span key={i} title={groups[gi].label} className={`aspect-square rounded-full ${gi === 2 ? "ring-2 ring-offset-2 ring-offset-paper" : ""}`} style={{ background: colors[gi], ...(gi === 2 ? { ["--tw-ring-color" as string]: "var(--color-accent)" } : {}) }} />
          ))}
        </div>
        <ul className="space-y-4">
          {groups.map((g, gi) => (
            <li key={g.label} className="flex items-baseline gap-3">
              <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: colors[gi] }} />
              <span className="font-display text-3xl tabular-nums text-heading">{g.n}</span>
              <span className="text-sm leading-relaxed text-muted">{g.label}</span>
            </li>
          ))}
          <li className="border-t border-line pt-4 font-display text-lg italic text-accent">{annotation}</li>
        </ul>
      </div>
    </figure>
  );
}

/* --------------------------------------------- grouped bars (two series) */
export function GroupedBars({ title, horizons, series, pick, tableLabel, decimal = "." }: {
  title: string; horizons: readonly string[]; series: readonly { name: string; values: readonly number[] }[];
  pick: readonly number[]; tableLabel: string; decimal?: string;
}) {
  const shown = series.slice(0, 2);
  const colors = [C.slate, C.blue];
  const max = Math.max(...shown.flatMap((s) => pick.map((i) => s.values[i])));
  const top = Math.ceil(max / 5) * 5;
  const fmt = (v: number) => `${v.toFixed(1).replace(".", decimal)}%`;
  return (
    <figure className="rounded-xl border border-line bg-paper p-5 sm:p-7">
      <figcaption className="eyebrow">{title}</figcaption>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs uppercase tracking-[0.14em] text-muted">
        {shown.map((s, i) => <span key={s.name} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: colors[i] }} />{s.name}</span>)}
      </div>
      <div aria-hidden className="mt-6 grid h-56 grid-cols-4 items-end gap-4 border-b border-line sm:gap-8">
        {pick.map((hi) => (
          <div key={hi} className="flex h-full items-end justify-center gap-1.5">
            {shown.map((s, si) => (
              <div key={s.name} className="flex h-full w-full max-w-12 flex-col justify-end" title={`${s.name}, ${horizons[hi]}: ${fmt(s.values[hi])}`}>
                <span className="mb-1 text-center text-xs tabular-nums text-ink">{fmt(s.values[hi])}</span>
                <span className="rounded-t" style={{ height: `${(s.values[hi] / top) * 100}%`, background: colors[si] }} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-2 grid grid-cols-4 gap-4 text-center text-xs text-muted sm:gap-8">
        {pick.map((hi) => <span key={hi}>{horizons[hi]}</span>)}
      </div>
      <details className="mt-6 text-sm">
        <summary className="cursor-pointer text-accent underline">{tableLabel}</summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.12em] text-gold-deep">
              <tr><th scope="col" className="py-2 pr-3 font-medium"><span className="sr-only">Index</span></th>{horizons.map((h) => <th key={h} scope="col" className="px-2 py-2 text-right font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {series.map((s) => (
                <tr key={s.name} className="border-b border-line/70 last:border-0">
                  <th scope="row" className="py-2 pr-3 font-normal text-ink">{s.name}</th>
                  {s.values.map((v, i) => <td key={i} className="px-2 py-2 text-right tabular-nums text-muted">{fmt(v)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

/* ------------------------------------------- per-person funding (two bars) */
export function GapBars({ title, bars, ratio }: { title: string; bars: readonly { label: string; value: number; text: string; detail: string }[]; ratio: string }) {
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <figure className="quiet rounded-xl bg-wine-950 p-6 text-cream sm:p-9">
      <figcaption className="eyebrow !text-gold">{title}</figcaption>
      <ul className="mt-6 space-y-6">
        {bars.map((b, i) => (
          <li key={b.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-xl">{b.label}</span>
              <span className="font-display text-4xl tabular-nums">{b.text}</span>
            </div>
            <div className="mt-2 h-4 rounded-full bg-cream/10" title={`${b.label}: ${b.text}`}>
              <div className="h-4 rounded-full" style={{ width: `max(${(b.value / max) * 100}%, 6px)`, background: i === 0 ? C.blue : C.gold }} />
            </div>
            <p className="mt-1.5 text-xs text-cream/60">{b.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 font-display text-2xl italic">{ratio}</p>
      <table className="sr-only"><tbody>{bars.map((b) => <tr key={b.label}><th scope="row">{b.label}</th><td>{b.text}</td></tr>)}</tbody></table>
    </figure>
  );
}

/* --------------------------------------------------------------- runway */
export function RunwayBars({ title, rows, months }: { title: string; rows: readonly { label: string; lo: number; hi: number; mid: number }[]; months: string }) {
  const max = 48;
  const x = (v: number) => `${(v / max) * 100}%`;
  return (
    <figure className="rounded-xl border border-line bg-paper p-5 sm:p-7">
      <figcaption className="eyebrow">{title}</figcaption>
      <ul className="mt-6 space-y-6">
        {rows.map((r, i) => (
          <li key={r.label} className="grid grid-cols-[6rem_1fr] items-center gap-4">
            <span className="text-ink">{r.label}</span>
            <div className="relative h-8" title={`${r.label}: ${r.lo}–${r.hi} ${months}`}>
              <div className="absolute inset-y-2 rounded-r-md" style={{ left: 0, width: x(r.mid), background: i === 0 ? C.blue : C.gold }} />
              <div className="absolute inset-y-3.5 border-y-2 border-dashed opacity-60" style={{ left: x(r.lo), width: `calc(${x(r.hi)} - ${x(r.lo)})`, borderColor: i === 0 ? C.blue : C.gold }} />
              <span className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-paper/90 px-1.5 text-sm tabular-nums text-ink" style={r.hi > 30 ? { right: `calc(${100 - (r.hi / max) * 100}% + 0.5rem)` } : { left: `calc(${x(r.hi)} + 0.5rem)` }}>{r.lo}–{r.hi} {months}</span>
            </div>
          </li>
        ))}
      </ul>
      <div aria-hidden className="relative ml-[7rem] mt-3 h-5 border-t border-line text-[0.7rem] text-muted">
        {[0, 12, 24, 36, 48].map((v) => <span key={v} className="absolute top-1 -translate-x-1/2 tabular-nums" style={{ left: x(v) }}>{v}</span>)}
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------- the route map */
const CITY = {
  tlv: { lon: 34.8867, lat: 32.0114 },
  eze: { lon: -58.5358, lat: -34.8222 },
  mia: { lon: -80.287, lat: 25.7959 },
} as const;
type CityKey = keyof typeof CITY;
const K = 10; // px per degree
const px = (lon: number, lat: number) => [(lon - MAP.W) * K, (MAP.N - lat) * K] as const;
const VW = (MAP.E - MAP.W) * K;
const VH = (MAP.N - MAP.S) * K;

/** A curved leg from a to b, bowed away from the triangle's centre. */
function arc(a: CityKey, b: CityKey) {
  const [x1, y1] = px(CITY[a].lon, CITY[a].lat);
  const [x2, y2] = px(CITY[b].lon, CITY[b].lat);
  const centre = (["tlv", "eze", "mia"] as const).map((k) => px(CITY[k].lon, CITY[k].lat)).reduce((s, p) => [s[0] + p[0] / 3, s[1] + p[1] / 3], [0, 0]);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  let nx = -(y2 - y1), ny = x2 - x1;
  const len = Math.hypot(nx, ny);
  nx /= len; ny /= len;
  if ((mx - centre[0]) * nx + (my - centre[1]) * ny < 0) { nx = -nx; ny = -ny; }
  const bow = Math.hypot(x2 - x1, y2 - y1) * 0.18;
  const cx = mx + nx * bow, cy = my + ny * bow;
  return { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, q: `Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, start: [x1, y1] };
}

export function RouteMap({ cities, legs, alt, localTime, animate = true, light = false }: {
  cities: readonly { key: string; name: string; tz: string }[];
  legs: readonly { from: string; to: string; km: string; label: string }[];
  alt: string; localTime: string; animate?: boolean; light?: boolean;
}) {
  const order: [CityKey, CityKey][] = [["tlv", "eze"], ["eze", "mia"], ["mia", "tlv"]];
  const arcs = order.map(([a, b]) => arc(a, b));
  const loop = `M${arcs[0].start[0].toFixed(1)} ${arcs[0].start[1].toFixed(1)} ${arcs.map((a) => a.q).join(" ")}`;
  const label: Record<CityKey, { dx: number; dy: number; anchor: "start" | "end" }> = {
    // Names sit inside the triangle, where no route passes (the legs bow outward).
    tlv: { dx: -30, dy: 12, anchor: "end" }, eze: { dx: 22, dy: 52, anchor: "start" }, mia: { dx: 30, dy: 12, anchor: "start" },
  };
  // Country colours: Israel blue, Argentina gold, United States slate (lighter tints on the navy band).
  const dot: Record<CityKey, string> = light
    ? { tlv: "var(--color-data-1)", eze: "var(--color-data-2)", mia: "var(--color-data-3)" }
    : { tlv: "#9dbbe6", eze: "var(--color-highlight)", mia: "#aab3c2" };
  return (
    <figure className="relative">
      {animate && (
        <style>{`
          .rm-arc { stroke-dasharray: 1; stroke-dashoffset: 1; animation: rm-draw 2.5s ease-out forwards; }
          .rm-arc:nth-of-type(2) { animation-delay: 2.5s; } .rm-arc:nth-of-type(3) { animation-delay: 5s; }
          .rm-plane { opacity: 0; animation: rm-show 0.6s 7.5s forwards; }
          @keyframes rm-draw { to { stroke-dashoffset: 0; } } @keyframes rm-show { to { opacity: 1; } }
          @media (prefers-reduced-motion: reduce) { .rm-arc { animation: none; stroke-dashoffset: 0; } .rm-plane { display: none; } }
        `}</style>
      )}
      <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={alt} className="h-auto w-full">
        <g fill="currentColor" className="text-cream/25">
          {Array.from({ length: LAND.length / 2 }, (_, i) => {
            const [x, y] = px(LAND[i * 2], LAND[i * 2 + 1]);
            return <circle key={i} cx={x} cy={y} r={3.4} />;
          })}
        </g>
        <g fill="none" strokeWidth={4} strokeLinecap="round" style={{ stroke: "var(--color-highlight)" }}>
          {arcs.map((a, i) => <path key={i} d={a.d} pathLength={1} className={animate ? "rm-arc" : undefined} />)}
        </g>
        {animate && (
          <g className="rm-plane">
            <path id="rm-loop" d={loop} fill="none" stroke="none" />
            <g>
              <path d="M-16 0 L10 -3 L18 0 L10 3 Z M-2 -1 L-8 -14 L-3 -14 L6 -1 Z M-2 1 L-8 14 L-3 14 L6 1 Z M-14 -1 L-17 -7 L-14 -7 L-10 -1 Z M-14 1 L-17 7 L-14 7 L-10 1 Z" style={{ fill: "var(--color-cream)" }} transform="scale(1.6)" />
              <animateMotion dur="24s" begin="7.5s" repeatCount="indefinite" rotate="auto"><mpath href="#rm-loop" /></animateMotion>
            </g>
          </g>
        )}
        {(Object.keys(CITY) as CityKey[]).map((k) => {
          const [x, y] = px(CITY[k].lon, CITY[k].lat);
          const c = cities.find((ci) => ci.key === k);
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={22} opacity={0.22} style={{ fill: dot[k] }} />
              <circle cx={x} cy={y} r={9} style={{ fill: dot[k] }} />
              <text x={x + label[k].dx} y={y + label[k].dy} textAnchor={label[k].anchor} className="fill-cream font-sans" style={{ fontSize: 34, letterSpacing: "0.18em", textTransform: "uppercase" }}>{c?.name}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-6 grid gap-4 sm:grid-cols-3">
        {cities.map((c) => (
          <div key={c.key} className="border-t border-cream/20 pt-3">
            <p className="text-xs uppercase tracking-[0.2em] text-cream/60">{c.name}</p>
            <p className="mt-1 font-display text-2xl tabular-nums text-cream"><CityClock tz={c.tz} /> <span className="text-xs font-sans uppercase tracking-[0.15em] text-cream/50">{localTime}</span></p>
          </div>
        ))}
      </figcaption>
      {legs.length > 0 && <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {legs.map((l) => (
          <li key={l.from} className="rounded-lg bg-cream/5 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-gold">{l.from} → {l.to}</p>
            <p className="mt-1 text-sm leading-relaxed text-cream/85">{l.label}</p>
            <p className="mt-1 text-xs text-cream/50">{l.km}</p>
          </li>
        ))}
      </ul>}
    </figure>
  );
}

/** Small line icons for the manifesto: an orange, a grape cluster, a route. */
export function StoryIcon({ kind }: { kind: 0 | 1 | 2 }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 text-accent">
      {kind === 0 && <g {...s}><circle cx="12" cy="13" r="7" /><path d="M12 6c0-2 1-3 3-3M12 6c-2-1.5-4-1-5 .5" /></g>}
      {kind === 1 && <g {...s}><path d="M12 3v3M12 4c2-1 4 0 5 1" /><circle cx="9" cy="9" r="2.4" /><circle cx="14" cy="9" r="2.4" /><circle cx="11.5" cy="13" r="2.4" /><circle cx="7" cy="13" r="2.4" /><circle cx="16" cy="13" r="2.4" /><circle cx="9.5" cy="17" r="2.4" /><circle cx="14" cy="17" r="2.4" /></g>}
      {kind === 2 && <g {...s}><path d="M3 18c4-9 10-12 18-12" strokeDasharray="2 2.5" /><path d="M17 4l4 2-3 3" /><circle cx="3" cy="18" r="1.5" /></g>}
    </svg>
  );
}

/* --------------------------------------------- illustrative city skylines */
export function Skyline({ city, className = "" }: { city: "tlv" | "eze" | "mia"; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 320 160" aria-hidden className={className}>
      <line x1="0" y1="150" x2="320" y2="150" {...s} />
      {city === "tlv" && (
        <g {...s}>
          {/* Bauhaus blocks, the round, triangular and square towers, the sea */}
          <path d="M10 150v-30h40v30M18 128h24M18 138h24M60 150v-22h30v22M100 150V40a14 14 0 0 1 28 0v110M114 50v90M140 150V30l20 0v120M150 30v-10M175 150V55h26v95M215 150v-38h50v38M222 124h36M222 136h36M270 150v-26h40v26" />
          <path d="M0 156c20-4 40 4 60 0s40-4 60 0 40 4 60 0 40-4 60 0 40 4 80 0" />
        </g>
      )}
      {city === "eze" && (
        <g {...s}>
          {/* The Obelisco, towers, the Puente de la Mujer, the river */}
          <path d="M40 150V58l8-14 8 14v92M20 150v-34h14v34M70 150v-46h22v46M110 150V72h18v78M136 150V60h20v90" />
          <path d="M175 150l70-92M245 58l-4 92M175 150h120M245 58l-50 92M245 58l-30 92M245 58l-10 92M245 58l14 92M245 58l34 92" />
          <path d="M0 156c25-3 50 3 75 0s50-3 75 0 50 3 75 0 50-3 95 0" />
        </g>
      )}
      {city === "mia" && (
        <g {...s}>
          {/* Brickell towers, a palm, Biscayne Bay */}
          <path d="M30 150V70h22v80M60 150V40h26v110M94 150V58h20v92M122 150V30h24v120M154 150V64h22v86M184 150V48h24v102M216 150V80h18v70" />
          <path d="M272 150c2-30 4-52 0-76M272 74c-12-8-28-6-36 2M272 74c-6-12-20-18-32-14M272 74c8-12 24-14 34-8M272 74c12-6 26 0 32 10M272 74c-2-12 4-24 14-28" />
          <path d="M0 156c25-3 50 3 75 0s50-3 75 0 50 3 75 0 50-3 95 0" />
        </g>
      )}
    </svg>
  );
}

/* ----------------------------------------- founders around one table */
export function FoundersTable({ seats, links }: { seats: { il: string; ar: string; us: string }; links: readonly string[] }) {
  const region = ["il", "ar", "us", "il", "ar", "il", "us", "ar", "il", "ar"] as const;
  // Israel blue, Argentina gold, United States in Malbec red (Hagai, Dec 2026).
  const col = { il: C.blue, ar: C.gold, us: "var(--color-accent)" };
  const n = region.length;
  const pos = region.map((r, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { r, x: 200 + Math.cos(a) * 150, y: 160 + Math.sin(a) * 118 };
  });
  const pairs: [number, number][] = [[0, 4], [1, 5], [2, 7], [3, 9], [6, 1], [8, 2], [4, 6]];
  return (
    <figure className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
      <svg viewBox="0 0 400 320" role="img" aria-label={`${seats.il}, ${seats.ar}, ${seats.us}`} className="h-auto w-full">
        <ellipse cx="200" cy="160" rx="118" ry="86" fill="currentColor" className="text-sand" />
        <ellipse cx="200" cy="160" rx="118" ry="86" fill="none" stroke="currentColor" className="text-line" strokeWidth="2" />
        <g strokeWidth="2" fill="none" strokeLinecap="round">
          {pairs.map(([a, b], i) => (
            <line key={i} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} opacity="0.45" style={{ stroke: col[pos[a].r] }} />
          ))}
        </g>
        {pos.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="18" style={{ fill: col[p.r] }} />
            <circle cx={p.x} cy={p.y - 4} r="6" fill="#fff" opacity="0.9" />
            <path d={`M${p.x - 9} ${p.y + 10}a9 7 0 0 1 18 0`} fill="#fff" opacity="0.9" />
          </g>
        ))}
      </svg>
      <div className="space-y-5">
        <ul className="space-y-2 text-sm">
          {(["il", "ar", "us"] as const).map((k) => (
            <li key={k} className="flex items-center gap-3"><span className="h-3 w-3 rounded-full" style={{ background: col[k] }} />{seats[k]}</li>
          ))}
        </ul>
        <ul className="space-y-2 border-t border-line pt-4 text-sm text-muted">
          {links.map((l) => <li key={l} className="flex gap-2"><span aria-hidden className="text-gold-deep">↔</span>{l}</li>)}
        </ul>
      </div>
    </figure>
  );
}

/* ------------------------------------------- long tail and J-curve (illustrative) */
type CurveText = { title: string; text: string; x: string; y: string; zero?: string };

function CurveCard({ t, children, label }: { t: CurveText; children: React.ReactNode; label: string }) {
  return (
    <figure className="flex flex-col rounded-xl border border-line bg-paper p-5 sm:p-6">
      <figcaption className="font-display text-lg text-heading">{t.title}</figcaption>
      <svg viewBox="0 0 320 200" role="img" aria-label={label} className="mt-4 h-auto w-full">
        {children}
        <text x="180" y="196" textAnchor="middle" style={{ fill: "var(--color-muted)", fontSize: 10 }}>{t.x}</text>
        <text x="10" y="100" textAnchor="middle" transform="rotate(-90 10 100)" style={{ fill: "var(--color-muted)", fontSize: 10 }}>{t.y}</text>
      </svg>
      <p className="mt-4 text-sm leading-relaxed text-ink/85">{t.text}</p>
    </figure>
  );
}

/** Returns of a portfolio's companies, best to worst: one or two outliers, then a long flat tail. */
export function LongTail({ t }: { t: CurveText }) {
  const values = [22, 8, 3.6, 2.4, 1.8, 1.4, 1.1, 0.9, 0.7, 0.55, 0.4, 0.3, 0.2, 0.12, 0.05, 0, 0, 0, 0, 0];
  const x0 = 34, x1 = 312, y0 = 172, top = 18, max = 22;
  const w = (x1 - x0) / values.length;
  const y = (v: number) => y0 - (v / max) * (y0 - top);
  return (
    <CurveCard t={t} label={`${t.title}: ${t.x}; ${t.y}`}>
      <line x1={x0} x2={x1} y1={y0} y2={y0} style={{ stroke: "var(--color-line)" }} />
      <line x1={x0} x2={x1} y1={y(1)} y2={y(1)} strokeDasharray="3 3" style={{ stroke: "var(--color-muted)", opacity: 0.6 }} />
      <text x={x1} y={y(1) - 4} textAnchor="end" style={{ fill: "var(--color-muted)", fontSize: 9 }}>1x</text>
      {values.map((v, i) => (
        <rect key={i} x={x0 + i * w + 1.5} y={y(v)} width={w - 3} height={Math.max(y0 - y(v), 1)} rx="1.5"
          style={{ fill: i < 2 ? "var(--color-accent)" : "var(--color-data-3)", opacity: i < 2 ? 1 : 0.55 }} />
      ))}
    </CurveCard>
  );
}

/** Net value to investors over a fund's life: below the money invested at first, then rising. */
export function JCurve({ t }: { t: CurveText }) {
  const v = [0, -0.15, -0.28, -0.32, -0.25, -0.1, 0.08, 0.35, 0.7, 1.05, 1.4];
  const x0 = 34, x1 = 312, zero = 112, k = 58;
  const px = (i: number) => x0 + (i / (v.length - 1)) * (x1 - x0);
  const py = (n: number) => zero - n * k;
  const line = v.map((n, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(n).toFixed(1)}`).join(" ");
  const cross = 5 + 0.1 / 0.18; // where the line crosses zero, between years 5 and 6
  const dip = v.slice(0, 6).map((n, i) => `L${px(i).toFixed(1)} ${py(n).toFixed(1)}`).join(" ");
  return (
    <CurveCard t={t} label={`${t.title}: ${t.x}; ${t.y}`}>
      <path d={`M${px(0)} ${zero} ${dip} L${px(cross).toFixed(1)} ${zero} Z`} style={{ fill: "var(--color-data-3)", opacity: 0.18 }} />
      <line x1={x0} x2={x1} y1={zero} y2={zero} strokeDasharray="3 3" style={{ stroke: "var(--color-muted)", opacity: 0.6 }} />
      <text x={x0 + 4} y={zero - 5} style={{ fill: "var(--color-muted)", fontSize: 9 }}>{t.zero}</text>
      <path d={line} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--color-gold-deep)" }} />
      <circle cx={px(v.length - 1)} cy={py(v[v.length - 1])} r="4" style={{ fill: "var(--color-accent)" }} />
      {[0, 2, 4, 6, 8, 10].map((i) => (
        <text key={i} x={px(i)} y="182" textAnchor="middle" style={{ fill: "var(--color-muted)", fontSize: 9 }}>{i}</text>
      ))}
    </CurveCard>
  );
}
