# Embeds for "Energy is AI's binding constraint"

Drop each block into the main post at the position given. The format matches the existing `salp-letter-5-energy` embed.

## 1. After the paragraph ending "…new large loads must accept mandatory curtailment in grid emergencies." (section "Supply cannot keep pace")

```sub
grid-interconnection-ai-loads

The first line is for permission, and in 2026 its rules changed faster than its engineering. A connecting data centre now has to do three things: stay online through a normal fault, never drop more load at once than the grid can absorb, and keep its power swings out of the grid's resonant frequencies. In July about 3,800 MW of data-centre load left Northern Virginia's grid after a fault that cleared normally, the largest such loss in PJM's history. ERCOT now caps how much load a cluster can lose at once at 2,720 MW. Texas studies loads in batches, and PJM has proposed a one-year process. What is still missing is a validated model of how this load behaves, and studies that can be run automatically.
```

## 2. After the paragraph that starts "The third is for a transformer…" and ends "…dominated by China." (section "Supply cannot keep pace")

```sub
transformers-power-electronics

The third line is for a transformer, and for the largest units it is getting longer. The last survey average was 128 weeks in mid-2025, and in 2026 analysts quoted four to five years. The US imports about 80% of its power transformers and has one mill for the core steel. Solid-state transformers built on silicon carbide fit data-centre DC power well, but the only independently witnessed megawatt test ran for three days below full power. NVIDIA's 800-volt racks arrive in 2027 on conventional rectifiers.
```

## 3. After the paragraph ending "…How a model is trained has become a question for grid engineers." (section "From joule to token")

```sub
stability-certificates-ai-loads

Training makes a data centre's power rise and fall several times a second, by tens of megawatts. In one US planning case, a 50 MW oscillation swung a transmission line by 185 MW and, after one more outage, tripped a generator. Today the only check is case-by-case simulation, which can miss the worst case. A stability certificate would prove the grid holds across a whole range of disturbances, but the largest formally verified power-system certificate covers 15 buses, and none yet includes a data-centre load.
```

## 4. After the paragraph ending "…can connect years sooner." (section "What the crunch looks like")

```sub
flexible-ai-loads

Flexibility is the shortcut through the queue, and the grid rules now reward it: PJM and ERCOT both attach curtailment to connection. A London trial met every power target on a 96-GPU cluster, cutting up to 40% and holding it for hours. But every measured trial has run at 60 to 130 kW, about a thousandth of a campus. No one has proved a scheduler that keeps both promises at once: never exceed the grid's cap, and still finish the important work. Curtailment payments are also far below what training hours are worth, so the cheapest way to flex may be to bring your own storage and flex the energy, not the work.
```

---

# Figures to build

Each sub-post references one `figure` slug, like `salp-stance` in the SALP sub-post. Data is from the dossiers.

## `interconnection-scorecard` (grid-interconnection-ai-loads)

A four-row status grid, one row per behaviour, with columns Rule, Model, Verifier, Status.

| Behaviour | Rule in force | Validated model | Status |
|---|---|---|---|
| Queue and studies | ERCOT batch (Jun 2026); PJM one-year (proposed) | No automated study with published validation | Moving |
| Ride-through | ERCOT (1 Aug 2026); PJM (16 Jan 2027); NERC 2027 | PERC1 baseline, none validated against an event | Partly solved |
| Loss limit | ERCOT 2,720 MW operating limit | ERCOT planning case only | New constraint |
| Load swing | None by frequency | One production source | Open |

Optional inset: the Dominion-zone event series, about 1,500 MW (Jul 2024), about 1,500 MW (Feb 2025) and about 3,800 MW (Jul 2026), against the ERCOT 3,200 MW / 2,720 MW lines.

## `flexibility-scale-gap` (flexible-ai-loads)

Horizontal bars on a log scale (MW):

- London trial: 0.13
- Virginia/Illinois inference clusters: 0.06 each
- Planned DCFlex demonstration: about 100
- Typical gigawatt campus: 1,000
- Duke headroom at 0.25% / 1% curtailment: 76,000 / 126,000

Annotate the gap between the trial and the campus as "about 1,000×".

## `certificate-scale-gap` (stability-certificates-ai-loads)

A log-scale ladder of formally verified system size against what is needed:

- LyZNet power example: 2 states
- Bound-propagation verification: 8 dimensions
- Neural energy function: 15 buses
- Working target in the dossier: 2,000-bus case
- Real interconnection: tens of thousands of buses (TAMU cases run to 82,000)

Mark "includes a data-centre load model: none".

## `transformer-vs-sst` (transformers-power-electronics)

Two columns:

- **Conventional transformer:** lead time 128 weeks (Q2 2025 average), up to 4–5 years quoted in 2026 for the largest units; 80% imported; prices +77% vs 2019; service life of decades.
- **Solid-state transformer:** one witnessed test (1 MVA, 3 days, below full power, about 98% module peak); vendor claims 98.5–98.86%; cost 5–6× for AC output; about $1.0–1.5M/MW, offset by about $0.55M/MW for DC; at scale no earlier than 2029.
