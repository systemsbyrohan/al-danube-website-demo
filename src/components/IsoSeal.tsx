// Round ISO seal: standard number in the middle, its name around the ring.
export default function IsoSeal({ code, ring, id, className = "h-24 w-24" }: { code: string; ring: string; id: string; className?: string }) {
  const [, num, year] = code.match(/ISO (\d+):(\d+)/) ?? [];
  return (
    <svg viewBox="0 0 120 120" className={`shrink-0 text-ink/55 ${className}`} aria-hidden="true">
      <defs>
        <path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1" />
      <text fill="currentColor" fontSize="8.5" fontWeight="600" letterSpacing="2.2">
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          · CERTIFIED · {ring} ·
        </textPath>
      </text>
      <text x="60" y="51" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="600" letterSpacing="1">ISO</text>
      <text x="60" y="67" textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="700">{num}</text>
      <text x="60" y="78" textAnchor="middle" fill="currentColor" fontSize="7.5" fontWeight="500">{year}</text>
    </svg>
  );
}
