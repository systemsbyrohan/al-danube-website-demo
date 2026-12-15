// New Al Danube logo: a "D" monogram crossed by a river wave (the Danube), with a bilingual wordmark.
type Props = { onDark?: boolean; compact?: boolean; className?: string };

export function LogoMark({ onDark = true, size = 40 }: { onDark?: boolean; size?: number }) {
  const tile = onDark ? "#a8cbe8" : "#005a9e";
  const letter = onDark ? "#061a2e" : "#ffffff";
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <rect width="48" height="48" rx="13" fill={tile} />
      <path d="M15 12h9.5a12 12 0 0 1 0 24H15z" fill={letter} />
      <path
        d="M9 27.5c4.2-3.2 8.4-3.2 12.6 0s8.4 3.2 12.6 0 8.4-3.2 12.6 0"
        fill="none"
        stroke={tile}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ onDark = true, compact = false, className = "" }: Props) {
  const text = onDark ? "text-white" : "text-ink";
  return (
    <span className={`flex items-center gap-3 ${text} ${className}`} dir="ltr">
      <LogoMark onDark={onDark} size={compact ? 34 : 44} />
      <span className="leading-none">
        <span className={`block font-extrabold tracking-[0.14em] ${compact ? "text-[15px]" : "text-xl"}`} style={{ fontFamily: "var(--font-manrope)" }}>
          AL DANUBE
        </span>
        <span className={`mt-1.5 block font-semibold tracking-[0.2em] opacity-70 ${compact ? "text-[7.5px]" : "text-[9px]"}`} style={{ fontFamily: "var(--font-manrope)" }}>
          TRADING &amp; TECHNICAL SERVICES
        </span>
        {!compact && (
          <span className="mt-1.5 block text-[13px] font-semibold opacity-85" dir="rtl" style={{ fontFamily: "var(--font-plex-arabic)" }}>
            الدانوب للتجارة والخدمات الفنية
          </span>
        )}
      </span>
    </span>
  );
}
