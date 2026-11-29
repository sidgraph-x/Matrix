"use client";

import { useState } from "react";
import { C, Frame, XAxis, Slider, hbar, scale, useHot } from "./kit";

/* Per gigawatt of IT load: 1,000 MW × 8,760 h × PUE 1.2 = 10.5 TWh a year. */
const MWH_PER_GW_YEAR = 1000 * 8760 * 1.2;
const DOMAIN = 50; // $B, fixed so the bars do not rescale as the sliders move

const money = (b: number) => (b >= 10 ? `$${b.toFixed(0)}B` : `$${b.toFixed(1)}B`);

export default function Speed() {
  const [price, setPrice] = useState(80);
  const [capital, setCapital] = useState(8);
  const [premium, setPremium] = useState(2.5);
  const [months, setMonths] = useState(24);
  const { hit, dim } = useHot();

  const energyPerYear = (MWH_PER_GW_YEAR * price) / 1e9; // $B
  const capitalPerYear = capital; // $M per MW-year = $B per GW-year
  const share = energyPerYear / (energyPerYear + capitalPerYear);
  const idle = capitalPerYear * (months / 12);
  const fast = premium * energyPerYear * (months / 12);
  const breakEven = capitalPerYear / energyPerYear;
  const yrs = months % 12 === 0 ? `${months / 12} year${months === 12 ? "" : "s"}` : `${months} months`;

  const verdict =
    fast < idle
      ? `Waiting ${yrs} leaves ${money(idle)} of capital idle per GW. Power at ${premium}× the grid price for the same ${yrs} costs ${money(fast)}, so fast power wins by ${money(idle - fast)}.`
      : `At ${premium}× the grid price, fast power costs ${money(fast)} over ${yrs}, more than the ${money(idle)} of capital that waiting would idle.`;

  const rows = [
    { k: "idle", name: "Capital idle while waiting", v: idle, color: C.warm, label: `Capital idle while waiting: ${money(idle)}` },
    { k: "fast", name: `Energy bill at ${premium}× price`, v: fast, color: C.teal, label: `Energy bill for fast power over the same period: ${money(fast)}` },
  ];

  return (
    <Frame
      title="What waiting for the grid costs, against what fast power costs"
      tag="Derived"
      controls={
        <div className="calc">
          <Slider label="Grid power price" min={20} max={200} step={5} value={price} onChange={setPrice} fmt={(v) => `$${v}/MWh`} />
          <Slider label="Annualised capital" min={5} max={12} step={0.5} value={capital} onChange={setCapital} fmt={(v) => `$${v}M per MW-year`} />
          <Slider label="Price of fast power" min={1} max={5} step={0.25} value={premium} onChange={setPremium} fmt={(v) => `${v}× grid`} />
          <Slider label="How much sooner it arrives" min={3} max={48} step={3} value={months} onChange={setMonths} fmt={(v) => `${v} months`} />
        </div>
      }
      readout={verdict}
      caption={
        <>
          <span className="calc-out">
            Electricity is <b>{(share * 100).toFixed(1)}%</b> of total cost at this price, so doubling the price raises total cost by about that much. Fast power stays cheaper than waiting until it costs about <b>{breakEven.toFixed(1)}×</b> the grid price.
          </span>{" "}
          Per gigawatt of IT load at a PUE of 1.2. Idle cost assumes the facility and chips are in place while power is pending; if chips are bought later, it is lower.
        </>
      }
      source="Derived from the research synthesis (Sec. 5.2): 1 MW IT, PUE 1.2, $7–9M per MW-year of annualised capital (servers over ~5 years, facility over ~15)."
      table={{
        head: ["Power price", "Annual energy cost per MW", "Electricity share of TCO ($8M capital)"],
        rows: [40, 80, 120, 160].map((p) => {
          const e = (8760 * 1.2 * p) / 1e6;
          return [`$${p}/MWh`, `$${e.toFixed(2)}M`, `${((e / (e + 8)) * 100).toFixed(1)}%`];
        }),
      }}
    >
      {(W) => {
        const L = W < 480 ? 150 : 200;
        const x = scale(0, DOMAIN, L, W - 52);
        const RH = 46, top = 4, yEnd = top + rows.length * RH, H = yEnd + 26;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="Idle capital against the cost of fast power, per gigawatt">
            <XAxis x={x} ticks={[0, 10, 20, 30, 40, 50]} y0={top} y1={yEnd} fmt={(t) => `$${t}B`} />
            {rows.map((r, i) => {
              const yc = top + i * RH + RH / 2;
              return (
                <g key={r.k} {...hit(r.k, r.label)}>
                  <rect x={0} y={yc - RH / 2} width={W} height={RH} className="hl" />
                  <g className={dim(r.k)}>
                    <text x={0} y={yc} dominantBaseline="middle">{r.name}</text>
                    <path d={hbar(L, x(Math.min(r.v, DOMAIN)), yc, 20)} fill={r.color} />
                    <text x={x(Math.min(r.v, DOMAIN)) + 6} y={yc} dominantBaseline="middle" className="num">{money(r.v)}</text>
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
