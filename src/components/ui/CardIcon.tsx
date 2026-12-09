import type { LucideIcon } from "lucide-react";

/* Shared pieces for the numbered hover cards (service, solution and
   capability cards), matching the About page industry cards. Both expect
   the card to be `group relative isolate overflow-hidden` with the brand
   hover fill as its first child, so the watermark paints above the fill.
   No hooks, so they work in server and client components. */

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Top row: icon on a tinted tile (left) and the card's number (right).
    On hover the tile turns white, tilts and grows a little. */
export function CardIconRow({ icon: Icon, index }: { icon: LucideIcon; index: number }) {
  return (
    <div className="flex items-center justify-between">
      <span
        aria-hidden="true"
        className={`grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand transition-[background-color,color,rotate,scale] duration-500 ${ease} group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-white group-hover:text-brand dark:text-brand-ink dark:group-hover:text-brand motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100`}
      >
        <Icon size={22} strokeWidth={1.5} />
      </span>
      <span className="font-mono text-sm tabular-nums text-fg-3 transition-colors duration-300 group-hover:text-white/70">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

/** Large faint copy of the icon in the bottom-right corner, behind the
    text. On hover it turns, grows and brightens against the blue. */
export function CardWatermark({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <Icon
      aria-hidden="true"
      size={132}
      strokeWidth={1}
      className={`pointer-events-none absolute -bottom-8 -right-8 -z-10 text-fg opacity-[0.05] transition-[rotate,scale,opacity,color] duration-700 ${ease} group-hover:-rotate-12 group-hover:scale-110 group-hover:text-white group-hover:opacity-15 motion-reduce:transition-none`}
    />
  );
}
