"use client";

import { useEffect, useRef } from "react";
import type { SubPostChallenge } from "@/lib/blog";
import { plexMono } from "./plexMono";
import "@/app/challenges/atlas.css";

/* Just the moving picture from a challenge page: no controls, legend or caption. It switches between
   the figure's two states by itself, and runs only while it is on screen. */
export default function ChallengeAnimation({ challenge }: { challenge: SubPostChallenge }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let fig: { destroy(): void; pause(): void; resume(): void } | null = null;
    let loading = false, cancelled = false, seen = false;
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (fig) return seen ? fig.resume() : fig.pause();
      if (!seen || loading) return;
      loading = true;
      Promise.all([import("@/lib/challenges/viz"), document.fonts.ready]).then(([viz]) => {
        if (cancelled) return;
        fig = viz.mountFigure(el, challenge.id, { cycle: 6 });
        if (!seen) fig.pause();
      });
    }, { rootMargin: "100px" });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      fig?.destroy();
    };
  }, [challenge.id]);
  return (
    <div className={`atlas atlas-embed atlas-anim ${plexMono.variable}`} ref={ref} role="img" aria-label={`Animation: ${challenge.title}`}>
      <div className="plate" />
    </div>
  );
}
