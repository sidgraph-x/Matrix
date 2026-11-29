"use client";

import { C, Frame, scale, useHot } from "./kit";

type Layer = { k: string; name: string; bind?: [number, number]; ease?: [number, number]; when: string; text: string };

/* Timing from the research synthesis (Sec. 1 and Fig. 1). Bars are indicative, not forecasts. */
const LAYERS: Layer[] = [
  { k: "energy", name: "Primary energy", when: "Not binding", text: "Primary energy is not binding for AI. 2026 brought an oil and gas security shock; an LNG glut is possible after it." },
  { k: "gen", name: "Firm generation", bind: [2026, 2029.5], ease: [2029.5, 2031], when: "Binds 2026–2030; eases 2029–2031", text: "Firm generation: gas-turbine slots, nuclear timelines and deferred coal retirements. Binds 2026–2030; eases 2029–2031." },
  { k: "grid", name: "Grid and transformers", bind: [2026, 2030], ease: [2030, 2031], when: "Binds now to 2030", text: "Grid: interconnection queues with a median wait over five years, and transformers that take ~2.5–3 years. Binds now to 2030; flexible connections ease it in part." },
  { k: "tx", name: "Transmission", bind: [2026, 2033], ease: [2033, 2035], when: "Structural, 2030s", text: "Transmission: at least 25 million km of new lines and 15 million km of upgrades are needed globally within ten years. A 2030s problem." },
  { k: "fac", name: "Facility", bind: [2026, 2028.1], ease: [2028.1, 2029], when: "Binds 2026–2028", text: "Facility: liquid cooling, 800 VDC power, construction labour, $11–20M per MW. Binds 2026–2028." },
  { k: "chips", name: "Chips and memory", bind: [2026, 2028], ease: [2028, 2028.6], when: "Binds to end-2027; eases 2028", text: "Chips and memory: the HBM shortage, advanced packaging and export controls. Binds to the end of 2027; eases in 2028." },
  { k: "cap", name: "Capital", bind: [2026.3, 2028.1], ease: [2028.1, 2029], when: "Binds 2026–2027", text: "Capital: neocloud credit spreads and hyperscaler free cash flow. Binds 2026–2027; easing depends on AI revenue." },
  { k: "price", name: "GPU-hour price", bind: [2026, 2028], ease: [2028, 2029], when: "Scarcity premium to ~2028", text: "GPU-hour price: a scarcity premium of ~50–65% of the price, until energised capacity catches up around 2028." },
];

const TODAY = 2026 + 10.9 / 12;

export default function Stack() {
  const { hot, hit, dim } = useHot();
  const layer = LAYERS.find((l) => l.k === hot);
  return (
    <Frame
      title="When each layer of the stack binds, and when it eases"
      tag="Projection"
      legend={[
        { label: "Binding", color: C.warm },
        { label: "Easing", color: C.soft },
      ]}
      readout={layer ? layer.text : "Chips and facilities ease around 2028. The grid binds to 2030 and transmission into the 2030s. Hover or focus a layer."}
      caption="Indicative timing, from primary energy at the top to the price of compute at the bottom."
      source="Research synthesis (Nov 2026), Sec. 1 and 6.1."
      table={{ head: ["Layer", "Timing"], rows: LAYERS.map((l) => [l.name, l.when]) }}
    >
      {(W) => {
        const narrow = W < 480;
        const L = narrow ? 128 : 172;
        const x = scale(2026, 2035, L, W - 8);
        const RH = 30, top = 20, yEnd = top + LAYERS.length * RH, H = yEnd + 26;
        const years = narrow ? [2026, 2028, 2030, 2032, 2034] : [2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="group" aria-label="When each layer binds and eases, 2026 to 2035">
            <g aria-hidden="true">
              {years.map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={top} y2={yEnd} stroke={C.grid} />
                  <text x={x(t)} y={yEnd + 16} textAnchor="middle" className="mute num">{t}</text>
                </g>
              ))}
              <line x1={x(TODAY)} x2={x(TODAY)} y1={top - 6} y2={yEnd} stroke={C.ink} strokeDasharray="3 3" />
              <text x={x(TODAY) + 4} y={top - 8} className="mono">today</text>
            </g>
            {LAYERS.map((l, i) => {
              const yc = top + i * RH + RH / 2;
              return (
                <g key={l.k} {...hit(l.k, l.text)}>
                  <rect x={0} y={yc - RH / 2} width={W} height={RH} className="hl" />
                  <g className={dim(l.k)}>
                    <text x={0} y={yc} dominantBaseline="middle">{l.name}</text>
                    {l.bind && <rect x={x(l.bind[0])} y={yc - 7} width={x(l.bind[1]) - x(l.bind[0]) - 1} height={14} rx={3} fill={C.warm} />}
                    {l.ease && <rect x={x(l.ease[0]) + 1} y={yc - 7} width={x(l.ease[1]) - x(l.ease[0]) - 1} height={14} rx={3} fill={C.soft} />}
                    {!l.bind && <text x={x(TODAY) + 8} y={yc} dominantBaseline="middle" className="mono mute">not binding for AI</text>}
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
