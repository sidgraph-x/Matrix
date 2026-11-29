"use client";

import type { ComponentType } from "react";
import Scales from "./Scales";
import Stack from "./Stack";
import Binds from "./Binds";
import Pipeline from "./Pipeline";
import Speed from "./Speed";
import GpuHour from "./GpuHour";
import Scenarios from "./Scenarios";
import Stance from "./Stance";
import Interconnection from "./Interconnection";
import FlexGap from "./FlexGap";
import CertGap from "./CertGap";
import TransformerVsSst from "./TransformerVsSst";

/* Ids used in posts as ```figure <id>```. */
const FIGURES: Record<string, ComponentType> = {
  scales: Scales,
  stack: Stack,
  binds: Binds,
  pipeline: Pipeline,
  speed: Speed,
  gpuhour: GpuHour,
  scenarios: Scenarios,
  "salp-stance": Stance,
  "interconnection-scorecard": Interconnection,
  "flexibility-scale-gap": FlexGap,
  "certificate-scale-gap": CertGap,
  "transformer-vs-sst": TransformerVsSst,
};

export function Figure({ id }: { id: string }) {
  const F = FIGURES[id];
  if (!F) {
    if (process.env.NODE_ENV !== "production") console.warn(`[blog] unknown figure "${id}"`);
    return null;
  }
  return <F />;
}

export { MiniFigure } from "./minis";
