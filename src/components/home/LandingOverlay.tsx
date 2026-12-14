"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { Mark } from "@/components/site/Navbar";
import { ManifestoBody, ManifestoHeader } from "@/components/manifesto/Manifesto";

/*
 * Everything that sits on the landing page's artwork: the logo, the Manifesto link, the hero box
 * on the left, and the manifesto itself, which opens as a larger box on the right while the hero
 * box stays where it is.
 * /#manifesto opens the landing page with the manifesto already showing.
 */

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
      <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-6 px-5 pt-5 md:pr-[calc(4%+20px)] md:pl-[calc(4%+28px)] md:pt-[clamp(28px,5vh,64px)]">
        <Link href="/" className="flex items-center gap-[0.28em] whitespace-nowrap text-[clamp(20px,3.2vw,56px)] leading-none text-white no-underline [filter:drop-shadow(0_2px_14px_rgba(0,0,0,.55))]">
          <Mark size="0.8em" />
          <span className="font-serif tracking-[-0.02em]">Matrix Intelligence PBC</span>
        </Link>
      </header>

      <section className="helvetica absolute inset-x-0 bottom-0 bg-white text-black md:right-auto md:left-[4%] md:w-[min(600px,36%)]">
        <div className="flex flex-col gap-5 p-[clamp(24px,2.6vw,40px)]">
          <h1 className="m-0 text-balance text-[clamp(28px,2.6vw,40px)] font-bold leading-[1.08] tracking-[-0.01em]">
            Matrix Intelligence for Humankind
          </h1>
          <p className="-mt-2 m-0 text-[clamp(19px,1.6vw,24px)] leading-[1.25]">World beyond scarcity!</p>
          <p className="m-0 max-w-[50ch] text-[clamp(15px,1.1vw,17px)] leading-[1.55] text-neutral-700">
            Matrix Intelligence PBC is a research lab focused on building meta-cognition systems that enable right to safe intelligence for every human, which learns, understands and stays with you.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://calendar.app.google/F6dGivAPtY61of7k8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center rounded-[3px] border border-black bg-black px-5 text-[15px] font-medium text-white no-underline hover:bg-white hover:text-black"
            >
              Schedule A Call
            </a>
            <a
              href="/manifesto"
              onClick={show}
              aria-expanded={open}
              aria-controls="manifesto-panel"
              className="inline-flex min-h-11 w-fit items-center rounded-[3px] border border-black px-5 text-[15px] font-medium text-black no-underline hover:bg-black hover:text-white"
            >
              Read Our Manifesto
            </a>
          </div>
          <p className="m-0 border-t border-black/15 pt-4 text-[13px] text-neutral-600">© 2026 Matrix Intelligence PBC</p>
        </div>
      </section>

      {/* the manifesto opens beside the hero box, without moving it */}
      <section
        id="manifesto-panel"
        ref={panel}
        tabIndex={-1}
        aria-labelledby="manifesto-h"
        hidden={!open}
        className="helvetica absolute inset-x-0 bottom-0 top-[76px] z-30 flex flex-col bg-white text-black outline-none md:left-[43%] md:right-[4%] md:top-[clamp(64px,9vh,96px)]"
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
