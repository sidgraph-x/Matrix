"use client";

import { C, Frame, XAxis, scale, useHot } from "./kit";

const SCENARIOS = [
  {
    k: "high", name: "High-AI", p: 25, lo: 80, hi: 100, color: C.warm, twh: "~1,100–1,200 TWh",
    text: "High-AI (~25%): 80–100+ GW in the US; ~1,100–1,200 TWh globally. Agentic and video use explode, bottlenecks clear faster and capital stays open. Expect rolling curtailment of new loads, on-site gas at scale, more coal deferrals and GPU rent spikes.",
  },
  {
    k: "base", name: "Base", p: 55, lo: 45, hi: 60, color: C.blue, twh: "~950 TWh",
    text: "Base (~55%): 45–60 GW in the US; ~950 TWh globally. Capex of $700B–1T a year; GE reaches 30 GW of turbines a year by 2030; gas, restarts, solar and storage fill in. PJM prices stay at the cap through 2029; GPU prices firm, then soften as Rubin ramps in 2027–28.",
  },
  {
    k: "bust", name: "Efficiency or bust", p: 20, lo: 35, hi: 40, color: C.teal, twh: "~700–800 TWh",
    text: "Efficiency or bust (~20%): 35–40 GW in the US; ~700–800 TWh globally. A neocloud credit event or disappointing returns cut capex by 30–50%. Queue positions strand, PJM prices fall from the cap, H100s go back to $1–2 an hour, and ratepayers carry over-procured capacity.",
  },
];

/* 0.55 × 52.5 + 0.25 × 90 + 0.20 × 37.5 */
const EXPECTED = 59;

export default function Scenarios() {
  const { hot, hit, dim } = useHot();
  const s = SCENARIOS.find((x) => x.k === hot);
  return (
    <Frame
      title="US data-centre load in 2030, three ways"
      tag="Projection"
      legend={[
        ...SCENARIOS.map((x) => ({ label: `${x.name}, ~${x.p}%`, color: x.color })),
        { label: "Probability-weighted, ~59 GW", color: C.ink, kind: "line" as const },
      ]}
      readout={s ? s.text : "Weighting each range by its probability gives about 59 GW of US load in 2030, and ~960 TWh globally, close to the IEA base case. Hover or focus a scenario."}
      caption="Probabilities are judgement, not model output. The expected value uses each range's midpoint: 0.55 × 52.5 + 0.25 × 90 + 0.20 × 37.5 ≈ 59 GW."
      source="Research synthesis scenario framework (Nov 2026), Sec. 7, drawing on the IEA's range."
      table={{
        head: ["Scenario", "Probability", "US load 2030", "Global 2030"],
        rows: SCENARIOS.map((x) => [x.name, `~${x.p}%`, `${x.lo}–${x.hi} GW`, x.twh]),
      }}
    >
      {(W) => {
        const narrow = W < 480;
        const L = narrow ? 124 : 160;
        const x = scale(0, 110, L, narrow ? W - 12 : W - 76);
        const RH = 44, top = 22, yEnd = top + SCENARIOS.length * RH, H = yEnd + 26;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="US data-centre load in 2030 by scenario">
            <XAxis x={x} ticks={[0, 20, 40, 60, 80, 100]} y0={top} y1={yEnd} fmt={(t) => `${t} GW`} />
            {SCENARIOS.map((sc, i) => {
              const yc = top + i * RH + RH / 2;
              return (
                <g key={sc.k} {...hit(sc.k, sc.text)}>
                  <rect x={0} y={yc - RH / 2} width={W} height={RH} className="hl" />
                  <g className={dim(sc.k)}>
                    <text x={0} y={yc - 7} dominantBaseline="middle">{narrow ? sc.name.replace("Efficiency or bust", "Bust") : sc.name}</text>
                    <text x={0} y={yc + 9} dominantBaseline="middle" className="mute">{narrow ? `~${sc.p}%, ${sc.lo}–${sc.hi} GW` : `~${sc.p}% likely`}</text>
                    <rect x={x(sc.lo)} y={yc - 7} width={x(sc.hi) - x(sc.lo)} height={14} rx={7} fill={sc.color} />
                    {/* labels sit away from the expected-value line */}
                    {narrow ? null : sc.hi > EXPECTED + 5 ? (
                      <text x={x(sc.hi) + 8} y={yc} dominantBaseline="middle" className="num">{sc.lo}–{sc.hi} GW</text>
                    ) : (
                      <text x={x(sc.lo) - 8} y={yc} dominantBaseline="middle" textAnchor="end" className="num">{sc.lo}–{sc.hi} GW</text>
                    )}
                  </g>
                </g>
              );
            })}
            <g aria-hidden="true">
              <line x1={x(EXPECTED)} x2={x(EXPECTED)} y1={top - 8} y2={yEnd} stroke={C.ink} strokeWidth={2} />
              <text x={x(EXPECTED)} y={top - 12} textAnchor="middle" className="mono">≈ 59 GW</text>
            </g>
          </svg>
        );
      }}
    </Frame>
  );
}
