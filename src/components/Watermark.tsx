// Small designer credit shown in the corner of every page.
export default function Watermark() {
  return (
    <div
      dir="ltr"
      className="pointer-events-none fixed bottom-3 start-3 z-30 select-none rounded-full bg-navy-900/70 px-3 py-1.5 text-[11px] font-medium tracking-wide text-white/80 backdrop-blur-md"
    >
      Designer: Systemsbyrohan
    </div>
  );
}
