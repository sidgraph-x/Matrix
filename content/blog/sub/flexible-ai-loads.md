---
title: "Flexible AI loads: the shortcut through the queue, and what it still lacks"
description: "The open problem behind the main post's answer to the crunch: scheduling AI workloads to follow grid limits with guarantees a utility will accept. Checked against research as of 25 Nov 2026."
challenge: "4.6"
---

## Bottom line

Flexibility is the release valve that 'Energy is AI's binding constraint' leans on. A data centre that agrees to step back during the grid's tightest hours can connect years sooner. Grid rules now reward that, and field trials show it works on a rack of GPUs. Two things are missing. The first is a guarantee that covers both sides at once: the grid's cap is never exceeded, and the important work still meets its service targets. The second is evidence at the scale that matters. Every measured trial so far ran at 60 to 130 kW, against campuses of hundreds of megawatts.

- **Supported:** the headroom exists. The largest US grids could take 76 to 126 GW of new load if it can be curtailed now and then.
- **Supported at rack scale:** a 130 kW, 96-GPU trial in London hit every power target it was set.
- **Rules are moving:** PJM and ERCOT now attach curtailment to connection, and other operators have proposed non-firm services.
- **Open:** a joint guarantee on service level and power cap, measured data on how elastic training jobs are, and a pass-or-fail test a utility will accept.
- **Unresolved objection:** curtailment payments are far below what frontier training hours are worth (section 5).
- **Corrected in the main post:** curtailment covers more hours a year than first stated (section 1).

```figure
flexibility-scale-gap
```

## 1. The headroom

**What the main post first said.** Duke University estimates the largest US grids could absorb 76 to 126 GW of new load if it can be curtailed 0.25 to 1% of the time, roughly 20 to 90 hours a year.

**What the evidence shows.**

- The 0.25 to 1% is a share of the new load's maximum annual uptime, not of clock time. Because most curtailment is partial, it is spread over about 85 to 366 hours a year. During those hours, about half the new load still runs 88% of the time on average.
- The study covers the 22 largest balancing authorities, about 95% of US load. It does not model transmission constraints or reserve margins.
- The report itself could not be opened for this research, so these figures come from trade-press coverage.

**Verdict: supported as a bound on generation adequacy, not on any particular substation.** The main post now says roughly 85 to 370 hours a year, most of it partial.

## 2. The demonstrations

**What the main post says.** Field tests are under way: EPRI's DCFlex programme had nine demonstration sites by early 2026, an Arizona demonstration cut an AI cluster's power by 25% for three hours, and a UK demonstration cut demand by up to 40%.

**What the evidence shows.**

- The best-documented trial ran for five days in December 2025 on a 130 kW, 96-GPU cluster in London. It met more than 200 power targets, with 100% compliance, reductions of up to 40%, about 30% within 40 seconds, and cuts of 10 to 40% held for 2 to 10 hours. The controls were GPU power caps, pausing low-priority jobs, shrinking the inference pool and routing work elsewhere.
- A companion test moved 10% of live inference traffic from Virginia to Illinois, adding about 30 ms to time-to-first-token.
- The Arizona figure is confirmed only through a press article and a paper citing it. Google has capped non-urgent compute hour by hour during grid events since 2023 but publishes no megawatt figures.
- DCFlex released its Flex MOSAIC classification of flexibility on 24 March 2026 and reports more than 65 members. A demonstration near 100 MW is planned.

**Verdict: feasible on a rack, unproven on a campus.** The London cluster drew about a thousandth of the planned 100 MW test. Its targets were chosen by the trial partners, and it reports no throughput lost per kilowatt shed. Telemetry read GPU power every 1 to 5 seconds and rack power every 20 to 60 seconds, so it cannot show sub-second compliance.

## 3. The rules

**What the main post says.** The rules most likely to resolve the crunch are flexible and curtailable connections, and Texas already makes curtailment a condition of connection.

**What the evidence shows.**

- PJM's Board decided in January 2026 that new loads of 50 MW and above without their own generation may be curtailed ahead of pre-emergency demand response.
- ERCOT's Batch Zero, approved in June 2026, lets loads of 75 MW and above connect by accepting curtailment for local transmission constraints.
- NERC's alerts ask large loads to follow operator instructions and to respect ramp limits. Published limits run from 10 MW a minute (Alberta) to 60 MW a minute (Denmark), with 20 MW a minute at Southern Company.
- MISO, NYISO and CAISO proposed non-firm or flexible services in November 2026. FERC has not yet ruled.

**Verdict: supported, and rules are moving faster than proofs.** Neither PJM nor ERCOT says how compliance will be measured.

## 4. The missing guarantee

A flexible AI load is an online scheduling problem. At each moment the controller sees the grid's current cap, the job queue and each job's service target, and decides what runs, at what GPU power limit, and what is paused, checkpointed or moved. It does not know future caps. Quality is measured by the competitive ratio: the worst-case ratio between the scheduler's cost and that of one with perfect foresight.

- **Nearest result.** Online pause-and-resume (2023) has algorithms with the best possible worst-case ratio for one deferrable job, a price signal and a deadline. A curtailment order is different: a hard cap shared by many jobs with different service classes, set by the grid.
- **Why it is hard.** Pausing a job costs a checkpoint and a restart, and that cost is what makes the problem difficult. Large training jobs are synchronised across thousands of GPUs. The grid side cuts both ways: shed within seconds when told, but ramp no faster than set limits in normal operation.
- **Missing data.** Public GPU traces carry no power column. Alibaba's 2026 trace covers up to 155,410 GPUs but no watts. The one public power trace, Google's, dates from 2019. No source opened reports checkpoint times or power-against-throughput curves for current GPUs.
- **Coupling to stability.** No source tests whether cutting power to a synchronised training job changes its oscillation. Smoothing features hold power up while curtailment pushes it down. This is where flexibility meets the stability problem.

**Verdict: open.** No published result proves a joint guarantee on service level and power cap for AI workloads.

## 5. The economic objection

A May 2026 position paper puts demand-response payments at about $30 to $50 per kW-year, roughly two orders of magnitude below the value of frontier training time. If shedding compute pays that little, operators will buy batteries or on-site generation and keep the GPUs running. The problem then shifts from scheduling work to scheduling energy.

**Verdict: unresolved, and it points one way.** The cheapest way to be flexible may be to bring your own storage and generation, and to flex the energy source before the workload. That is the case the main post makes for compute that brings its own power and schedules learning around the energy it actually has.

## 6. A first experiment

- **Hypothesis:** a threshold scheduler with a proven competitive ratio loses at most a few percent more high-priority work than a scheduler with full foresight, and never exceeds the cap.
- **Setup:** replay Alibaba's 2026 GPU trace with a model mapping utilisation to power. Generate cap events with the envelope seen in the London trial and the Duke study: 10 to 40% deep, 2 to 10 hours long, zero to one day's notice, 85 to 366 hours a year.
- **Baseline:** the priority heuristic used in the trials (cap GPU power, then pause the lowest tier).
- **Check:** zero cap violations; high-priority service misses; delay to flexible jobs; and the measured ratio to an offline optimum computed by integer programming on sampled weeks. The proof is checked on paper, and the replay checks its assumptions.
- **Cost:** a workstation, four to six weeks.
- **Decision rule:** if the heuristic is already within 2% of the optimum, the value is in the guarantee and the audit, not a better algorithm. If the gap is above 10%, the algorithm matters.
- **Main risk:** without measured power, the curtailment gained per paused job is an assumption.

## What to watch

- **The ~100 MW demonstration:** whether compliance at rack scale survives at campus scale.
- **FERC:** rulings on non-firm services from MISO, NYISO and CAISO.
- **Flex MOSAIC:** whether it becomes a pass-or-fail test with stated telemetry resolution.
- **Data:** a released trace that pairs job events with rack power.
- **Payments:** whether any operator prices flexibility close to its opportunity cost.

## Data notes

- The research behind this post was written from the register's own links without a fresh literature search, so 2025–26 work it did not point to may be missing.
- The Duke figures come from trade-press coverage, not the report itself.
- The London paper reports "more than 200 power targets" in some passages and 22 dispatch events in another without reconciling them.
- Most pilot results are vendor-reported.

## Sources

- [Utility Dive: Duke headroom study](https://www.utilitydive.com/news/us-grid-headroom-flexible-load-data-center-ai-ev-duke-report/739767/)
- [Williams et al., London trial (arXiv 2606.25098)](https://arxiv.org/abs/2606.25098)
- [National Grid: UK trial announcement](https://www.nationalgrid.com/uk-first-trial-ai-grid-technology-successfully-demonstrates-ability-data-centres-adjust-power-needs)
- [Unite.AI: Arizona demonstration](https://www.unite.ai/?p=499490)
- [Google Cloud: demand response at data centres](https://cloud.google.com/blog/products/infrastructure/using-demand-response-to-reduce-data-center-power-consumption)
- [Renewable Energy World: DCFlex sites](https://www.renewableenergyworld.com/?p=80798133743)
- [EPRI DCFlex summary](https://restservice.epri.com/publicattachment/98143)
- [PJM Board letter on large-load additions, Jan 2026](https://www.pjm.com/-/media/DotCom/about-pjm/who-we-are/public-disclosures/2026/20260116-pjm-board-letter-re-results-of-the-cifp-process-large-load-additions.pdf)
- [ERCOT: PUCT approves Batch Zero](https://www.ercot.com/news/release/06182026-puct-approves-ercots)
- [NERC Level 2 alert on large loads](https://www.nerc.com/pa/rrm/bpsa/Alerts%20DL/NERC%20Alert%20Level%202%20%20Large%20Loads.pdf)
- [Song et al., review of data-centre grid interaction (arXiv 2609.11649)](https://arxiv.org/pdf/2609.11649)
- [Review of utility requirements for large loads (arXiv 2601.12686)](https://arxiv.org/pdf/2601.12686v1)
- [Lechowicz et al., online pause and resume (arXiv 2303.17551)](https://arxiv.org/abs/2303.17551)
- [Choukse et al. (arXiv 2508.14318)](https://arxiv.org/abs/2508.14318)
- [Bashir et al., joint design of data centres and grids (arXiv 2605.03090)](https://arxiv.org/pdf/2605.03090)
- [Alibaba cluster data](https://github.com/alibaba/clusterdata)
- [Google cluster data and PowerData2019](https://github.com/google/cluster-data)
- [Azure public datasets](https://github.com/Azure/AzurePublicDataset)
- [Utility Dive: RTO responses to FERC show-cause orders](https://www.utilitydive.com/news/pjm-rto-large-load-interconnection-ferc-show-cause/874872/)
