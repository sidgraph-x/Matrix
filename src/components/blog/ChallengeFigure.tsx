"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import type { SubPostChallenge } from "@/lib/blog";
import { plexMono } from "./plexMono";
import "@/app/challenges/atlas.css";

/* The figure code is large and only needed once a sub-post opens. */
const AtlasFigure = dynamic(() => import("@/components/challenges/AtlasFigure").then((m) => m.AtlasFigure), { ssr: false });

/* The live figure from a challenge page. It runs only while `live`; its height is kept so the
   text below does not move when the panel closes and reopens. */
export default function ChallengeFigure({ challenge, live }: { challenge: SubPostChallenge; live: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(520);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!live || !el) return;
    const ro = new ResizeObserver(() => {
      const fig = el.querySelector<HTMLElement>(".fig");
      if (fig) setHeight(fig.offsetHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [live]);
  return (
    <div className={`atlas atlas-embed ${plexMono.variable}`}>
      <p className="atlas-embed-h">
        Figure from <Link href={`/challenges/${challenge.slug}`}>open problem {challenge.id}: {challenge.title}</Link>
      </p>
      <div ref={ref} style={live ? undefined : { height }}>
        {live && <AtlasFigure id={challenge.id} slug={challenge.slug} />}
      </div>
    </div>
  );
}
