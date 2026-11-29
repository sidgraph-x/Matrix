"use client";

import { C } from "./kit";
import { LogLadder, type Rung } from "./LogLadder";

const RUNGS: Rung[] = [
  { k: "lyz", name: "LyZNet, two-machine model", v: 2, label: "2 states", color: C.blue, text: "LyZNet (2024) certified 82.34% of the true stable region on a two-machine model with two states, against 18.53% for a polynomial certificate." },
  { k: "bp", name: "Bound-propagation verification", v: 8, label: "8 dimensions", color: C.blue, text: "Bound-propagation tools reached 8 dimensions in 8.9 hours in 2024. A 2025 method reports verification 40 to 10,000 times faster." },
  { k: "nef", name: "Neural energy function", v: 15, label: "15 buses", color: C.blue, text: "An October 2025 neural energy function is formally verified at 6 to 15 buses, and checked only by sampling above that." },
  { k: "tx", name: "Working target: reduced Texas case", v: 2000, label: "2,000 buses", color: C.soft, text: "A 2,000-bus synthetic Texas case is the natural target. Current tools cannot reach it in one move." },
  { k: "real", name: "A real interconnection", v: 10000, v2: 82000, label: "tens of thousands of buses", color: C.warm, text: "Real interconnections have tens of thousands of buses. Texas A&M's synthetic cases run to 82,000." },
];

export default function CertGap() {
  return (
    <LogLadder
      title="Formally verified system size, against what a grid needs"
      tag="Reported"
      rungs={RUNGS}
      decades={[0, 5]}
      fmt={(v) => v.toLocaleString("en-GB")}
      legend={[
        { label: "Formally verified", color: C.blue, kind: "dot" },
        { label: "Target", color: C.soft, kind: "dot" },
        { label: "Needed", color: C.warm, kind: "dot" },
      ]}
      idle="The largest formally verified power-system certificate covers 15 buses. Certificates that include a data-centre load model: none. Hover or focus a row for its source."
      caption="Log scale. The rows count different things (states, dimensions, buses), so read the gap by order of magnitude."
      source="LyZNet; Yang et al.; Li et al.; Han, Xu and Zhang; Texas A&M dynamics cases."
      table={{ head: ["System", "Size", "Data-centre load model"], rows: RUNGS.map((r) => [r.name, r.label, r.color === C.blue ? "None" : "—"]) }}
    />
  );
}
