"use client";

import { C, Frame, XAxis, scale, useHot } from "./kit";

const PRICE = 3.99;
const PARTS = [
  { k: "energy", name: "Energy and facility", v: 0.33, color: C.teal, text: "Energy and facility: $0.33 of the $3.99 hour (8%). Electricity alone is about $0.10–0.13." },
  { k: "hw", name: "Hardware amortisation", v: 1.12, color: C.blue, text: "Hardware amortisation: $1.12 (28%), the GPU and server paid off over their life." },
  { k: "scarcity", name: "Scarcity premium", v: 2.54, color: C.warm, text: "Scarcity premium: $2.54 (64%), what the market pays because energised capacity is short." },
];

const POINTS = [
  { k: "i1", name: "1-year index, Oct 2025", lo: 1.7, hi: 1.7, text: "SemiAnalysis one-year H100 index, October 2025: $1.70 per hour." },
  { k: "i2", name: "1-year index, Mar 2026", lo: 2.35, hi: 2.35, text: "The same index in March 2026: $2.35, up ~40% in five months." },
  { k: "od", name: "On-demand median, late 2026", lo: 2.95, hi: 3.43, text: "On-demand median in mid to late 2026: $2.95–3.43 per hour." },
  { k: "neb", name: "Nebius, from 1 Oct 2026", lo: 4.5, hi: 4.5, text: "Nebius raised its H100 price to $4.50 per hour on 1 October 2026." },
  { k: "lam", name: "Lambda, from 16 Nov 2026", lo: 4.59, hi: 4.59, text: "Lambda lists the H100 at $4.59 per hour from 16 November 2026." },
  { k: "hyp", name: "Hyperscalers", lo: 6.88, hi: 12.29, text: "Hyperscalers charge about $6.88–12.29 per H100-hour." },
];

const usd = (v: number) => `$${v.toFixed(2)}`;

export default function GpuHour() {
  const { hot, hit, dim } = useHot();
  const item = PARTS.find((p) => p.k === hot) ?? POINTS.find((p) => p.k === hot);
  return (
    <Frame
      title="Scarcity, not electricity, sets the price of a GPU-hour"
      tag="Reported"
      legend={PARTS.map((p) => ({ label: p.name, color: p.color }))}
      readout={item ? item.text : "In an example $3.99 H100-hour, almost two-thirds is scarcity premium. Electricity is about a dime. Hover or focus a part or a price."}
      caption="Top: one published decomposition of a $3.99 H100-hour. Bottom: H100 price points in 2025–26, in dollars per GPU-hour; the green band is the electricity cost."
      source="Published cost decomposition (secondary, 2026); SemiAnalysis H100 index; provider rate cards."
      table={{
        head: ["Item", "$ per H100-hour"],
        rows: [...PARTS.map((p) => [p.name, usd(p.v)]), ...POINTS.map((p) => [p.name, p.lo === p.hi ? usd(p.lo) : `${usd(p.lo)}–${usd(p.hi)}`])],
      }}
    >
      {(W) => {
        const narrow = W < 480;
        /* the segmented bar */
        const segY = 4, segH = 28, gap = 2;
        const unit = (W - gap * (PARTS.length - 1)) / PRICE;
        let cursor = 0;
        const segs = PARTS.map((p) => {
          const s = { ...p, x: cursor, w: p.v * unit };
          cursor += s.w + gap;
          return s;
        });
        /* the price points */
        const L = narrow ? 150 : 196;
        const x = scale(0, 14, L, W - 8);
        const top = segY + segH + 40, RH = 28, yEnd = top + POINTS.length * RH, H = yEnd + 26;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="Decomposition of a GPU-hour and H100 price points">
            {segs.map((s) => {
              const share = Math.round((s.v / PRICE) * 100);
              return (
                <g key={s.k} {...hit(s.k, s.text)}>
                  <rect x={s.x} y={segY} width={s.w} height={segH} rx={4} fill={s.color} className={dim(s.k)} />
                  {s.w > 40 && (
                    <text x={s.x + 8} y={segY + segH / 2} dominantBaseline="middle" className="inv num">{s.w > 110 ? `${usd(s.v)} (${share}%)` : `${share}%`}</text>
                  )}
                </g>
              );
            })}
            <g aria-hidden="true">
              <rect x={x(0.1)} y={top} width={Math.max(2, x(0.13) - x(0.1))} height={yEnd - top} fill={C.teal} opacity={0.55} />
              <text x={x(0.13) + 6} y={top - 10} className="mono">electricity ≈ $0.10–0.13</text>
            </g>
            <XAxis x={x} ticks={narrow ? [0, 4, 8, 12] : [0, 2, 4, 6, 8, 10, 12, 14]} y0={top} y1={yEnd} fmt={(t) => `$${t}`} />
            {POINTS.map((p, i) => {
              const yc = top + i * RH + RH / 2;
              return (
                <g key={p.k} {...hit(p.k, p.text)}>
                  <rect x={0} y={yc - RH / 2} width={W} height={RH} className="hl" />
                  <g className={dim(p.k)}>
                    <text x={0} y={yc} dominantBaseline="middle">{narrow ? p.name.replace(", late 2026", "").replace(", from ", ", ") : p.name}</text>
                    {p.hi > p.lo && <rect x={x(p.lo)} y={yc - 3} width={x(p.hi) - x(p.lo)} height={6} rx={3} fill={C.blue} />}
                    <circle cx={x(p.lo)} cy={yc} r={5} fill={C.blue} stroke={C.surface} strokeWidth={2} />
                    {p.hi > p.lo && <circle cx={x(p.hi)} cy={yc} r={5} fill={C.blue} stroke={C.surface} strokeWidth={2} />}
                    {(() => {
                      const label = p.lo === p.hi ? usd(p.lo) : `${usd(p.lo)}–${usd(p.hi)}`;
                      const fitsRight = x(p.hi) + 10 + label.length * 7 <= W;
                      return (
                        <text x={fitsRight ? x(p.hi) + 10 : x(p.lo) - 10} y={yc} dominantBaseline="middle" textAnchor={fitsRight ? "start" : "end"} className="num">{label}</text>
                      );
                    })()}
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
