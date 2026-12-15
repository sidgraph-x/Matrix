"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { S3I, VERTICALS } from "./data";
import { STAGE_ICONS } from "./icons";
import { grow, layout, paint, place, type Frame } from "./tree";

/*
 * The landing page's tree box: S3I on the left, the trajectories it explores fanning out, and a
 * photo of each field it works in, placed across the tree where its route ends. The tree is drawn
 * once and stays. Focus moves from field to field: its route darkens, the branches it weighed come
 * forward, and two drawings appear along the route, the field's earlier stages, leading to the
 * photo. Pointing at or tabbing to a field shows that one instead. The page's Pause motion button
 * stops it, and with reduced motion it stays on S3I without moving.
 */

const SLOT = 4.5; // s each item stays in focus
const EASE = 5; // how quickly focus crossfades, per second
const CARD_W = 112; // photo card, px
const CARD_H = 73;

export default function VerticalsTree({ covered = false, className = "", intro }: { covered?: boolean; className?: string; intro?: React.ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [auto, setAuto] = useState(-1);
  const [hover, setHover] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [freeze, setFreeze] = useState(false);
  const active = hover ?? (reduce ? -1 : auto);
  const item = active === -1 ? S3I : VERTICALS[active];

  const tree = useMemo(() => grow(VERTICALS.map((v) => v.at)), []);
  const frame = useMemo<Frame | null>(() => (size ? layout(size.w, size.h, CARD_W) : null), [size]);
  const clock = useRef({ t: 0, last: 0 });
  // focus weights, eased toward the active item each frame
  const weights = useRef({ w: VERTICALS.map(() => 0), all: 1 });
  const live = useRef<{ active: number; frame: Frame | null }>({ active: -1, frame: null });

  useEffect(() => {
    live.current = { active, frame };
  }, [active, frame]);

  const draw = (dt: number) => {
    const c = cv.current, f = live.current.frame;
    const g = c?.getContext("2d");
    if (!g || !f) return;
    const a = live.current.active, ws = weights.current;
    const k = dt < 0 ? 1 : Math.min(1, dt * EASE); // dt < 0: snap
    ws.w = ws.w.map((v, i) => v + ((i === a ? 1 : 0) - v) * k);
    ws.all += ((a === -1 ? 1 : 0) - ws.all) * k;
    paint(g, f, tree, ws.w, ws.all, clock.current.t);
  };
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });

  // browser-only facts: reduced motion, a frozen review moment, and the page's Pause motion button
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    /* eslint-disable react-hooks/set-state-in-effect -- read browser-only facts after mount */
    setReduce(mq.matches);
    // ?t=<seconds> holds the page at one moment, for reviewing a frame
    const t = Number(new URLSearchParams(location.search).get("t"));
    if (t > 0) {
      clock.current.t = t;
      setFreeze(true);
      setAuto((Math.floor(t / SLOT) % (VERTICALS.length + 1)) - 1);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
    const onReduce = () => setReduce(mq.matches);
    const onMotion = (e: Event) => setHeld((e as CustomEvent<boolean>).detail);
    mq.addEventListener("change", onReduce);
    addEventListener("eras:motion", onMotion);
    return () => {
      mq.removeEventListener("change", onReduce);
      removeEventListener("eras:motion", onMotion);
    };
  }, []);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const c = cv.current;
    if (!c || !size) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    c.width = Math.round(size.w * dpr);
    c.height = Math.round(size.h * dpr);
    c.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawRef.current(-1);
  }, [size]);

  // the clock stops while paused, with reduced motion, while the manifesto covers the box, and
  // (by the browser) in hidden tabs; focus still crossfades when someone points at a field
  const still = held || reduce || freeze || covered;
  useEffect(() => {
    if (!frame) return;
    let raf = 0, last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!still) {
        clock.current.t += dt;
        setAuto((Math.floor(clock.current.t / SLOT) % (VERTICALS.length + 1)) - 1);
      }
      drawRef.current(freeze ? -1 : dt);
      // a still tree only needs frames until a crossfade settles
      const ws = weights.current, a = live.current.active;
      const settled = ws.w.every((v, i) => Math.abs(v - (i === a ? 1 : 0)) < 0.002) && Math.abs(ws.all - (a === -1 ? 1 : 0)) < 0.002;
      if (!still || !settled) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, freeze, frame, active]);

  const enter = (k: number) => () => setHover(k);
  const leave = (k: number) => () => setHover((h) => (h === k ? null : h));
  const label = (on: boolean) =>
    `absolute -translate-y-1/2 cursor-default whitespace-nowrap rounded-[3px] px-1.5 py-1 text-[13px] leading-none transition-colors ${
      on ? "bg-black text-white" : "bg-transparent text-neutral-700 hover:text-black"
    }`;

  return (
    <div className={`relative flex ${covered ? "invisible" : ""} ${className}`}>
      <div ref={area} className="relative min-h-0 flex-1">
        <canvas ref={cv} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
        {frame && (
          <ul aria-label="Fields S3I works in" className="m-0 list-none p-0">
            {VERTICALS.map((v, k) => {
              const on = active === k;
              const [x, y] = place(frame, ...v.at);
              return (
                <li key={v.key}>
                  {/* the earlier stages, drawn along the route while it is in focus */}
                  {tree.stages[k].map((n, s) => {
                    const [sx, sy] = place(frame, tree.nodes[n].x, tree.nodes[n].y);
                    return (
                      <span
                        key={s}
                        aria-hidden="true"
                        className={`pointer-events-none absolute flex -translate-1/2 flex-col items-center gap-1 transition-[opacity,transform] duration-500 ${on ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
                        style={{ left: sx, top: sy + 11 }}
                      >
                        <span className="size-[34px] border border-black bg-white p-[5px] text-black shadow-[0_6px_16px_-8px_rgba(0,0,0,.5)]">
                          {STAGE_ICONS[v.key][s]}
                        </span>
                        <span className="whitespace-nowrap bg-white/90 px-1 text-[10.5px] leading-tight text-neutral-600">{v.stages[s]}</span>
                      </span>
                    );
                  })}
                  {/* the field itself: its photo where the route ends */}
                  <button
                    type="button"
                    aria-describedby="field-line"
                    onPointerEnter={enter(k)}
                    onPointerLeave={leave(k)}
                    onFocus={enter(k)}
                    onBlur={leave(k)}
                    className="group absolute flex cursor-default flex-col items-start gap-1 border-0 bg-transparent p-0 text-left"
                    style={{ left: x + 4, top: y - CARD_H / 2 - 20, width: CARD_W }}
                  >
                    <span className={`whitespace-nowrap rounded-[2px] px-1 py-0.5 text-[12px] leading-none transition-colors ${on ? "bg-black text-white" : "bg-white/90 text-neutral-800"}`}>
                      {v.name}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element -- small fixed-size photos, already sized for the card */}
                    <img
                      src={v.photo}
                      alt=""
                      width={CARD_W}
                      height={CARD_H}
                      draggable={false}
                      className={`block bg-neutral-200 object-cover transition-[outline-color,filter] duration-300 outline-2 outline-offset-2 ${on ? "outline outline-[rgb(255,107,44)]" : "outline outline-transparent"} ${active === -1 || on ? "" : "brightness-[.92] saturate-[.75]"}`}
                      style={{ width: CARD_W, height: CARD_H }}
                    />
                  </button>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                aria-describedby="field-line"
                onPointerEnter={enter(-1)}
                onPointerLeave={leave(-1)}
                onFocus={enter(-1)}
                onBlur={leave(-1)}
                className={`${label(active === -1)} -translate-x-1/2 translate-y-0 font-bold`}
                style={{ left: frame.x0, top: frame.cy + frame.cube * 1.9 }}
              >
                {S3I.name}
              </button>
            </li>
          </ul>
        )}
      </div>
      {/* what S3I does in the field in focus, in the corner the fan leaves empty */}
      <div className="pointer-events-none absolute top-[clamp(16px,2vw,28px)] left-[clamp(20px,2.4vw,36px)] flex w-[min(460px,44%)] flex-col gap-3">
        {intro}
        <p id="field-line" aria-live="off" className="m-0 bg-white/85 text-[13.5px] leading-[1.45] text-neutral-700">
          <span className="font-bold text-black">{item.name}</span>{" "}
          {item.line}
        </p>
      </div>
    </div>
  );
}
