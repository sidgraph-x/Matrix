"use client";

import { C } from "./kit";
import { LogLadder, type Rung } from "./LogLadder";

const RUNGS: Rung[] = [
  { k: "inf", name: "Virginia and Illinois inference clusters", v: 0.06, label: "0.06 MW each", color: C.blue, text: "Companion test, 0.06 MW each: 10% of live inference traffic moved from Virginia to Illinois, adding about 30 ms to time-to-first-token." },
  { k: "lon", name: "London trial", v: 0.13, label: "0.13 MW", color: C.blue, text: "London, December 2025: a 130 kW, 96-GPU cluster met more than 200 power targets over five days, with cuts of 10 to 40% held for 2 to 10 hours." },
  { k: "dcf", name: "DCFlex demonstration", v: 100, label: "~100 MW", color: C.soft, text: "A demonstration near 100 MW is planned under EPRI's DCFlex programme: about 770 times the London trial." },
  { k: "gw", name: "A gigawatt campus", v: 1000, label: "1,000 MW", color: C.warm, text: "A gigawatt campus is about 7,700 times the London trial. No measured trial has run at this scale." },
  { k: "duke", name: "US headroom at 0.25–1% curtailment", v: 76000, v2: 126000, label: "76–126 GW", color: C.teal, text: "Duke University: the 22 largest US balancing authorities could absorb 76 GW of new load at 0.25% curtailment and 126 GW at 1%." },
];

export default function FlexGap() {
  return (
    <LogLadder
      title="What has been tested, and what it has to hold for"
      tag="Reported"
      rungs={RUNGS}
      decades={[-2, 5]}
      fmt={(v) => (v >= 1000 ? `${v / 1000} GW` : `${v} MW`)}
      legend={[
        { label: "Measured trial", color: C.blue, kind: "dot" },
        { label: "Planned", color: C.soft, kind: "dot" },
        { label: "Campus", color: C.warm, kind: "dot" },
        { label: "Headroom estimate", color: C.teal, kind: "dot" },
      ]}
      gap={{ from: "lon", to: "gw", label: "about 7,700×" }}
      idle="Every measured trial ran at 60 to 130 kW. A gigawatt campus is thousands of times larger. Hover or focus a row for its source."
      caption="Power on a log scale: each gridline is ten times the last."
      source="Williams et al. (London trial); EPRI DCFlex; Norris et al., Duke University, via trade press."
      table={{ head: ["System", "Power"], rows: RUNGS.map((r) => [r.name, r.label]) }}
    />
  );
}
