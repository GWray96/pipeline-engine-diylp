import Link from "next/link";

export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-200 h-14 flex items-center justify-between px-8 bg-[#111111]/92 backdrop-blur-xl border-b border-border">
      <Link href="/" className="font-display font-bold text-[17px] tracking-[0.02em] text-white no-underline">
        Pipeline<strong className="font-black">Engine</strong>
      </Link>
      <div className="flex items-center gap-6">
        <Link href="/" className="font-display font-semibold text-xs tracking-[0.14em] uppercase text-white-60 no-underline transition-colors hover:text-white">
          Done-For-You
        </Link>
        <Link href="#pricing" className="bg-amber text-[#111] font-display font-extrabold text-xs tracking-[0.12em] uppercase py-2 px-4 no-underline transition-all hover:bg-[#d49200] hover:-translate-y-0.5">
          Get The Blueprint
        </Link>
      </div>
    </nav>
  );
}
