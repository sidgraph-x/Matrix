---
title: "Connecting AI loads to the grid: what is solved and what is not"
description: "The open problem behind the first of the three lines in 'Energy is AI's binding constraint': connecting gigawatt-scale AI loads quickly without destabilising the grid. Checked against research as of 25 Nov 2026."
challenge: "C4"
---

## Bottom line

The rules for connecting large AI loads changed more in 2026 than in the decade before it. The engineering underneath has not caught up. The problem used to be described as "the queue". It is now three specific behaviours a data centre has to get right: stay connected through a normal fault, never drop more load at once than the grid can absorb, and keep its power swings out of the grid's resonant frequencies. Process reform is shortening the wait. Validated load models and automated studies, the things that would make connection both fast and safe, do not exist yet.

- **Moving fast:** process reform. Texas now studies large loads in batches, PJM has proposed studying load and generation together in one year, and several operators are adding non-firm connection services.
- **Partly solved:** ride-through. Texas rules took effect on 1 August 2026, PJM's take effect on 16 January 2027, and the continental standard is not expected before 2027.
- **Open:** validated models of data-centre load, automated interconnection studies, a standard form for load-swing limits, and secure ways to share site models.
- **Near-term risk:** the existing fleet. New rules bind new connections first.
- **Corrected in the main post:** the Texas queue figure, the size of load losses and the size of AI load swings (sections 1, 2 and 4).

```figure
interconnection-scorecard
```

## 1. The queue is a study problem as much as a megawatt problem

**What the main post says.** Texas has far more large load asking to connect than it has ever served, and in the US only 13% of generation projects that applied between 2000 and 2020 were built, after a median wait of over five years.

**What the evidence shows.**

- ERCOT reported more than 438 GW of large-load requests on 18 June 2026, nearly 89% from data centres. An earlier version of the main post gave ~474 GW, which could not be traced to a primary source.
- Most of that is speculative. ERCOT's own study shows three clusters with 5,465, 5,240 and 4,198 MW of approved load drawing only 1,615, 1,560 and 1,035 MW at their simultaneous peaks. Vistra's chief executive called load queues overstated in November.
- The five-year median describes generation queues, not load queues.
- Studies ran one project at a time. That is what changed in 2026. Texas approved a batch study for loads of 75 MW and above on 18 June, with a path to connect for loads that accept curtailment. FERC ordered all six regional operators under its jurisdiction to speed up large-load connection the same day. In November PJM proposed a single one-year study of load and generation together, about twice as fast as today. MISO, NYISO and CAISO proposed non-firm or flexible services, and ISO-NE would require large loads to bring capacity. FERC has not yet ruled.

**Verdict: supported, with a correction.** The queue is real but mostly speculative. What limits approvals is study throughput, and the 2026 reforms change the process around the studies, not the studies themselves.

## 2. Load that leaves when it should stay

**What the main post first said.** A single fault dropped about 1,500 MW of data-centre load at once, and NERC issued a Level 3 alert.

**What the evidence shows.**

- Dominion's zone in Northern Virginia lost about 1,500 MW of data-centre load twice, on 10 July 2024 and 17 February 2025. On 22 July 2026 it lost about 3,800 MW, the largest such event in PJM's history.
- The July 2026 fault cleared normally, in 2 to 3 cycles. The load left anyway: 2,970 MW in the first wave. The loss raised voltage, and the overvoltage pushed a second 1,099 MW off about a minute later. PJM's load fell from 99,984 to 96,205 MW and frequency peaked at 60.092 Hz.
- ERCOT counts 28 trips of at least 100 MW since the start of 2023.
- The cause is that data-centre protection is set to protect IT equipment, not the grid, so a voltage dip sends the site to its backup power.
- NERC issued its Level 3 alert, its highest category, on 4 May 2026, with seven essential actions. FERC ordered NERC on 16 July to file first-phase standards by 31 December 2026, with ride-through expected in 2027. ERCOT's ride-through rule took effect on 1 August 2026. PJM filed rules on 16 November for loads of 50 MW and above, with duties from 16 January 2027 and a year for existing sites to comply.

**Verdict: the first version understated it.** The largest event came after the alert, was more than twice the size it cited, and showed load loss triggering further load loss.

## 3. How much load a grid can lose at once

**What the main post says.** Nothing directly. This is a constraint the post does not yet name.

**What the evidence shows.** ERCOT's September 2026 assessment finds that losing 3,200 MW of load at once drives frequency to 60.4 Hz. It operates to a discounted limit of 2,720 MW, starts a mitigation plan when a cluster's consumption reaches about 2,500 MW, and gives each owner a not-to-exceed share as the cluster nears its limit. The July PJM loss was larger than ERCOT's limit but moved Eastern Interconnection frequency by under 0.1 Hz. The limit is a property of the size and inertia of each grid, so it does not transfer between them.

**Verdict: a new, hard constraint.** In Texas, how much AI load can sit in one place is now capped by cluster, not only by megawatts available.

## 4. Load that swings

**What the main post first said.** A site's load can swing by more than half its rating within a second.

**What the evidence shows.**

- The one production source, a 2025 paper from Microsoft, OpenAI, NVIDIA and others, shows training power alternating between compute and communication phases, with energy concentrated at 0.2 to 3 Hz and swings of tens of megawatts per site. It gives no swing as a share of site rating. Its 0.1 to 20 Hz band with a 20% energy cap is an example specification, not a utility limit.
- Smoothing at the GPU works but costs energy: a 90% power floor on GB200 adds 10.5% to consumption, and the authors say GPU smoothing alone cannot meet a 10% dynamic-range limit.
- Field oscillations reach higher frequencies. ERCOT recorded about 50 MW peak to peak at about 23 Hz near a large electronic load in October 2024, which phasor tools cannot capture.

**Verdict: real, but the first wording was stronger than the evidence.** "Swings of tens of megawatts, several times a second" is what the source supports.

## 5. What would compress it

Each of the four behaviours has a verifier: fault recorders, commissioning tests and system studies. What is missing is the layer between simulation and the field.

- **Automated, validated studies.** No study automation with published validation was found. An open benchmark on synthetic grids, with reference answers, would let tools be compared.
- **A validated load model.** NERC names PERC1 as the baseline model, but no public electromagnetic-transient model or parameter set has been validated against a recorded event. Releasing fault-recorder data from the July 2026 event would close much of this.
- **A standard form for swing limits.** Utility specifications vary and no telemetry or signalling interface is agreed.
- **Certified flexibility.** Still at pilot stage. A 96 MW facility in Virginia is meant to test it at scale, and no scheme certifies sub-second response.

**A first experiment.** Reproduce ERCOT's load-loss limit on an open grid. Use Texas A&M's synthetic 2,000-bus Texas dynamics cases, add blocks of load that trip below about 0.7 per unit voltage, and apply ERCOT's fault set. The test is whether the model reproduces "3,200 MW gives 60.4 Hz" within 30%. A second run modulates 100 MW as a square wave between 0.2 and 3 Hz. One workstation, three to four weeks, two simulators on the same case as the check. If it agrees, it becomes a test bench for ride-through settings and smoothing floors. The main risk is that real PERC1 parameters are not public.

## What to watch

- **NERC:** the first-phase standards for computational loads, due 31 December 2026, and whether ride-through follows in 2027.
- **FERC:** rulings on the November filings, especially PJM's one-year process and the non-firm services.
- **PJM:** ride-through duties from 16 January 2027, and the joint review of the July event.
- **ERCOT:** the Batch Zero transmission plan, expected autumn 2027, and how cluster limits move.
- **Data:** whether any operator releases fault-recorder data or fitted load-model parameters.

## Data notes

- The research behind this post was written from the register's own links without a fresh literature search, so 2025–26 work it did not point to may be missing.
- Totals for the July 2026 event differ: 3,800 MW (PJM), 3,869 MW (Dominion), and 4,069 MW if the two reported waves are summed.
- Size thresholds differ by body: 20 MW in NERC's draft registry criteria, 50 MW at PJM, 75 MW in ERCOT's batch process.
- Requested, approved and consumed megawatts differ by large factors, as do simultaneous and non-simultaneous peaks.
- The training-swing evidence comes from one paper whose authors also sell mitigations.

## Sources

- [ERCOT: PUCT approves Batch Zero, 18 June 2026](https://www.ercot.com/news/release/06182026-puct-approves-ercots)
- [Utility Dive: Texas faces 438 GW queue](https://www.utilitydive.com/news/texas-facing-438-gw-queue-approves-initial-large-load-interconnection-pro/823367/)
- [ERCOT stability assessment and large-load mitigation plans, Sept 2026](https://www.ercot.com/files/docs/2026/09/16/QSA-Results-and-Large-Load-IROL-Mitigation-Plans_final.pdf)
- [Utility Dive: Vistra on overstated queues](https://www.utilitydive.com/news/vistra-midterms-data-center-ercot-pjm/875626/)
- [FERC: action to speed large-load integration, June 2026](https://www.ferc.gov/news-events/news/ferc-launches-aggressive-targeted-action-speed-large-load-integration)
- [Utility Dive: RTO responses to FERC show-cause orders](https://www.utilitydive.com/news/pjm-rto-large-load-interconnection-ferc-show-cause/874872/)
- [PJM Inside Lines: review of the July 2026 large-load transfer](https://insidelines.pjm.com/pjm-dominion-review-large-load-transfer-event/)
- [Dominion presentation to PJM Operating Committee, 6 Aug 2026](https://www.pjm.com/-/media/DotCom/committees-groups/committees/oc/2026/20260806/20260806-item-05---dominion-july-loss-of-load-event---presentation.pdf)
- [PJM Inside Lines: proposed large-load reliability rules](https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/)
- [NERC Level 3 alert on computational loads](https://www.nerc.com/globalassets/programs/bpsa/alerts/level-3-computational-load-alert.pdf)
- [NERC reliability guideline: emerging large loads](https://www.nerc.com/globalassets/our-work/guidelines/reliability/RG_Risk-Mitigation-For-Emerging-Large-Loads.pdf)
- [ERCOT NOGRR282 (ride-through)](https://www.ercot.com/mktrules/issues/NOGRR282)
- [Choukse et al., power stabilisation for AI training (arXiv 2508.14318)](https://arxiv.org/abs/2508.14318)
- [Fan et al., 23 Hz oscillation near a large load (arXiv 2605.17190)](https://arxiv.org/abs/2605.17190)
- [Utility Dive: data-centre flexibility pilots](https://www.utilitydive.com/news/data-centers-flexibility-utilities-speed-to-power/822588/)
- [Texas A&M synthetic grids](https://electricgrids.engr.tamu.edu)
- [ERCOT large-load integration](https://www.ercot.com/services/rq/large-load-integration)
