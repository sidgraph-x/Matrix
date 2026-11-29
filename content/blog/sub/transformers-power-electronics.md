---
title: "Transformers and power electronics: the third line"
description: "The open problem behind the third of the three lines in 'Energy is AI's binding constraint': the transformer shortage, and whether silicon-carbide power electronics and solid-state transformers can ease it. Checked against research as of 25 Nov 2026."
challenge: "B5"
---

## Bottom line

The third line any new power plant or data centre stands in is for a transformer. The shortage is real, and for the largest units it may be worse than the main post says. The evidence, though, rests mostly on one consultancy's survey. The technology often offered as the way out, a solid-state transformer built on silicon carbide (SiC), fits data-centre DC power well. It is not yet proven on a utility grid: the only independently witnessed megawatt test lasted three days below full power. NVIDIA's 800-volt DC racks arrive in 2027 on conventional rectifiers, not solid-state transformers.

- **Supported:** the transformer shortage. Lead times over two years, most US units imported, and one US mill for the core steel.
- **Stronger than the post:** 2026 quotes of four to five years for the largest units.
- **Contested:** one equipment broker quotes 12 to 14 months for standard substation units.
- **Promising for data centres:** solid-state transformers with DC output, with commercial units announced for 2027.
- **Not a near-term grid fix:** for AC-to-AC use, solid-state transformers cost five to six times as much as a conventional transformer.
- **Open:** predicting SiC device lifetime from short tests. No open run-to-failure data exist.

This is also where SALP's Fluidstack holding sits: a developer that builds its own power gear, compared in the letter with Vertiv.

```figure
transformer-vs-sst
```

## 1. The shortage

**What the main post says.** A large power transformer takes about 128 weeks to arrive, and about 80% of the units installed in the US are imported.

**What the evidence shows.**

- Wood Mackenzie's US survey for the second quarter of 2025 put average lead times at 128 weeks for power transformers and 143 to 144 weeks for the step-up units that connect a power plant to the grid. It found 2025 supply deficits of about 30% for power and 10% for distribution transformers, and power-transformer prices 77% above 2019.
- In 2026 a PwC partner cited waits of up to four years and a Wood Mackenzie analyst up to five, for the largest units. These are individual statements, not survey averages.
- Imports supply about 80% of US power transformers and about half of distribution units. Cleveland-Cliffs' Butler Works is the only US mill making grain-oriented electrical steel, the core material. That steel is about 20% of a transformer's cost and doubled in price between 2020 and 2024. A $200 million expansion adds up to 25% more output by 2028.
- The installed base is old: 55% of US distribution transformers in service are more than 33 years old.

**Verdict: supported, and the post's figure is conservative.** It is a mid-2025 average, and the direction since then is longer waits. Almost every number traces to one survey, so it deserves a single-source caveat.

## 2. 800 volts and the megawatt rack

**What the main post says.** Racks are heading towards a megawatt each, and facilities ease as liquid cooling and 800-volt DC power become standard.

**What the evidence shows.**

- NVIDIA's design feeds 800 V DC from 13.8 kV AC through industrial rectifiers, for 1 MW racks from 2027. The first step is a rectifier rack for existing halls in the second half of 2026, then a 2 MW-per-row busway in 2027.
- The arithmetic explains why. At 600 kW, a 54 V rack bus carries about 11,100 A, against 750 A at 800 V. A 1 MW rack at 54 V would need up to 200 kg of copper busbar.
- Rack load can move between about 30% and 100% within milliseconds, which the converters and their storage must absorb.
- An Open Compute Project specification for solid-state transformers reached version 0.3 in July 2026. One analyst house expects no large adoption before early 2029.

**Verdict: supported, with a clarification.** 800 V DC eases the facility. The 2027 path uses rectifiers, and solid-state transformers are the later step.

## 3. The solid-state transformer

A solid-state transformer replaces a 50 or 60 Hz steel-and-copper transformer with power electronics. It switches medium-voltage AC through a small high-frequency stage, and can deliver DC directly.

**What the evidence shows.**

- In June 2026, a 1 MVA unit from North Carolina State University, built on 15 kV SiC transistors, ran for three days on a live 13.2 kV feeder at EPRI's Lenox laboratory. Power was capped by the site's load, the 98% efficiency was one module's peak, and surge, short-circuit, overload and ageing tests were not done.
- Commercial units are announced for 2027. Tesla claims 98.86% peak efficiency at 9 MVA, and Heron Power more than 98.5% at 4.2 MW. Both are vendor figures for products not yet shipping.
- Cost depends on what it replaces. A 2026 CIGRE study finds AC-to-AC units cost five to six times as much as a conventional transformer, and expects solid-state transformers first in AC-to-DC uses with storage, such as data centres. One analyst estimate puts cost at about $1.0 to 1.5 million per MW, offset by about $0.55 million per MW of low-voltage equipment removed.
- No standard defines their type tests yet.

**Verdict: the right tool for data-centre DC power, not a near-term answer to the grid's transformer shortage.**

## 4. The devices underneath

**What the evidence shows.**

- **Silicon carbide** is moving from 150 mm to 200 mm wafers. Wolfspeed lists fewer than 0.01 micropipe defects per cm² on its best 200 mm grade (a vendor figure). 150 mm substrates fell below $500 in late 2024 and dropped by more than 30% again by early 2026.
- **Short-circuit survival** is a weak point. A SiC transistor survives a short circuit for 2 to 7 μs (2 to 12 μs in another review), where protection designed for silicon assumes about 10 μs.
- **Gallium nitride** stops near 650 V commercially. onsemi began sampling 700 V and 1,200 V vertical GaN in October 2025 (a vendor claim).
- **Gallium oxide and diamond** remain laboratory records. Gallium-oxide transistors have passed 10 kV, and a diamond transistor switched 200 V at 1 A in March 2026. Neither has reliability data.

**Verdict: cost is falling fast, and reliability evidence is the gap.**

## 5. Where verification breaks

A grid transformer is expected to serve for decades. The standard test for a power device returns pass or fail. A typical plan for a SiC transistor stresses three lots of 77 parts for 1,000 hours each, about six weeks, under high temperature and voltage, gate bias and humidity, and passes on zero failures. It does not predict a lifetime.

- **No open data.** No public SiC or GaN run-to-failure dataset exists. Public sets are silicon, with three to eight devices.
- **Weak prediction.** A review of lifetime-prediction methods for SiC finds mostly neural networks, rare out-of-sample validation and little treatment of uncertainty. The strongest 2026 result rests on a proprietary dataset.
- **Unclear defect reporting.** Vendors publish micropipe counts but not the dislocation densities that drive body-diode degradation, so wafer quality cannot be compared across suppliers.
- **Moving standards.** 2025 editions shift from test-to-pass towards test-to-fail.

**A first experiment.** Test whether lifetime can be predicted from the first 30% of a device's life. Use NASA's MOSFET thermal-overstress set and a public IGBT cycling set. Reproduce NASA's original baseline, then add damage features from junction-temperature swings and a constraint that degradation only gets worse. Validate on devices held out entirely, and report error and the coverage of prediction intervals at 30% and 50% of life. One laptop, two to three weeks. If held-out error at 30% of life is above about 30%, the public data cannot support the claim, and the work becomes building an open SiC power-cycling dataset. The main risk is leakage from splitting one device's cycles across training and test sets.

## What to watch

- **Lead times:** the next Wood Mackenzie survey, and whether the four-to-five-year quotes show up in survey averages.
- **Steel:** the Butler Works expansion, due by 2028.
- **Solid-state transformers:** a year-long pilot at rated power with published availability and failure logs, and the first shipped Tesla and Heron units.
- **Standards:** an agreed type-test sequence for solid-state transformers, and the OCP specification beyond version 0.3.
- **800 V DC:** rectifier-rack deployments in 2026 and the 2027 busway.

## Data notes

- Almost every lead-time and deficit figure traces to one Wood Mackenzie US survey, last reported for mid-2025.
- Solid-state transformer efficiencies are module peaks or vendor claims. Grid-to-load efficiency has not been independently measured at rated power.
- The CIGRE cost study was read from its abstract only, and the per-MW cost is an analyst estimate.
- Device records (gallium oxide, diamond) are single devices.

## Sources

- [Power Magazine: transformers in 2026](https://powermag.com/transformers-in-2026-shortage-scramble-or-self-inflicted-crisis/)
- [Wood Mackenzie: T&D supply-chain challenges](https://www.woodmac.com/news/opinion/mind-the-gap-tackling-supply-chain-challenges-in-the-electric-td-sector/)
- [Reuters via Kitco: transformer buyers scramble, May 2026](https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots)
- [EEPower: transformer supply chain](https://eepower.com/tech-insights/transformer-supply-chain-woes-persist-as-energy-demand-grows/)
- [Breakthrough Institute: US electrical steel](https://thebreakthrough.org/issues/energy/america-makes-the-wrong-steel-for-its-transformer-supply-chain)
- [GMK Center: Butler Works expansion](https://gmk.center/en/news/cleveland-cliffs-is-investing-200-million-in-the-expansion-of-the-butler-works-plant-in-the-us/)
- [NREL: distribution transformer fleet](https://www.nrel.gov/docs/fy24osti/87653.pdf)
- [NVIDIA: 800 V HVDC architecture](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-Generation-of-ai-factories) and [August 2026 update](https://blogs.nvidia.com/blog/800-vdc-power-architecture-ai-factory)
- [SemiAnalysis: Inside the 800VDC revolution](https://newsletter.semianalysis.com/p/inside-the-800vdc-revolution-part)
- [NC State: solid-state transformer on a live feeder](https://news.ncsu.edu/?p=1537210) and [mgrid.org report](https://mgrid.org/2026/09/09/nc-state-and-nypa-ran-a-1-mva-solid-state-transformer-on-a-live-13-2-kv-feeder-but-not-at-full-power/)
- [Electrek: Tesla Powercore](https://electrek.co/2026/11/17/tesla-powercore-solid-state-transformer-heron-link/)
- [Canary Media: Heron Power](https://www.canarymedia.com/articles/climatetech-finance/heron-power-raises-140m-electrical-transformers)
- [CIGRE B4-12297: economics of solid-state transformers](https://www.e-cigre.org/publications/detail/b4-12297-2026-economic-analysis-of-solid-state-transformers-for-modern-power-systems.html)
- [Semiconductor Today: Wolfspeed 200 mm substrate](https://semiconductor-today.com/news_items/2026/sep/wolfspeed-280926.shtml)
- [TrendForce: SiC substrate prices](https://www.trendforce.com/news/2026/05/14/news-chinas-wide-bandgap-chip-players-diverge-as-gan-rf-surges-sic-profitability-under-pressure/)
- [Review of SiC MOSFET failure mechanisms (Swansea)](https://cronfa.swansea.ac.uk/Record/cronfa71804/Download/71804__36719__c756984bbc394791824c42f5b9e3cb0a.pdf)
- [onsemi: vertical GaN](https://www.onsemi.com/company/news-media/press-announcements/en/onsemi-unveils-vertical-gan-semiconductors-a-breakthrough-for-ai-and-electrification)
- [Review of β-Ga₂O₃ devices (MDPI)](https://www.mdpi.com/2304-6740/13/11/364)
- [Wolfspeed: SiC qualification and reliability](https://wolfspeed.com/knowledge-center/article/a-designers-guide-to-silicon-carbide-quality-qualification-and-long-term-reliability)
- [Wolfspeed: power cycling and lifetime modelling](https://assets.wolfspeed.com/uploads/2025/11/Wolfspeed_Power_Cycling_and_Lifetime_Modeling_Approach.pdf)
- [Review of SiC MOSFET prognosis methods](https://www.preprints.org/manuscript/202512.1810)
- [NASA Prognostics data repository](https://www.nasa.gov/intelligent-systems-division/discovery-and-systems-health/pcoe/pcoe-data-set-repository/)
