import Link from "next/link";
import ErasStage from "@/components/home/eras/ErasStage";
import { Mark } from "@/components/site/Navbar";

export default function Home() {
  return (
    <div className="h-[100svh] min-h-[640px] bg-night p-[clamp(8px,1.4vw,24px)]">
      <div className="relative h-full overflow-hidden border border-white/30">
        <ErasStage />

        {/* editorial hairlines, as in the artwork's own panels */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[8.5%] hidden w-px bg-white/40 md:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[8.5%] hidden w-px bg-white/40 md:block" />

        <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-6 px-5 pt-5 md:pr-[calc(8.5%+20px)] md:pl-[calc(8.5%+28px)] md:pt-[clamp(28px,5vh,64px)]">
          <Link href="/" className="flex items-center gap-[0.28em] text-[clamp(40px,6.4vw,104px)] leading-none text-white no-underline [filter:drop-shadow(0_2px_14px_rgba(0,0,0,.55))]">
            <Mark size="0.8em" />
            <span className="font-serif tracking-[-0.02em]">SSSI PBC</span>
          </Link>
          <nav aria-label="Main">
            {/* a clear outlined frame: the artwork keeps moving through it, and a soft shadow keeps the word legible */}
            <Link
              href="/manifesto"
              className="block rounded-[4px] border border-white/70 bg-white/[0.06] px-5 py-2.5 text-[15px] font-medium text-white no-underline backdrop-blur-[1.5px] transition-colors [text-shadow:0_1px_3px_rgba(0,0,0,.85),0_0_12px_rgba(0,0,0,.6)] hover:border-white hover:bg-white/15"
            >
              Manifesto
            </Link>
          </nav>
        </header>

        <section className="absolute inset-x-0 bottom-0 bg-paper text-ink md:right-auto md:left-[8.5%] md:w-[min(640px,48%)]">
          <div className="flex flex-col gap-6 p-[clamp(24px,3vw,48px)]">
            <h1 className="m-0 text-balance font-sans text-[clamp(30px,3vw,46px)] font-[680] leading-[1] tracking-[-0.04em]">
              Safe Sustainable Super Intelligence for Humankind
            </h1>
            <p className="m-0 max-w-[52ch] text-[clamp(16px,1.2vw,18px)] leading-[1.6] text-ink-3">
              SSSI PBC is a research lab focused on building meta-cognition systems that enable right to safe intelligence for every human, which learns, understands and stays with you.
            </p>
            {/* the same clear outlined frame as the Manifesto link over the artwork */}
            <Link
              href="/manifesto"
              className="inline-flex min-h-12 w-fit items-center rounded-[4px] border border-ink/80 bg-transparent px-6 text-[15px] font-medium text-ink no-underline transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              Read Our Manifesto
            </Link>
            <p className="m-0 border-t border-rule pt-4 text-[13px] text-mute">© 2026 SSSI PBC</p>
          </div>
        </section>
      </div>
    </div>
  );
}
