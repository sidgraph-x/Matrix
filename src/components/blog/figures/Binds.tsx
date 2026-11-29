"use client";

import { useState } from "react";
import { C, Frame, Seg, XAxis, hbar, scale, useHot, vbar, type Swatch } from "./kit";

const PJM = [
  { k: "24", label: "2024/25", v: 28.92, cap: false, text: "2024/25: $28.92/MW-day, below the cap." },
  { k: "25", label: "2025/26", v: 269.92, cap: false, text: "2025/26: $269.92/MW-day, about nine times the year before." },
  { k: "26", label: "2026/27", v: 329.17, cap: true, text: "2026/27: $329.17/MW-day, at the cap or collar." },
  { k: "27", label: "2027/28", v: 333.44, cap: true, short: "6.6 GW short", text: "2027/28: $333.44/MW-day at the cap, and 6,623 MW short of the reliability requirement. PJM's uncapped simulation: $529.80." },
  { k: "28", label: "2028/29", v: 325.0, cap: true, short: "6.8 GW short", text: "2028/29: $325.00/MW-day at the cap, and 6,831 MW short. The cap has been extended for two more auctions." },
];
const UNCAPPED = 529.8;

const ERCOT = [
  { k: "req", name: "Large-load requests", sub: "June 2026", v: 438, color: C.warm, text: "More than 438 GW of large loads had asked to connect by 18 June 2026, nearly 89% of it from data centres. 198 GW arrived in Q1 2026 alone." },
  { k: "peak", name: "Record peak demand", sub: "22 July 2026", v: 91.2, color: C.grey, text: "91,155 MW on 22 July 2026, the Texas grid's all-time peak." },
  { k: "gen", name: "New generation", sub: "synced 2024–25", v: 23, color: C.teal, text: "~23 GW of new generation connected over 2024–25." },
  { k: "ok", name: "Approved to energise", sub: "Sept 2026", v: 9.5, color: C.blue, text: "~9.5 GW of large load approved to energise: about 2% of what has been requested." },
];

type Tab = "pjm" | "ercot";

export default function Binds() {
  const [tab, setTab] = useState<Tab>("pjm");
  const [uncapped, setUncapped] = useState(false);
  const { hot, hit, dim } = useHot();

  const pjmLegend: Swatch[] = [
    { label: "Cleared at the cap or collar", color: C.warm },
    { label: "Below the cap", color: C.blue },
    ...(uncapped ? [{ label: "Uncapped simulation", color: C.warm, kind: "dash" as const }] : []),
  ];
  const item = tab === "pjm" ? PJM.find((p) => p.k === hot) : ERCOT.find((e) => e.k === hot);
  const fallback = tab === "pjm"
    ? "The last two auctions cleared at the cap and still fell short of the reliability target. Hover or focus a year."
    : "Requests are nearly five times the grid's record peak; about 2% are approved to energise. Hover or focus a bar.";

  return (
    <Frame
      title="Two grids where the crunch is already visible"
      tag="Reported"
      controls={
        <>
          <Seg<Tab>
            label="Grid"
            value={tab}
            onChange={setTab}
            options={[
              { value: "pjm", label: "PJM capacity price" },
              { value: "ercot", label: "ERCOT connection requests" },
            ]}
          />
          {tab === "pjm" && (
            <button type="button" className="tgl" aria-pressed={uncapped} onClick={() => setUncapped((u) => !u)}>
              Show uncapped estimate
            </button>
          )}
        </>
      }
      legend={tab === "pjm" ? pjmLegend : undefined}
      readout={item ? item.text : fallback}
      caption={tab === "pjm" ? "PJM capacity auction clearing price, $/MW-day, by delivery year." : "ERCOT, gigawatts."}
      source={tab === "pjm" ? "PJM Base Residual Auction results; PJM Independent Market Monitor." : "ERCOT (18 June 2026); ERCOT testimony to the Texas Senate (29 July 2026); ERCOT."}
      table={
        tab === "pjm"
          ? { head: ["Delivery year", "$/MW-day", "At cap", "Shortfall"], rows: PJM.map((p) => [p.label, p.v.toFixed(2), p.cap ? "Yes" : "No", p.short ?? "—"]) }
          : { head: ["Measure", "When", "GW"], rows: ERCOT.map((e) => [e.name, e.sub, e.v]) }
      }
    >
      {(W) => (tab === "pjm" ? <PjmChart W={W} uncapped={uncapped} hit={hit} dim={dim} /> : <ErcotChart W={W} hit={hit} dim={dim} />)}
    </Frame>
  );
}

type HotProps = { hit: ReturnType<typeof useHot>["hit"]; dim: ReturnType<typeof useHot>["dim"] };

function PjmChart({ W, uncapped, hit, dim }: { W: number; uncapped: boolean } & HotProps) {
  const L = 44, top = 18, plotH = 210, yb = top + plotH, H = yb + 28;
  const y = scale(0, 550, yb, top);
  const band = (W - L) / PJM.length;
  const cx = (i: number) => L + band * i + band / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="PJM capacity auction clearing prices">
      <g aria-hidden="true">
        {[0, 100, 200, 300, 400, 500].map((t) => (
          <g key={t}>
            <line x1={L} x2={W} y1={y(t)} y2={y(t)} stroke={C.grid} />
            <text x={L - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="mute num">${t}</text>
          </g>
        ))}
      </g>
      {uncapped && (
        <g aria-hidden="true">
          <rect x={cx(3) - 14} y={y(UNCAPPED)} width={28} height={yb - y(UNCAPPED)} rx={4} fill="none" stroke={C.warm} strokeDasharray="4 3" />
          <text x={cx(3)} y={y(UNCAPPED) - 8} textAnchor="middle" className="mono">$529.80 uncapped</text>
        </g>
      )}
      {PJM.map((p, i) => (
        <g key={p.k} {...hit(p.k, p.text)}>
          <rect x={cx(i) - band / 2} y={top} width={band} height={plotH} className="hl" />
          <g className={dim(p.k)}>
            <path d={vbar(cx(i), yb, y(p.v), 24)} fill={p.cap ? C.warm : C.blue} />
            <text x={cx(i)} y={y(p.v) - 8} textAnchor="middle" className="num">${p.v.toFixed(2)}</text>
            {p.short && !(uncapped && p.k === "27") && <text x={cx(i)} y={y(p.v) - 24} textAnchor="middle" className="mono">{band < 90 ? `−${p.short.replace(" short", "")}` : p.short}</text>}
            <text x={cx(i)} y={yb + 18} textAnchor="middle" className="mute num">{p.label}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

function ErcotChart({ W, hit, dim }: { W: number } & HotProps) {
  const L = W < 480 ? 132 : 172;
  const x = scale(0, 500, L, W - 56);
  const RH = 46, top = 4, yEnd = top + ERCOT.length * RH, H = yEnd + 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="ERCOT large-load requests against supply">
      <XAxis x={x} ticks={[0, 100, 200, 300, 400, 500]} y0={top} y1={yEnd} fmt={(t) => `${t}`} />
      {ERCOT.map((e, i) => {
        const yc = top + i * RH + RH / 2;
        return (
          <g key={e.k} {...hit(e.k, e.text)}>
            <rect x={0} y={yc - RH / 2} width={W} height={RH} className="hl" />
            <g className={dim(e.k)}>
              <text x={0} y={yc - 7} dominantBaseline="middle">{e.name}</text>
              <text x={0} y={yc + 9} dominantBaseline="middle" className="mute">{e.sub}</text>
              <path d={hbar(L, x(e.v), yc, 18)} fill={e.color} />
              <text x={x(e.v) + 6} y={yc} dominantBaseline="middle" className="num">{e.v} GW</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
