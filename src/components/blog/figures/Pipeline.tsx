"use client";

import { useState } from "react";
import { C, Frame, Seg, XAxis, hbar, scale, useHot, vbar } from "./kit";

const CAMPUS = [
  { k: "abilene", name: "Stargate Abilene", a: 1.2, e: 0.82, pct: 69, text: "Stargate Abilene: 1.2 GW announced, 0.82 GW running by late 2026 (69%). It arrived on time by using on-site gas." },
  { k: "colossus", name: "xAI Colossus 2", a: 1.5, e: 0.95, pct: 63, text: "xAI Colossus 2: 1.5 GW announced, 0.95 GW running (63%). It also leaned on on-site turbines." },
  { k: "rainier", name: "AWS Project Rainier", a: 2.25, e: 0.97, pct: 43, text: "AWS Project Rainier: 2.25 GW announced, ~0.97 GW running (43%; midpoint of a 0.91–1.04 GW estimate)." },
  { k: "stargate", name: "OpenAI Stargate, all US", a: 9, e: 1.0, pct: 11, text: "OpenAI Stargate across US sites: 9 GW announced, ~1 GW running (11%)." },
];

const BNEF = [
  { k: "apr25", label: "Apr 2025", v: 78, text: "BNEF, April 2025: 78 GW of US data-centre capacity by 2035." },
  { k: "dec25", label: "Dec 2025", v: 106, text: "BNEF, December 2025: 106 GW by 2035." },
  { k: "jul26", label: "Jul 2026", v: 194, text: "BNEF, July 2026: 194 GW by 2035. This figure counts pipeline; BNEF's installed base case for 2035 is 53 GW." },
];
const BASE_CASE = 53;

type Tab = "campus" | "forecast";

export default function Pipeline() {
  const [tab, setTab] = useState<Tab>("campus");
  const { hot, hit, dim } = useHot();
  const item = tab === "campus" ? CAMPUS.find((c) => c.k === hot) : BNEF.find((b) => b.k === hot);
  const fallback = tab === "campus"
    ? "Announced gigawatts arrive at 30–50% of their stated scale on the stated date. Hover or focus a campus."
    : "The headline forecast rose 2.5× in fifteen months, but it counts pipeline. BNEF's own installed base case for 2035 is 53 GW. Hover or focus a forecast.";
  return (
    <Frame
      title="Announced is not energised"
      tag="Reported"
      controls={
        <Seg<Tab>
          label="View"
          value={tab}
          onChange={setTab}
          options={[
            { value: "campus", label: "Gigawatt campuses" },
            { value: "forecast", label: "Forecast drift" },
          ]}
        />
      }
      legend={
        tab === "campus"
          ? [
              { label: "Announced", color: C.soft },
              { label: "Running, late 2026", color: C.blue },
            ]
          : [
              { label: "Forecast of 2035 US capacity", color: C.blue },
              { label: "Installed base case for 2035: 53 GW", color: C.warm, kind: "dash" },
            ]
      }
      readout={item ? item.text : fallback}
      caption={tab === "campus" ? "IT capacity in gigawatts, as estimated by Epoch AI." : "BloombergNEF's forecast of 2035 US data-centre capacity, by publication date."}
      source={tab === "campus" ? "Epoch AI estimates (Nov 2026); company statements." : "BloombergNEF US data-centre outlooks (Apr 2025, Dec 2025, Jul 2026)."}
      table={
        tab === "campus"
          ? { head: ["Campus", "Announced GW", "Running GW", "Share"], rows: CAMPUS.map((c) => [c.name, c.a, c.e, `${c.pct}%`]) }
          : { head: ["Published", "2035 US capacity, GW"], rows: [...BNEF.map((b) => [b.label, b.v]), ["Installed base case (2026 outlook)", BASE_CASE]] }
      }
    >
      {(W) => (tab === "campus" ? <Campuses W={W} hit={hit} dim={dim} /> : <Forecasts W={W} hit={hit} dim={dim} />)}
    </Frame>
  );
}

type HotProps = { hit: ReturnType<typeof useHot>["hit"]; dim: ReturnType<typeof useHot>["dim"] };

function Campuses({ W, hit, dim }: { W: number } & HotProps) {
  const L = W < 480 ? 116 : 172;
  const x = scale(0, 10, L, W - 72);
  const RH = 50, top = 4, yEnd = top + CAMPUS.length * RH, H = yEnd + 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="Announced against energised capacity at gigawatt campuses">
      <XAxis x={x} ticks={[0, 2, 4, 6, 8, 10]} y0={top} y1={yEnd} fmt={(t) => `${t} GW`} />
      {CAMPUS.map((c, i) => {
        const yc = top + i * RH + RH / 2;
        return (
          <g key={c.k} {...hit(c.k, c.text)}>
            <rect x={0} y={yc - RH / 2} width={W} height={RH} className="hl" />
            <g className={dim(c.k)}>
              <text x={0} y={yc} dominantBaseline="middle">{W < 480 ? c.name.replace("OpenAI Stargate, all US", "Stargate, all US") : c.name}</text>
              <path d={hbar(L, x(c.a), yc - 7, 12)} fill={C.soft} />
              <text x={x(c.a) + 6} y={yc - 7} dominantBaseline="middle" className="mute num">{c.a}</text>
              <path d={hbar(L, x(c.e), yc + 7, 12)} fill={C.blue} />
              <text x={x(c.e) + 6} y={yc + 7} dominantBaseline="middle" className="num">{c.e} ({c.pct}%)</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function Forecasts({ W, hit, dim }: { W: number } & HotProps) {
  const L = 52, top = 16, plotH = 200, yb = top + plotH, H = yb + 28;
  const y = scale(0, 220, yb, top);
  const band = (W - L) / BNEF.length;
  const cx = (i: number) => L + band * i + band / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="BNEF 2035 forecast by publication date">
      <g aria-hidden="true">
        {[0, 50, 100, 150, 200].map((t) => (
          <g key={t}>
            <line x1={L} x2={W} y1={y(t)} y2={y(t)} stroke={C.grid} />
            <text x={L - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="mute num">{t}</text>
          </g>
        ))}
      </g>
      {BNEF.map((b, i) => (
        <g key={b.k} {...hit(b.k, b.text)}>
          <rect x={cx(i) - band / 2} y={top} width={band} height={plotH} className="hl" />
          <g className={dim(b.k)}>
            <path d={vbar(cx(i), yb, y(b.v), 24)} fill={C.blue} />
            <text x={cx(i)} y={y(b.v) - 8} textAnchor="middle" className="num">{b.v} GW</text>
            <text x={cx(i)} y={yb + 18} textAnchor="middle" className="mute">{b.label}</text>
          </g>
        </g>
      ))}
      <g aria-hidden="true">
        <line x1={L} x2={W} y1={y(BASE_CASE)} y2={y(BASE_CASE)} stroke={C.warm} strokeWidth={2} strokeDasharray="6 4" />
      </g>
    </svg>
  );
}
