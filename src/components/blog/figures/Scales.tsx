"use client";

import { C, Frame, XAxis, hbar, scale, useHot } from "./kit";

const ROWS = [
  { k: "world", name: "World", v: 1.7, p: [2.8, 2.8], text: "World: data centres used ~485 TWh in 2025, about 1.7% of global electricity. The IEA's base case reaches ~950 TWh, about 2.8%, by 2030." },
  { k: "china", name: "China", v: 1.6, text: "China: computing centres used ~170 TWh, 1.6% of national electricity. China is power-rich and constrained by chips and HBM instead." },
  { k: "us", name: "United States", v: 5.9, p: [9, 17], text: "United States: ~5.9% of electricity in 2025 (BNEF). EPRI projects 9–17% by 2030." },
  { k: "ie", name: "Ireland", v: 23, text: "Ireland: 23% of metered electricity in 2025, up from 5% in 2015. New connections are limited in practice." },
  { k: "va", name: "Virginia", v: 25, p: [39, 57], text: "Virginia: about a quarter of the state's electricity (EPRI), possibly 39–57% by 2030. Residential prices rose 13% in 2026." },
] as const;

const fmtRange = (p: readonly number[]) => (p[0] === p[1] ? `${p[0]}%` : `${p[0]}–${p[1]}%`);

export default function Scales() {
  const { hot, hit, dim } = useHot();
  const row = ROWS.find((r) => r.k === hot);
  return (
    <Frame
      title="Data centres' share of electricity depends on where you measure it"
      tag="Reported"
      legend={[
        { label: "2025", color: C.blue },
        { label: "2030 projection", color: C.soft, kind: "line" },
      ]}
      readout={row ? row.text : "Under 2% of the world's electricity, and about a quarter of Virginia's. Hover or focus a row for its source."}
      source="IEA; BNEF; EPRI Powering Intelligence 2026; national metered data, via the research synthesis (Nov 2026)."
      table={{
        head: ["Scale", "2025", "2030 projection"],
        rows: ROWS.map((r) => [r.name, `${r.v}%`, "p" in r ? fmtRange(r.p) : "—"]),
      }}
    >
      {(W) => {
        const L = W < 480 ? 96 : 128;
        const x = scale(0, 60, L, W - 64);
        const RH = 48, top = 6, H = top + ROWS.length * RH + 26;
        const yEnd = top + ROWS.length * RH;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="Data-centre share of electricity by scale">
            <XAxis x={x} ticks={[0, 10, 20, 30, 40, 50, 60]} y0={top} y1={yEnd} fmt={(t) => `${t}%`} />
            {ROWS.map((r, i) => {
              const yc = top + i * RH + RH / 2;
              const p = "p" in r ? r.p : null;
              return (
                <g key={r.k} {...hit(r.k, r.text)}>
                  <rect x={0} y={yc - RH / 2} width={W} height={RH} className="hl" />
                  <g className={dim(r.k)}>
                    <text x={0} y={yc - 2} dominantBaseline="middle">{r.name}</text>
                    <path d={hbar(L, x(r.v), yc - 6, 14)} fill={C.blue} />
                    <text x={x(r.v) + 6} y={yc - 6} dominantBaseline="middle" className="num">{r.v}%</text>
                    {p && (p[0] === p[1] ? (
                      <circle cx={x(p[0])} cy={yc + 11} r={4} fill={C.soft} stroke={C.surface} strokeWidth={2} />
                    ) : (
                      <rect x={x(p[0])} y={yc + 8} width={x(p[1]) - x(p[0])} height={6} rx={3} fill={C.soft} />
                    ))}
                    {p && <text x={x(p[1]) + 8} y={yc + 11} dominantBaseline="middle" className="mute num">{fmtRange(p)}</text>}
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
