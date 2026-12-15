"use client";

import { useEffect, useRef } from "react";
import { renderStage, type Scene } from "./dither";

/*
 * One earlier stage on a field's route: a dark tile of dithered pixel art, square markers on two
 * corners and a numbered label above, the same width as the field's photo. The first stage is
 * drawn in coarse two-tone pixels, the second in finer ones with the ember accent. When the
 * field comes into focus the tile resolves out of noise, the second just after the first, and
 * its scene keeps moving at a deliberate, stepped frame rate.
 */

export const STAGE_W = 112;
export const STAGE_H = 76;
const STEPS = [
  { w: 56, h: 38, ss: 2, gain: 1.3, accent: false },
  { w: 112, h: 76, ss: 1, gain: 1, accent: true },
] as const;
const FPS = 12;
const RESOLVE = 0.8; // s to resolve out of noise
const STILL_T = 2.6; // the moment shown when motion is off

type Props = { scene: Scene; stage: 0 | 1; label: string; on: boolean; still: boolean; x: number; y: number };

export default function StageCard({ scene, stage, label, on, still, x, y }: Props) {
  const cv = useRef<HTMLCanvasElement>(null);
  const { w, h, ss, gain, accent } = STEPS[stage];

  useEffect(() => {
    const g = cv.current?.getContext("2d");
    if (!g || !on) return;
    const img = g.createImageData(w, h);
    const draw = (t: number, reveal: number, seed: number) => {
      renderStage(img, scene, t, reveal, accent, seed, ss, gain);
      g.putImageData(img, 0, 0);
    };
    if (still) {
      draw(STILL_T, 1, 0);
      return;
    }
    const delay = stage * 0.35;
    const start = performance.now();
    let raf = 0, last = -1, n = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (last >= 0 && now - last < 1000 / FPS) return;
      last = now;
      const s = (now - start) / 1000;
      draw(STILL_T + s, Math.min(1, Math.max(0, (s - delay) / RESOLVE)), ++n);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, still, scene, stage, w, h, ss, gain, accent]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
      style={{ left: x - STAGE_W / 2, top: y - STAGE_H / 2, width: STAGE_W }}
    >
      <span className="absolute -top-[17px] left-0 whitespace-nowrap bg-white/90 pr-1 font-mono text-[10px] uppercase leading-none tracking-[0.08em] text-neutral-500">
        <span className="text-black">0{stage + 1}</span> {label}
      </span>
      <canvas ref={cv} width={w} height={h} className="block bg-[#191714] [image-rendering:pixelated]" style={{ width: STAGE_W, height: STAGE_H }} />
      <span className="absolute -top-[3px] -left-[3px] size-[6px] bg-black" />
      <span className="absolute -right-[3px] -bottom-[3px] size-[6px] bg-black" />
    </div>
  );
}
