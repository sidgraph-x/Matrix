"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [{ label: "Manifesto", href: "/manifesto" }];

/*
 * The Matrix Intelligence PBC mark: the hyperbolic plane in the Poincaré disk, tiled by regular pentagons with
 * four at every corner (the {5,4} tiling). Every edge is a geodesic, an arc that meets the
 * boundary circle at right angles. The ember tile is the centre; two rings of tiles shrink
 * towards the boundary, which is infinitely far away. Generated, not drawn by hand.
 */
const TILE = "M13.00 8.22A17.94 17.94 0 0 1 8.45 11.52A17.94 17.94 0 0 1 10.19 16.86A17.94 17.94 0 0 1 15.80 16.86A17.94 17.94 0 0 1 17.54 11.52A17.94 17.94 0 0 1 13.00 8.22Z";
const RING1 = "M13.00 8.22A17.94 17.94 0 0 1 8.45 11.52A17.94 17.94 0 0 0 6.07 7.96A4.23 4.23 0 0 0 7.49 5.41A4.23 4.23 0 0 0 10.35 4.85A17.94 17.94 0 0 0 13.00 8.22Z M4.43 13.00A17.94 17.94 0 0 0 8.45 11.52A17.94 17.94 0 0 1 10.19 16.86A17.94 17.94 0 0 0 6.07 18.03A4.23 4.23 0 0 0 4.08 15.89A4.23 4.23 0 0 0 4.43 13.00Z M13.00 22.37A4.23 4.23 0 0 0 10.35 21.14A17.94 17.94 0 0 0 10.19 16.86A17.94 17.94 0 0 1 15.80 16.86A17.94 17.94 0 0 0 15.64 21.14A4.23 4.23 0 0 0 13.00 22.37Z M21.56 13.00A4.23 4.23 0 0 0 21.91 15.89A4.23 4.23 0 0 0 19.93 18.03A17.94 17.94 0 0 0 15.80 16.86A17.94 17.94 0 0 1 17.54 11.52A17.94 17.94 0 0 0 21.56 13.00Z M13.00 8.22A17.94 17.94 0 0 0 15.64 4.85A4.23 4.23 0 0 0 18.50 5.41A4.23 4.23 0 0 0 19.93 7.96A17.94 17.94 0 0 0 17.54 11.52A17.94 17.94 0 0 1 13.00 8.22Z";
const RING2 = "M4.43 13.00A17.94 17.94 0 0 0 8.45 11.52A17.94 17.94 0 0 0 6.07 7.96A4.23 4.23 0 0 1 3.74 8.96A2.40 2.40 0 0 1 3.14 10.82A4.23 4.23 0 0 1 4.43 13.00Z M4.94 5.34A1.41 1.41 0 0 1 4.58 6.43A17.94 17.94 0 0 1 6.07 7.96A4.23 4.23 0 0 0 7.49 5.41A4.23 4.23 0 0 1 5.85 4.79A1.22 1.22 0 0 1 4.94 5.34Z M9.35 2.96A1.41 1.41 0 0 1 8.20 2.97A1.22 1.22 0 0 1 7.40 3.66A4.23 4.23 0 0 1 7.49 5.41A4.23 4.23 0 0 0 10.35 4.85A17.94 17.94 0 0 1 9.35 2.96Z M13.00 8.22A17.94 17.94 0 0 0 15.64 4.85A4.23 4.23 0 0 1 13.97 2.95A2.40 2.40 0 0 1 12.02 2.95A4.23 4.23 0 0 1 10.35 4.85A17.94 17.94 0 0 0 13.00 8.22Z M7.88 21.70A4.23 4.23 0 0 1 10.35 21.14A17.94 17.94 0 0 0 10.19 16.86A17.94 17.94 0 0 0 6.07 18.03A4.23 4.23 0 0 1 6.30 20.55A2.40 2.40 0 0 1 7.88 21.70Z M2.98 17.26A1.22 1.22 0 0 1 3.22 18.29A1.41 1.41 0 0 1 4.15 18.97A17.94 17.94 0 0 1 6.07 18.03A4.23 4.23 0 0 0 4.08 15.89A4.23 4.23 0 0 1 2.98 17.26Z M4.43 13.00A17.94 17.94 0 0 1 2.33 13.36A1.41 1.41 0 0 1 1.98 14.46A1.22 1.22 0 0 1 2.39 15.44A4.23 4.23 0 0 1 4.08 15.89A4.23 4.23 0 0 0 4.43 13.00Z M13.00 22.37A4.23 4.23 0 0 0 10.35 21.14A17.94 17.94 0 0 1 10.05 23.25A1.41 1.41 0 0 1 10.98 23.92A1.22 1.22 0 0 1 12.04 23.84A4.23 4.23 0 0 1 13.00 22.37Z M18.11 21.70A2.40 2.40 0 0 1 19.69 20.55A4.23 4.23 0 0 1 19.93 18.03A17.94 17.94 0 0 0 15.80 16.86A17.94 17.94 0 0 0 15.64 21.14A4.23 4.23 0 0 1 18.11 21.70Z M13.00 22.37A4.23 4.23 0 0 1 13.95 23.84A1.22 1.22 0 0 1 15.01 23.92A1.41 1.41 0 0 1 15.94 23.25A17.94 17.94 0 0 1 15.64 21.14A4.23 4.23 0 0 0 13.00 22.37Z M21.56 13.00A4.23 4.23 0 0 0 21.91 15.89A4.23 4.23 0 0 1 23.60 15.44A1.22 1.22 0 0 1 24.01 14.46A1.41 1.41 0 0 1 23.66 13.36A17.94 17.94 0 0 1 21.56 13.00Z M23.01 17.26A4.23 4.23 0 0 1 21.91 15.89A4.23 4.23 0 0 0 19.93 18.03A17.94 17.94 0 0 1 21.84 18.97A1.41 1.41 0 0 1 22.77 18.29A1.22 1.22 0 0 1 23.01 17.26Z M21.56 13.00A4.23 4.23 0 0 1 22.85 10.82A2.40 2.40 0 0 1 22.25 8.96A4.23 4.23 0 0 1 19.93 7.96A17.94 17.94 0 0 0 17.54 11.52A17.94 17.94 0 0 0 21.56 13.00Z M16.64 2.96A17.94 17.94 0 0 1 15.64 4.85A4.23 4.23 0 0 0 18.50 5.41A4.23 4.23 0 0 1 18.59 3.66A1.22 1.22 0 0 1 17.79 2.97A1.41 1.41 0 0 1 16.64 2.96Z M21.05 5.34A1.22 1.22 0 0 1 20.14 4.79A4.23 4.23 0 0 1 18.50 5.41A4.23 4.23 0 0 0 19.93 7.96A17.94 17.94 0 0 1 21.41 6.43A1.41 1.41 0 0 1 21.05 5.34Z";

export function Mark({ size = 22 }: { size?: number | string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <path d={TILE} fill="#FF6B2C" />
      <path d={RING2} fill="none" stroke="currentColor" strokeWidth=".55" strokeOpacity=".38" strokeLinejoin="round" />
      <path d={RING1} fill="none" stroke="currentColor" strokeWidth=".8" strokeOpacity=".7" strokeLinejoin="round" />
      <path d={TILE} fill="none" stroke="currentColor" strokeWidth=".9" strokeLinejoin="round" />
      <circle cx="13" cy="13" r="12.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export default function Navbar() {
  const path = usePathname();
  // the landing page draws its own header over the artwork
  if (path === "/") return null;

  return (
    <header className="sticky top-0 z-50 border-b border-rule-soft bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-10">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline" aria-label="Matrix Intelligence PBC home">
          <Mark />
          <span className="font-serif text-[24px] tracking-[-0.01em]">Matrix Intelligence PBC</span>
        </Link>
        <nav aria-label="Main" className="flex gap-8 text-[15px]">
          {LINKS.map((l) => {
            const active = path.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`no-underline transition-colors hover:text-ember-deep ${active ? "text-ink underline decoration-ember underline-offset-[6px]" : "text-ink-2"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
