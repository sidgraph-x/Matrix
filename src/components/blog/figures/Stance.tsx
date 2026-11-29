/* The stance table of the SALP sub-post: each call in the letter, its page, and where the market is now. */
type Stance = "Bullish" | "Neutral" | "Risk" | "Bearish" | "Silent";

const ROWS: { stance: Stance; call: string; pages: string; says: string; now: string }[] = [
  { stance: "Bullish", call: "Power is a price, not a wall", pages: "pp.61, 154", says: "Scarce power was never going to cap GW: prices rise until new supply shows up. Bearish on the “not enough power” view.", now: "PJM capacity at the cap 3× running; GE Vernova turbine pricing +50%" },
  { stance: "Bullish", call: "Fast, scalable on-site power (Bloom Energy)", pages: "pp.155–156", says: "Bought ~$65 (Sep ’25); expected sold-out output and >5 GW/yr shipments. Trimmed from May ’26.", now: "Revenue guide $4.5B (+122%); stock $346 → $142" },
  { stance: "Bullish", call: "Datacentre developers that lock up land, power, turbines (Fluidstack)", pages: "pp.150–151", says: "Private position; owns turbines and switchgear, builds own power gear “comparable with Vertiv”.", now: "Private; no market price" },
  { stance: "Bullish", call: "Revenue per kWh rising (spot compute)", pages: "pp.98–101", says: "Labs earn $2.70–$11/kWh on compute that rents for $1–$4; electricity is a rounding error.", now: "Electricity ~5¢/kWh wholesale (EIA, ERCOT 2026)" },
  { stance: "Neutral", call: "Gas turbines (Siemens Energy)", pages: "p.154", says: "Thesis won (€50 → €120). Fully exited early 2026: capacity sold out, little room left for upward revisions.", now: "Record €164B backlog; stock ~€192 peak then ~€131" },
  { stance: "Risk", call: "Datacentre moratoria (Texas)", pages: "pp.60–61", says: "“Real sand in the gears” but navigable: datacentres can pay for their own power; Coasean side payments.", now: "Governor-elect pledges moratorium; 13.3 GW at risk (Jefferies)" },
  { stance: "Bearish", call: "Long-run hard assets, incl. physical capital", pages: "pp.115–119", says: "Robotic construction collapses replacement costs; real rates rise. Gold and real estate named; energy not named.", now: "Untestable on a 1-year horizon" },
  { stance: "Silent", call: "Oil, utilities, nuclear, solar, storage", pages: "p.77 only", says: "Crude (~$85) appears only as an Aramco profit benchmark. No call on utilities, nuclear or renewables.", now: "No view to test" },
];

export default function Stance() {
  return (
    <section className="stance" aria-label="Where SALP Letter 5 stands on energy, by page">
      <h4>Where SALP Letter 5 stands on energy, by page</h4>
      <p className="stance-d">The energy calls sit in three places: the power-bottleneck argument (pp.60–61), the $/kWh section (pp.98–101) and the case studies (pp.150–156).</p>
      <ul>
        {ROWS.map((r) => (
          <li key={r.call}>
            <span className={`stance-k is-${r.stance.toLowerCase()}`}>{r.stance}</span>
            <div>
              <p className="stance-c">{r.call} <span>{r.pages}</span></p>
              <p>{r.says}</p>
              <p><b>Market now:</b> {r.now}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="stance-s">Sources: SALP Letter 5 (page numbers shown); PJM; GE Vernova and Siemens Energy FY/Q3 2026 releases; Bloom Energy 8-K Q3 2026; EIA STEO; Fast Company (Jefferies).</p>
    </section>
  );
}
