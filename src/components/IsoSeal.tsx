// Gold and dark ISO badge: gold rims, the standard's name around a dark band,
// and "ISO / number / CERTIFIED" in the centre.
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
  const [, num] = code.match(/ISO (\d+):(\d+)/) ?? [];
  const gold = `url(#${id}-gold)`;
  return (
    <svg viewBox="0 0 120 120" className={`shrink-0 drop-shadow-sm ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a1" />
          <stop offset="0.35" stopColor="#c9a24a" />
          <stop offset="0.6" stopColor="#f2d98b" />
          <stop offset="1" stopColor="#9c7a2c" />
        </linearGradient>
        <radialGradient id={`${id}-dark`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#3a3029" />
          <stop offset="1" stopColor="#1b1612" />
        </radialGradient>
        <path id={`${id}-top`} d="M18 60 a42 42 0 0 1 84 0" />
        <path id={`${id}-bottom`} d="M15 60 a45 45 0 0 0 90 0" />
      </defs>
      {/* outer gold rim and dark band */}
      <circle cx="60" cy="60" r="59" fill={gold} />
      <circle cx="60" cy="60" r="54" fill={`url(#${id}-dark)`} />
      <circle cx="60" cy="60" r="51.5" fill="none" stroke={gold} strokeWidth="0.8" />
      {/* name around the band */}
      <text fill={gold} fontSize="7.2" fontWeight="700" letterSpacing="1.6">
        <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
          {ring}
        </textPath>
      </text>
      <text fill={gold} fontSize="7.2" fontWeight="700" letterSpacing="2">
        <textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">
          CERTIFIED
        </textPath>
      </text>
      {/* inner disc */}
      <circle cx="60" cy="60" r="33" fill={gold} />
      <circle cx="60" cy="60" r="30.5" fill={`url(#${id}-dark)`} />
      <text x="60" y="52" textAnchor="middle" fill={gold} fontSize="10" fontWeight="700" letterSpacing="1.5">
        ISO
      </text>
      <text x="60" y="67" textAnchor="middle" fill={gold} fontSize={num && num.length > 4 ? 13 : 15} fontWeight="800">
        {num}
      </text>
      <line x1="44" y1="72" x2="76" y2="72" stroke={gold} strokeWidth="0.8" />
      <circle cx="31" cy="60" r="1.4" fill={gold} />
      <circle cx="89" cy="60" r="1.4" fill={gold} />
    </svg>
  );
}
