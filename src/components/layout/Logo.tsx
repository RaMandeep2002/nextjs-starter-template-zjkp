import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" aria-label="SRG Digi World home" className="group inline-flex items-center gap-2.5">
    <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-black text-white shadow-lg shadow-blue-500/20">S</span>
    <span className={light ? "text-white" : "text-slate-950"}><span className="block text-[13px] font-extrabold leading-none tracking-[0.14em]">SRG</span><span className="mt-0.5 block text-[9px] font-bold uppercase leading-none tracking-[0.22em] opacity-60">Digi World</span></span>
  </Link>;
}
