import { C, type Swatch } from "./kit";

type Row = { label: string; v: number; text?: string; color?: string };
type Mini = { title: string; max: number; rows: Row[]; legend?: Swatch[] };

/* Small static charts for note cards. Every value is printed, so nothing depends on hover. */
const MINIS: Record<string, Mini> = {
  "dc-share": {
    title: "Data centres' share of world electricity",
    max: 4,
    rows: [
      { label: "2024", v: 1.5, text: "1.5%" },
      { label: "2025", v: 1.7, text: "1.7%" },
      { label: "2030", v: 2.8, text: "2.8%", color: C.soft },
      { label: "2035", v: 3.1, text: "3.1%", color: C.soft },
    ],
    legend: [
      { label: "Reported", color: C.blue },
      { label: "IEA base case", color: C.soft },
    ],
  },
  pjm: {
    title: "PJM clearing price, $/MW-day",
    max: 350,
    rows: [
      { label: "2024/25", v: 28.92, text: "$28.92", color: C.blue },
      { label: "2025/26", v: 269.92, text: "$269.92", color: C.blue },
      { label: "2026/27", v: 329.17, text: "$329.17", color: C.warm },
      { label: "2027/28", v: 333.44, text: "$333.44", color: C.warm },
      { label: "2028/29", v: 325, text: "$325.00", color: C.warm },
    ],
    legend: [
      { label: "Below the cap", color: C.blue },
      { label: "At the cap or collar", color: C.warm },
    ],
  },
  turbines: {
    title: "Gas-turbine order backlog, Q3 2026, GW",
    max: 130,
    rows: [
      { label: "GE Vernova", v: 122, text: "122" },
      { label: "Siemens Energy", v: 69, text: "69" },
      { label: "Mitsubishi Power", v: 35, text: "35" },
    ],
  },
  capex: {
    title: "2026 capex guidance, $ billions",
    max: 230,
    rows: [
      { label: "Amazon", v: 220, text: "~220" },
      { label: "Alphabet", v: 200, text: "~200" },
      { label: "Microsoft", v: 170, text: "~170" },
      { label: "Meta", v: 140, text: "~140" },
    ],
  },
  rack: {
    title: "Power per rack, kW",
    max: 1000,
    rows: [
      { label: "GB200 NVL72", v: 120, text: "120" },
      { label: "GB300 NVL72", v: 135, text: "135" },
      { label: "Vera Rubin NVL72", v: 227, text: "187–227" },
      { label: "Kyber / Rubin Ultra", v: 600, text: "600" },
      { label: "800 VDC target", v: 1000, text: "1,000" },
    ],
  },
  cooling: {
    title: "Added electricity demand, 2025–2035, TWh",
    max: 2400,
    rows: [
      { label: "Cooling, heatwave case", v: 2400, text: "+2,400", color: C.grey },
      { label: "Cooling", v: 1700, text: "+1,700", color: C.grey },
      { label: "Data centres, high", v: 1215, text: "+1,215" },
      { label: "Data centres, base", v: 715, text: "+715" },
    ],
    legend: [
      { label: "Space cooling", color: C.grey },
      { label: "Data centres", color: C.blue },
    ],
  },
  "gw-cost": {
    title: "All-in cost of 1 GW of AI capacity, $ billions",
    max: 60,
    rows: [
      { label: "Bernstein", v: 35, text: "35" },
      { label: "Epoch AI", v: 38, text: "38" },
      { label: "Foxconn", v: 47, text: "47" },
      { label: "Nvidia", v: 60, text: "60" },
    ],
  },
  mix: {
    title: "Share of world electricity generation, 2025, %",
    max: 35,
    rows: [
      { label: "Coal", v: 32.6, text: "32.6", color: C.grey },
      { label: "Natural gas", v: 22, text: "22", color: C.grey },
      { label: "Hydro", v: 14, text: "14" },
      { label: "Solar", v: 9.5, text: "9.5", color: C.teal },
      { label: "Nuclear", v: 9, text: "9" },
      { label: "Wind", v: 8, text: "8", color: C.teal },
      { label: "Oil", v: 2.5, text: "2.5", color: C.grey },
    ],
    legend: [
      { label: "Fossil", color: C.grey },
      { label: "Hydro and nuclear", color: C.blue },
      { label: "Wind and solar", color: C.teal },
    ],
  },
};

export function MiniFigure({ id }: { id: string }) {
  const m = MINIS[id];
  if (!m) return null;
  return (
    <figure className="mini" aria-label={m.title}>
      <figcaption className="mini-t">{m.title}</figcaption>
      <ul>
        {m.rows.map((r) => (
          <li key={r.label}>
            <span className="mini-l">{r.label}</span>
            <span className="mini-track" aria-hidden="true">
              <i style={{ width: `${(r.v / m.max) * 100}%`, background: r.color ?? C.blue }} />
            </span>
            <span className="mini-v">{r.text ?? r.v}</span>
          </li>
        ))}
      </ul>
      {m.legend && (
        <div className="mini-leg">
          {m.legend.map((s) => (
            <span key={s.label}><i style={{ background: s.color }} />{s.label}</span>
          ))}
        </div>
      )}
    </figure>
  );
}
