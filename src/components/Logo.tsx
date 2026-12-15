import Image from "next/image";

// Al Danube's official logo (DTTS mark with the bilingual company name).
// On dark backgrounds it is shown in white.
type Props = { onDark?: boolean; compact?: boolean; className?: string };

export default function Logo({ onDark = true, compact = false, className = "" }: Props) {
  return (
    <span className={`flex items-center ${className}`}>
      <Image
        src="/images/logo.png"
        alt="Al Danube Trading & Technical Services LLC"
        width={495}
        height={60}
        priority
        className={`w-auto ${compact ? "h-7" : "h-8 md:h-10"} ${onDark ? "logo-white" : ""}`}
      />
    </span>
  );
}
