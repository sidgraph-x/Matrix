"use client";

import { useEffect, useRef, useState } from "react";
import { createStage, type Stage } from "./engine";

/*
 * The landing page's moving background: human progress from the first fire to orbit, drawn as
 * coloured ASCII. Fills its parent. With reduced motion it shows one still frame; without WebGL2
 * it shows the first era as a plain image.
 */

const ART = "/hero/eras.webp";
const STILL = "/hero/firelight.webp";
const STILL_T = 4.5; // the frame shown when motion is off: the first fire, ember mid-flight

export default function ErasStage({ className = "" }: { className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [freeze, setFreeze] = useState<number | null>(null);
  const clock = useRef({ t: 0, last: 0 });

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    /* eslint-disable react-hooks/set-state-in-effect -- read browser-only facts after mount */
    setReduce(mq.matches);
    // ?t=<seconds> holds the story at one moment, for reviewing a frame
    const t = Number(new URLSearchParams(location.search).get("t"));
    if (t > 0) { clock.current.t = t; setFreeze(t); }
    /* eslint-enable react-hooks/set-state-in-effect */
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // build the stage once the artwork has loaded
  useEffect(() => {
    const canvas = cv.current;
    if (!canvas) return;
    let dead = false;
    const img = new Image();
    img.decoding = "async";
    img.src = ART;
    img.decode().then(
      () => {
        if (dead) return;
        const s = createStage(canvas, img);
        if (!s) { setFailed(true); return; }
        stage.current = s;
        s.frame(clock.current.t || STILL_T);
      },
      () => !dead && setFailed(true),
    );
    const ro = new ResizeObserver(() => {
      const s = stage.current;
      if (!s) return;
      s.resize();
      s.frame(clock.current.t || STILL_T);
    });
    ro.observe(canvas);
    return () => {
      dead = true;
      ro.disconnect();
      stage.current?.dispose();
      stage.current = null;
    };
  }, []);

  // other moving parts of the page (the rollout tree) follow the Pause motion button
  useEffect(() => {
    dispatchEvent(new CustomEvent("eras:motion", { detail: paused }));
  }, [paused]);

  // run the clock; it stops while paused, with reduced motion, and (by the browser) in hidden tabs
  const still = paused || reduce || freeze !== null;
  useEffect(() => {
    if (still) {
      if (reduce && freeze === null) { clock.current.t = STILL_T; stage.current?.frame(STILL_T); }
      return;
    }
    let raf = 0;
    clock.current.last = 0;
    const tick = (now: number) => {
      const c = clock.current;
      // advance by real elapsed time, capped so a background tab doesn't jump the story
      if (c.last) c.t += Math.min(0.05, (now - c.last) / 1000);
      c.last = now;
      stage.current?.frame(c.t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, reduce, freeze]);

  return (
    <div className={`absolute inset-0 ${className}`}>
      {failed ? (
        // eslint-disable-next-line @next/next/no-img-element -- decorative still; next/image adds nothing for a background
        <img src={STILL} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      ) : (
        <canvas ref={cv} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
      )}
      {!failed && !reduce && (
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
          className="absolute top-5 right-5 z-10 min-h-9 rounded-full [body:has(#manifesto-panel:not([hidden]))_&]:hidden md:top-auto md:right-4 md:bottom-4 bg-night/80 px-3.5 text-[13px] text-night-ink backdrop-blur-sm transition-colors hover:bg-night"
        >
          {paused ? "Play motion" : "Pause motion"}
        </button>
      )}
    </div>
  );
}
