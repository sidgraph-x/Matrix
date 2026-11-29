"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Validated on the figure surface #ebe5d9 (dataviz validator: lightness, chroma, CVD, contrast all pass).
   blue = the quantity being tracked, warm = stress or shortfall, teal = new supply, soft = announced or projected. */
export const C = {
  ink: "#191714",
  mute: "#6f675b",
  grid: "#d3cabc",
  surface: "#ebe5d9",
  blue: "#2f66d0",
  soft: "#a9c1ee",
  warm: "#d9481c",
  teal: "#1f8a70",
  grey: "#8a8173",
} as const;

/* Charts lay out at their measured pixel width so 12px text stays 12px on a phone. */
export function useWidth<T extends HTMLElement>(fallback = 600) {
  const ref = useRef<T>(null);
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

export const scale = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

/* Horizontal bar: square at the baseline x0, 4px rounded data end at x1. */
export function hbar(x0: number, x1: number, y: number, t: number, r = 4) {
  const w = Math.max(0, x1 - x0);
  const rr = Math.min(r, w, t / 2);
  const a = y - t / 2, b = y + t / 2, e = x0 + w;
  return `M${x0},${a}H${e - rr}Q${e},${a} ${e},${a + rr}V${b - rr}Q${e},${b} ${e - rr},${b}H${x0}Z`;
}

/* Vertical column: square at the baseline yb, 4px rounded data end at yt. */
export function vbar(cx: number, yb: number, yt: number, t: number, r = 4) {
  const h = Math.max(0, yb - yt);
  const rr = Math.min(r, h, t / 2);
  const l = cx - t / 2, rt = cx + t / 2;
  return `M${l},${yb}V${yt + rr}Q${l},${yt} ${l + rr},${yt}H${rt - rr}Q${rt},${yt} ${rt},${yt + rr}V${yb}Z`;
}

/* One hovered or focused mark per figure; the readout line shows its detail. */
export function useHot() {
  const [hot, setHot] = useState<string | null>(null);
  const hit = (k: string, label: string) => ({
    tabIndex: 0,
    role: "img" as const,
    "aria-label": label,
    className: "hit",
    onPointerEnter: () => setHot(k),
    onPointerLeave: () => setHot((h) => (h === k ? null : h)),
    onFocus: () => setHot(k),
    onBlur: () => setHot((h) => (h === k ? null : h)),
  });
  const dim = (k: string) => (hot && hot !== k ? "dim" : undefined);
  return { hot, hit, dim };
}

export type Swatch = { label: string; color: string; kind?: "box" | "line" | "dash" | "dot" };

export function Legend({ items }: { items: Swatch[] }) {
  return (
    <div className="bfig-leg">
      {items.map((s) => (
        <span key={s.label}>
          <i className={s.kind ?? "box"} style={s.kind === "dash" ? { borderColor: s.color } : { background: s.color }} />
          {s.label}
        </span>
      ))}
    </div>
  );
}

export function Seg<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange(v: T): void }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Slider({ label, min, max, step, value, onChange, fmt }: { label: string; min: number; max: number; step: number; value: number; onChange(v: number): void; fmt(v: number): string }) {
  return (
    <label className="sl">
      <span>{label}</span>
      <output>{fmt(value)}</output>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export type Table = { head: string[]; rows: (string | number)[][] };

export function DataTable({ head, rows }: Table) {
  return (
    <details className="bfig-data">
      <summary>Show the data</summary>
      <div className="tw">
        <table>
          <thead>
            <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export function Frame({
  title,
  tag,
  controls,
  legend,
  readout,
  caption,
  source,
  table,
  children,
}: {
  title: string;
  tag: string;
  controls?: ReactNode;
  legend?: Swatch[];
  readout?: ReactNode;
  caption?: ReactNode;
  source: string;
  table?: Table;
  children(width: number): ReactNode;
}) {
  const [ref, w] = useWidth<HTMLDivElement>();
  return (
    <figure className="bfig">
      <div className="bfig-head">
        <h3 className="bfig-t">{title}</h3>
        <span className="ntag">{tag}</span>
      </div>
      {controls && <div className="bfig-ctr">{controls}</div>}
      {legend && <Legend items={legend} />}
      <div className="bfig-plot" ref={ref}>{children(w)}</div>
      {readout && <p className="bfig-read" aria-live="polite">{readout}</p>}
      <figcaption>
        {caption}
        {caption ? " " : null}
        <span className="bfig-src">Source: {source}</span>
      </figcaption>
      {table && <DataTable {...table} />}
    </figure>
  );
}

/* Gridline ticks along x, with labels under the plot. */
/* Labels are thinned to every 2nd, 3rd… tick when they would collide; gridlines stay on every tick. */
export function XAxis({ x, ticks, y0, y1, fmt }: { x(v: number): number; ticks: number[]; y0: number; y1: number; fmt(v: number): string }) {
  const widest = Math.max(...ticks.map((t) => fmt(t).length)) * 7 + 10;
  let step = 1;
  while (step < ticks.length - 1 && x(ticks[step]) - x(ticks[0]) < widest) step++;
  return (
    <g aria-hidden="true">
      {ticks.map((t, i) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={y0} y2={y1} stroke={C.grid} strokeWidth={1} />
          {i % step === 0 && <text x={x(t)} y={y1 + 16} textAnchor="middle" className="mute num">{fmt(t)}</text>}
        </g>
      ))}
    </g>
  );
}
