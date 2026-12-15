"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Mark } from "@/components/site/Navbar";
import { ManifestoBody, ManifestoHeader } from "@/components/manifesto/Manifesto";
import VerticalsTree from "@/components/home/verticals/VerticalsTree";

/*
 * Everything that sits on the landing page's artwork: the logo, the Manifesto link, the hero box
 * on the left, and the manifesto itself, which opens as a larger box on the right while the hero
 * box stays where it is.
 * /#manifesto opens the landing page with the manifesto already showing.
 */

const PITCH =
  "Zero Morphism PBC is a research lab focused on building meta-cognition systems that enable right to safe intelligence for every human, which learns, understands and stays with you.";

export default function LandingOverlay() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL after mount
    if (location.hash === "#manifesto") setOpen(true);
  }, []);

  useEffect(() => {
    history.replaceState(null, "", open ? "#manifesto" : location.pathname + location.search);
    if (!open) { opener.current?.focus(); return; }
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  // on wider screens, shrink the manifesto's type (down to 78%) until it fits the box without scrolling
  useLayoutEffect(() => {
    const box = scroller.current, inner = content.current;
    if (!open || !box || !inner) return;
    const fits = () => box.scrollHeight <= box.clientHeight + 1;
    const fit = () => {
      inner.style.zoom = "1";
      if (!matchMedia("(min-width: 768px)").matches || fits()) return;
      let lo = 0.78, hi = 1;
      for (let i = 0; i < 8; i++) {
        const m = (lo + hi) / 2;
        inner.style.zoom = String(m);
        if (fits()) lo = m; else hi = m;
      }
      inner.style.zoom = String(lo);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, [open]);

  const show = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    opener.current = e.currentTarget;
    setOpen(true);
  };

  return (
    <>
      {/* the name and line, the two actions, and below them S3I and the fields it works in */}
      <div className="pointer-events-none absolute inset-0 flex flex-col gap-[clamp(14px,2.2vh,28px)]">
        <header className="flex shrink-0 items-start justify-between gap-6 px-5 pt-5 md:pr-[calc(4%+20px)] md:pl-[calc(4%+28px)] md:pt-[clamp(28px,5vh,64px)]">
          <div className="text-[clamp(20px,3.2vw,56px)] text-white [filter:drop-shadow(0_2px_14px_rgba(0,0,0,.6))]">
            <h1 className="m-0 text-[1em] font-normal leading-none">
              <Link href="/" className="pointer-events-auto flex items-center gap-[0.28em] whitespace-nowrap text-white no-underline">
                <Mark size="0.8em" />
                <span className="font-serif tracking-[-0.02em]">Zero Morphism PBC</span>
              </Link>
            </h1>
            <p className="m-0 mt-[0.45em] pl-[2.2em] font-serif text-[max(14px,0.5em)] font-medium leading-tight tracking-[-0.01em] text-white [text-shadow:0_1px_2px_rgba(0,0,0,.95),0_0_18px_rgba(0,0,0,.75)]">World beyond scarcity!</p>
          </div>
          <nav aria-label="Actions" className="helvetica pointer-events-auto hidden shrink-0 gap-3 md:flex">
            <a
              href="https://calendar.app.google/F6dGivAPtY61of7k8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-[3px] border border-white bg-white px-5 text-[15px] font-medium text-black no-underline hover:bg-transparent hover:text-white"
            >
              Schedule A Call
            </a>
            <a
              href="/manifesto"
              onClick={show}
              aria-expanded={open}
              aria-controls="manifesto-panel"
              className="inline-flex min-h-11 items-center rounded-[3px] border border-white/80 bg-black/25 px-5 text-[15px] font-medium text-white no-underline backdrop-blur-[2px] [text-shadow:0_1px_3px_rgba(0,0,0,.8)] hover:border-white hover:bg-white hover:text-black hover:[text-shadow:none]"
            >
              Read Our Manifesto
            </a>
          </nav>
        </header>

        {/* phones: no room for the tree, so the pitch and actions sit in a box at the bottom */}
        <section className="helvetica pointer-events-auto mt-auto flex flex-col gap-5 bg-white p-6 text-black md:hidden">
          <p className="m-0 text-[15px] leading-[1.55] text-neutral-700">{PITCH}</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://calendar.app.google/F6dGivAPtY61of7k8" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-[3px] border border-black bg-black px-5 text-[15px] font-medium text-white no-underline">
              Schedule A Call
            </a>
            <a href="/manifesto" onClick={show} aria-expanded={open} aria-controls="manifesto-panel" className="inline-flex min-h-11 items-center rounded-[3px] border border-black px-5 text-[15px] font-medium text-black no-underline">
              Read Our Manifesto
            </a>
          </div>
          <p className="m-0 text-[13px] text-neutral-500">© 2026 Zero Morphism PBC</p>
        </section>

        {/* the tree box: fills the height left, up to a limit, and sits on the bottom edge */}
        <section aria-label="Where S3I works" className={`helvetica pointer-events-auto relative mt-auto hidden min-h-[240px] flex-1 bg-white text-black md:ml-[4%] md:flex md:max-h-[540px] md:w-[min(1180px,74%)] ${open ? "invisible" : ""}`}>
          <VerticalsTree
            covered={open}
            className="min-w-0 flex-1 px-[clamp(20px,2.4vw,36px)] py-[clamp(16px,2vw,28px)]"
            intro={<p className="m-0 bg-white/85 text-[clamp(14px,0.95vw,15.5px)] leading-[1.5] text-black">{PITCH}</p>}
          />
          <p className="absolute bottom-[clamp(16px,2vw,28px)] left-[clamp(20px,2.4vw,36px)] m-0 text-[12px] text-neutral-500">© 2026 Zero Morphism PBC</p>
        </section>
      </div>

      {/* the manifesto opens beside the hero box, without moving it */}
      <section
        id="manifesto-panel"
        ref={panel}
        tabIndex={-1}
        aria-labelledby="manifesto-h"
        hidden={!open}
        className="helvetica absolute inset-x-0 bottom-0 top-[76px] z-30 flex flex-col bg-white text-black outline-none md:left-[43%] md:right-[4%] md:top-[clamp(100px,13vh,124px)]"
      >
        <div className="flex justify-end px-[clamp(24px,2.6vw,40px)] pt-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-9 rounded-[3px] border border-black/40 px-3.5 text-[14px] text-black hover:border-black"
          >
            Close
          </button>
        </div>
        <div ref={scroller} className="flex-1 overflow-y-auto overscroll-contain px-[clamp(24px,2.6vw,40px)] pt-1 pb-8">
          <div ref={content}>
            <ManifestoHeader compact id="manifesto-h" level={2} />
            <ManifestoBody compact />
          </div>
        </div>
      </section>
    </>
  );
}
