// Flat ISO certification mark in the site's navy: fine rings, the standard's
// name on the top arc, the year on the bottom arc, "ISO" and the number in the centre.
export default function IsoSeal({
  code,
  ring,
  id,
  className = "h-24 w-24",
}: {
  code: string;
  ring: string;
  id: string;
  className?: string;
}) {
  const [, num, year] = code.match(/ISO (\d+):(\d+)/) ?? [];
  return (
    <svg viewBox="0 0 120 120" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <path id={`${id}-top`} d="M17 60 a43 43 0 0 1 86 0" />
        <path id={`${id}-bottom`} d="M13.5 60 a46.5 46.5 0 0 0 93 0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#0a2540" />
      <circle cx="60" cy="60" r="52.5" fill="none" stroke="#a8cbe8" strokeOpacity="0.35" strokeWidth="0.75" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="#a8cbe8" strokeOpacity="0.35" strokeWidth="0.75" />

      <text fill="#ffffff" fillOpacity="0.85" fontSize="7" fontWeight="600" letterSpacing="2.2">
        <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
          {ring}
        </textPath>
      </text>
      <text fill="#a8cbe8" fontSize="7" fontWeight="600" letterSpacing="2.6">
        <textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">
          CERTIFIED · {year}
        </textPath>
      </text>
      <circle cx="17" cy="60" r="1.2" fill="#a8cbe8" />
      <circle cx="103" cy="60" r="1.2" fill="#a8cbe8" />

      <text x="60" y="53" textAnchor="middle" fill="#a8cbe8" fontSize="8" fontWeight="700" letterSpacing="2.5">
        ISO
      </text>
      <text x="60" y="70" textAnchor="middle" fill="#ffffff" fontSize={num && num.length > 4 ? 15 : 17} fontWeight="700" letterSpacing="0.5">
        {num}
      </text>
    </svg>
  );
}
