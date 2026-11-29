"use client";

import type { ReactNode } from "react";
import { C, Frame, XAxis, scale, useHot, type Swatch, type Table } from "./kit";

export type Rung = { k: string; name: string; v: number; v2?: number; label: string; color: string; text: string };
export type Gap = { from: string; to: string; label: string };

/* Quantities that span many orders of magnitude, one per row, as dots on a log axis. */
export function LogLadder({ title, tag, rungs, decades, fmt, legend, gap, idle, caption, source, table }: {
  title: string; tag: string; rungs: Rung[]; decades: [number, number]; fmt(v: number): string; legend: Swatch[]; gap?: Gap; idle: string; caption?: ReactNode; source: string; table: Table;
}) {
  const { hot, hit, dim } = useHot();
  const row = rungs.find((r) => r.k === hot);
  return (
    <Frame title={title} tag={tag} legend={legend} readout={row ? row.text : idle} caption={caption} source={source} table={table}>
      {(W) => {
        const pad = 26, x = scale(decades[0], decades[1], pad, W - pad);
        const X = (v: number) => x(Math.log10(v));
        const RH = 54, top = 4, yEnd = top + rungs.length * RH, H = yEnd + 26;
        const ticks = Array.from({ length: decades[1] - decades[0] + 1 }, (_, i) => decades[0] + i);
        const yc = (i: number) => top + i * RH + 36;
        const a = gap && rungs.findIndex((r) => r.k === gap.from), b = gap && rungs.findIndex((r) => r.k === gap.to);
        return (
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label={title}>
            <XAxis x={x} ticks={ticks} y0={top} y1={yEnd} fmt={(t) => fmt(10 ** t)} />
            {gap && a !== undefined && b !== undefined && (() => {
              const xa = X(rungs[a].v), xb = X(rungs[b].v), y = yc(b) - 18;
              return (
                <g aria-hidden="true">
                  <path d={`M${xa},${yc(a) + 9}V${y}H${xb - 2}`} fill="none" stroke={C.ink} strokeWidth={1} strokeDasharray="3 3" />
                  <text x={xb - 6} y={y - 9} textAnchor="end" className="halo" fontWeight={600}>{gap.label}</text>
                </g>
              );
            })()}
            {rungs.map((r, i) => {
              const y = yc(i), x1 = X(r.v), x2 = X(r.v2 ?? r.v);
              return (
                <g key={r.k} {...hit(r.k, r.text)}>
                  <rect x={0} y={top + i * RH} width={W} height={RH} className="hl" />
                  <g className={dim(r.k)}>
                    <text x={pad} y={y - 18} dominantBaseline="middle" className="halo">{r.name}</text>
                    <line x1={pad} x2={x1} y1={y} y2={y} stroke={r.color} strokeWidth={2} opacity={0.4} />
                    {r.v2 && <line x1={x1} x2={x2} y1={y} y2={y} stroke={r.color} strokeWidth={5} strokeLinecap="round" />}
                    <circle cx={x1} cy={y} r={6} fill={r.color} stroke={C.surface} strokeWidth={2} />
                    {r.v2 && <circle cx={x2} cy={y} r={6} fill={r.color} stroke={C.surface} strokeWidth={2} />}
                    {x2 + 12 + r.label.length * 7 < W
                      ? <text x={x2 + 12} y={y} dominantBaseline="middle" className="num halo">{r.label}</text>
                      : <text x={W} y={y - 18} textAnchor="end" dominantBaseline="middle" className="num halo">{r.label}</text>}
                  </g>
                </g>
              );
            })}
          </svg>
        );
      }}
    </Frame>
  );
}
