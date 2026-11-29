import { Frame } from "./kit";

const ROWS: [string, string, string][] = [
  ["Availability", "128 weeks on average (Q2 2025). Up to 4–5 years quoted in 2026 for the largest units.", "Commercial units announced for 2027. At scale no earlier than 2029."],
  ["Supply", "80% of US power transformers imported; one US mill for the core steel.", "No type-test standard yet. OCP specification at version 0.3."],
  ["Cost", "Prices 77% above 2019.", "AC output: 5–6× a conventional transformer. DC output: about $1.0–1.5M per MW, offset by about $0.55M per MW of equipment removed."],
  ["Proof", "Service life of decades.", "One witnessed test: 1 MVA, 3 days, below full power, about 98% module peak."],
  ["Efficiency claims", "—", "98.5–98.86% (vendor figures, not yet shipping)."],
];

export default function TransformerVsSst() {
  return (
    <Frame title="A conventional transformer against a solid-state one" tag="Reported" source="Wood Mackenzie; Reuters; NC State; CIGRE B4-12297; Tesla; Heron Power; analyst estimates.">
      {() => (
        <div className="cmp" role="table" aria-label="Conventional against solid-state transformers">
          <div className="cmp-r cmp-h" role="row">
            <span role="columnheader">Measure</span>
            <span role="columnheader">Conventional</span>
            <span role="columnheader">Solid-state</span>
          </div>
          {ROWS.map(([k, a, b]) => (
            <div className="cmp-r" role="row" key={k}>
              <span role="rowheader">{k}</span>
              <span role="cell" data-l="Conventional">{a}</span>
              <span role="cell" data-l="Solid-state">{b}</span>
            </div>
          ))}
        </div>
      )}
    </Frame>
  );
}
