"use client";

import { C, Frame, scale, useHot, vbar } from "./kit";

const ROWS = [
  { name: "Queue and studies", status: "Moving", cls: "is-risk", rule: "ERCOT batch (Jun 2026); PJM one-year (proposed)", model: "No automated study with published validation" },
  { name: "Ride-through", status: "Partly solved", cls: "is-bullish", rule: "ERCOT (1 Aug 2026); PJM (16 Jan 2027); NERC 2027", model: "PERC1 baseline, none validated against an event" },
  { name: "Loss limit", status: "New constraint", cls: "is-risk", rule: "ERCOT 2,720 MW operating limit", model: "ERCOT planning case only" },
  { name: "Load swing", status: "Open", cls: "is-bearish", rule: "None by frequency", model: "One production source" },
];

const EVENTS = [
  { k: "a", when: "Jul 2024", v: 1500, text: "10 July 2024: Dominion's zone in Northern Virginia lost about 1,500 MW of data-centre load at once." },
  { k: "b", when: "Feb 2025", v: 1500, text: "17 February 2025: about 1,500 MW again." },
  { k: "c", when: "Jul 2026", v: 3800, text: "22 July 2026: about 3,800 MW, the largest such event in PJM's history, after a fault that cleared normally. Frequency peaked at 60.092 Hz." },
];

export default function Interconnection() {
  const { hot, hit, dim } = useHot();
  const e = EVENTS.find((r) => r.k === hot);
  return (
    <Frame
      title="Four behaviours a connecting load has to get right"
      tag="Reported"
      readout={e ? e.text : "Load lost at once in Dominion's zone. ERCOT's limits are drawn for scale only: the limit depends on the size and inertia of each grid, so it does not transfer to PJM."}
      source="ERCOT; PJM; Dominion; NERC; FERC filings, 2024–2026."
      table={{ head: ["Event", "Load lost at once, MW"], rows: [...EVENTS.map((r) => [r.when, `~${r.v.toLocaleString("en-GB")}`]), ["ERCOT: frequency reaches 60.4 Hz", "3,200"], ["ERCOT operating limit", "2,720"]] }}
    >
      {(W) => {
        const H = 230, yb = H - 24, y = scale(0, 4200, yb, 10), plotR = W - (W < 420 ? 96 : 150), step = plotR / EVENTS.length;
        return (
          <>
            <ul className="scard">
              {ROWS.map((r) => (
                <li key={r.name}>
                  <p className="scard-n">{r.name} <span className={`stance-k ${r.cls}`}>{r.status}</span></p>
                  <p><b>Rule in force:</b> {r.rule}</p>
                  <p><b>Validated model:</b> {r.model}</p>
                </li>
              ))}
            </ul>
            <p className="scard-h">Data-centre load lost at once, Northern Virginia, MW</p>
            <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="Load-loss events in Dominion's zone">
              <line x1={0} x2={plotR} y1={yb} y2={yb} stroke={C.mute} />
              {EVENTS.map((r, i) => {
                const cx = step * (i + 0.5);
                return (
                  <g key={r.k} {...hit(r.k, r.text)}>
                    <rect x={step * i} y={0} width={step} height={H} className="hl" />
                    <g className={dim(r.k)}>
                      <path d={vbar(cx, yb, y(r.v), Math.min(48, step * 0.55))} fill={C.warm} />
                      <text x={cx} y={y(r.v) - 9} textAnchor="middle" className="num">~{r.v.toLocaleString("en-GB")}</text>
                      <text x={cx} y={yb + 17} textAnchor="middle" className="mute">{r.when}</text>
                    </g>
                  </g>
                );
              })}
              {[{ v: 3200, t: ["3,200 in ERCOT", "gives 60.4 Hz"], dy: -8 }, { v: 2720, t: ["2,720 ERCOT", "operating limit"], dy: 4 }].map((l) => (
                <g key={l.v} aria-hidden="true">
                  <line x1={0} x2={plotR} y1={y(l.v)} y2={y(l.v)} stroke={C.ink} strokeWidth={1} strokeDasharray="4 3" />
                  <text x={plotR + 8} y={y(l.v) + l.dy} className="mute num">{l.t[0]}</text>
                  <text x={plotR + 8} y={y(l.v) + l.dy + 14} className="mute num">{l.t[1]}</text>
                </g>
              ))}
            </svg>
          </>
        );
      }}
    </Frame>
  );
}
