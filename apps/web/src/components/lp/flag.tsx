/**
 * Small country flags drawn as inline SVG (emoji flags do not show on Windows).
 * Simplified for a 20px height: recognisable, not heraldic.
 */
const star = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.42 : r;
    return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

const FLAGS: Record<string, React.ReactNode> = {
  il: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect y="2.2" width="30" height="2.6" fill="#0038b8" />
      <rect y="15.2" width="30" height="2.6" fill="#0038b8" />
      <path d="M15 6.4 18.3 12.1H11.7Z M15 13.6 11.7 7.9H18.3Z" fill="none" stroke="#0038b8" strokeWidth="0.9" />
    </>
  ),
  us: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#b22234" />)}
      <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={2 + c * 3} cy={2.2 + r * 3.3} r="0.55" fill="#fff" />))}
    </>
  ),
  ar: (
    <>
      <rect width="30" height="20" fill="#74acdf" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <circle cx="15" cy="10" r="2" fill="#f6b40e" stroke="#85340a" strokeWidth="0.3" />
    </>
  ),
  pa: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect x="15" width="15" height="10" fill="#da121a" />
      <rect y="10" width="15" height="10" fill="#072357" />
      <polygon points={star(7.5, 5, 2.6)} fill="#072357" />
      <polygon points={star(22.5, 15, 2.6)} fill="#da121a" />
    </>
  ),
  gb: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" strokeWidth="1.4" />
      <path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0V20M0 10H30" stroke="#c8102e" strokeWidth="3.4" />
    </>
  ),
  pt: (
    <>
      <rect width="30" height="20" fill="#da291c" />
      <rect width="12" height="20" fill="#046a38" />
      <circle cx="12" cy="10" r="3.6" fill="none" stroke="#ffe900" strokeWidth="1.2" />
      <rect x="10.6" y="8.2" width="2.8" height="3.6" rx="0.6" fill="#fff" stroke="#da291c" strokeWidth="0.5" />
    </>
  ),
};

export function Flag({ code, className = "h-4 w-6" }: { code: string; className?: string }) {
  const f = FLAGS[code];
  if (!f) return null;
  return (
    <svg viewBox="0 0 30 20" className={`${className} shrink-0 overflow-hidden rounded-[2px] ring-1 ring-line`} aria-hidden>
      {f}
    </svg>
  );
}
