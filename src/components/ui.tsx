import Link from "next/link";
import Icon from "./Icon";

export function Pill({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  const styles =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-white/80"
      : "border-ink/10 bg-white text-ink/70";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone === "dark" ? "bg-sky" : "bg-brand"}`} />
      {children}
    </span>
  );
}

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "white" | "brand" | "outline";
  className?: string;
};

export function ArrowLink({ href, children, variant = "white", className = "" }: ArrowLinkProps) {
  const pill = {
    white: "bg-white text-ink",
    brand: "bg-brand text-white",
    outline: "border border-white/40 text-white",
  }[variant];
  const circle = {
    white: "bg-white text-ink",
    brand: "bg-navy text-white",
    outline: "bg-white text-ink",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center gap-1.5 ${className}`}>
      <span className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${pill}`}>{children}</span>
      <span
        className={`grid h-11 w-11 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 rtl:-scale-x-100 ${circle}`}
      >
        <Icon name="arrow" className="h-4 w-4" />
      </span>
    </Link>
  );
}
