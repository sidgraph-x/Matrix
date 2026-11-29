---
title: "Stability certificates for AI loads: proving the grid holds"
description: "The open problem behind the main post's line that how a model is trained has become a question for grid engineers: proving, without exhaustive simulation, that a grid stays stable with large swinging AI loads on it. Checked against research as of 25 Nov 2026."
challenge: "4.3"
---

## Bottom line

AI training makes a data centre's power rise and fall several times a second. On a grid with less spinning inertia, that can excite oscillations that damage equipment or trip generators. Today the only way to check is to simulate case by case, which is slow and can miss the worst case. A stability certificate is a mathematical proof that the grid stays inside safe limits across a whole region of disturbances, and anyone can recheck it. The tools work on small systems. The largest formally verified power-system certificate found covers 15 buses, and none yet includes a data-centre load.

- **Supported:** AI training swings are real and measured, with most energy at 0.2 to 3 Hz.
- **Supported in simulation:** a 50 MW oscillation produced a 185 MW line swing in a US planning case.
- **Partly solved:** small-disturbance certificates for grid-forming converters work at any size, but only for particular controls.
- **Open:** certificates at grid scale, with detailed inverter models, and with periodic loads.
- **Missing everywhere:** a public megawatt-scale AI load waveform, and any rule that limits oscillation by frequency.
- **Corrected in the main post:** the size of the swing (section 1).

```figure
certificate-scale-gap
```

## 1. What the load does

**What the main post first said.** In synchronous training thousands of GPUs draw power in lockstep, and a site's load can swing by more than half its rating within a second.

**What the evidence shows.**

- Production telemetry from Microsoft, OpenAI and NVIDIA (August 2025) shows training power alternating between near-peak compute and near-idle communication every iteration. The energy sits at 0.2 to 3 Hz, and swings reach tens of megawatts per site. The paper gives no swing as a share of rating.
- Field records show faster oscillations too. ERCOT recorded about 50 MW peak to peak at about 23 Hz near roughly 320 MW of electronic load in October 2024, reproduced only in electromagnetic-transient simulation. A Dominion event in June 2022 grew from a 10 to 11 Hz backup-power mode into a sustained 14.7 Hz oscillation.

**Verdict: real, but the first wording overstated it.** "Swings of tens of megawatts, several times a second" is what the source supports.

## 2. What it does to the grid

**What the main post says.** How a model is trained has become a question for grid engineers.

**What the evidence shows.**

- In a 160 GW western US planning case, PNNL modulated 50 MW at 1.15 Hz. 28 lines swung by more than 20 MW, the largest by about 185 MW on a 296 MVA line. Adding one outage tripped a generator, although the base case was secure against any single outage. Screening 9,600 buses took under 18 minutes, and the scripts are public.
- A September 2026 analysis of a 14-generator system found the response stays bounded only for forcing up to about 31 to 33% of the local bus load. As the amplitude grows, the resonant peak shifts 8.5% below the system's 0.62 Hz mode.

**Verdict: supported.** The mechanism is shown, but the numbers are properties of the chosen test systems, and the PNNL result has not been replicated on another grid.

## 3. Why simulation is not enough

An interconnection study applies faults to a planning case and simulates each one. That is serial, manual and slow, and it is one reason connection takes years. Sampling can also miss the case that matters: a 2026 workshop result found stability violations that 200,000 random samples had missed.

A certificate replaces sampling with proof. For a large disturbance, it is a Lyapunov function: a quantity that always decreases inside a region, so every state in that region is proven to return to normal operation. For small disturbances, it is a proof that every oscillation mode is damped, ideally by a condition each device checks locally. The proof is the check, and simulation only measures how conservative it is.

## 4. Where certificates stand

**What the evidence shows.**

- **Neural certificates** are learned, then formally verified. LyZNet (2024) certified 82.34% of the true stable region on a two-machine model, against 18.53% for a polynomial certificate. That model has two states.
- **Verification is the bottleneck.** A 10-state check timed out after 12 hours when verified in one piece and took 2 seconds when split into parts. Bound-propagation tools reached 8 dimensions in 8.9 hours in 2024, and a 2025 method reports regions up to 150,000 times larger, verified 40 to 10,000 times faster.
- **For power systems**, an October 2025 neural energy function is formally verified only at 6 to 15 buses and checked by sampling above that. Polynomial certificates were shown on a 9-bus network by splitting it into eight subsystems.
- **The scalable exception.** Passivity-based conditions from ETH Zurich certify networks of grid-forming converters of any size, one device at a time. They cover small disturbances and particular controls only.
- **With AI loads:** no source found computes a formal certificate for a system that includes a data-centre load model.

**Verdict: open.** Learned certificates beat polynomial ones on small models. There is no evidence yet that they scale to real grids.

## 5. What a certificate for AI loads must handle

- **No fixed operating point.** A periodic load turns the steady state into a repeating cycle, so the certificate has to be an invariant region around that cycle. The system can lose stability even when every linearised mode is damped.
- **Switching behaviour.** Inverters have current limits and mode changes. The standard data-centre load model, PERC1, stops drawing power when voltage sags and reconnects after a timer.
- **Fast oscillations.** Field oscillations at 11 to 23 Hz are outside what phasor models represent, so some cases need electromagnetic-transient fidelity.
- **No limit to certify against.** No grid rule sets an oscillation limit by frequency. A certified amplitude-and-frequency envelope for one planning case would show what such a limit could look like.

This is also where flexibility meets stability. A scheduler that cuts a synchronised training job's power could change its oscillation, and no source has tested that.

## 6. A first experiment

The obvious project, a verified certificate on a reduced 2,000-bus Texas model with an AI load, skips steps current tools cannot take in one move. A staged version:

- **Hypothesis:** a learned invariant-set certificate can bound the allowable swing of a periodic load within a factor of two of the simulated limit, on an 8-state system.
- **Setup:** first reproduce LyZNet's two-machine result (82.34%) to validate the tools. Then build the standard two-area, four-generator system, add a square-wave load, and reproduce the published resonance near its 0.6 Hz mode in the open simulator ANDES. Train a certificate that treats load power as a bounded input, and verify it with α,β-CROWN.
- **Metric:** certified amplitude divided by the largest simulated bounded amplitude, swept from 0.1 to 3 Hz, plus verifier wall time.
- **Cost:** one 48 GB GPU and a workstation, three to four weeks.
- **Decision rule:** if the certified amplitude is below 10% of the simulated limit, or verification takes over 24 hours, switch to compositional or passivity-based certificates before scaling up. If it works, repeat on a reduced low-inertia Texas case.
- **Main risk:** the cited tools do not support invariant sets around a periodic cycle without modification.

## What to watch

- **A formally verified certificate above 15 buses**, with a published verifier log.
- **Load data:** a released megawatt-scale AI campus waveform, or PERC1 parameters fitted to a recorded event.
- **Replication:** whether PNNL's planning-case result holds on another grid.
- **Rules:** whether NERC's 2027 work adds any oscillation limit by frequency.
- **A shared benchmark:** a fixed fault set on Texas A&M's low-inertia cases, so results can be compared.

## Data notes

- The literature search for this problem ran out part-way, so some 2025–26 methods (reachability and barrier certificates) were not reviewed.
- Papers measure conservatism in different ways: share of the stable region, ratio to a baseline, or share of operating points certified. Results cannot be ranked across papers.
- The AI-load evidence rests on one production data source. Grid-side studies use assumed square waves.
- The register's "NeurIPS 2026 paper" is a workshop poster and gives no system size.

## Sources

- [Choukse et al., power stabilisation for AI training (arXiv 2508.14318)](https://arxiv.org/abs/2508.14318)
- [Fan et al., 23 Hz oscillation near a large load (arXiv 2605.17190)](https://arxiv.org/abs/2605.17190)
- [ERCOT slides on large-load oscillations, Oct 2025](https://events.ornl.gov/emt-workshop/wp-content/uploads/sites/67/2025/10/4.-ERCOT_Large_Load_Ali-Yazdanpanah.pdf)
- [Song et al., review of documented data-centre events (arXiv 2609.11649)](https://arxiv.org/pdf/2609.11649)
- [PNNL-39459, large-load oscillation risk (RATLLE)](https://www.pnnl.gov/main/publications/external/technical_reports/PNNL-39459.pdf) and [scripts](https://github.com/pnnl/LL-risk-assessment)
- [Krajacic et al., forced periodic orbits from data-centre load (arXiv 2609.27698)](https://arxiv.org/pdf/2609.27698)
- [Ko and Zhu, data centres on a WECC model (arXiv 2508.16457)](https://arxiv.org/html/2508.16457v1)
- [LyZNet (arXiv 2403.10013)](https://arxiv.org/abs/2403.10013)
- [Yang et al., verified neural Lyapunov functions (arXiv 2404.07956)](https://arxiv.org/html/2404.07956v2)
- [Li et al., Zubov training with α,β-CROWN (arXiv 2506.01356)](https://arxiv.org/abs/2506.01356v1)
- [Han, Xu and Zhang, neural energy functions (arXiv 2510.25501)](https://arxiv.org/html/2510.25501v1)
- [Kundu and Anghel, compositional SOS certificates (arXiv 1503.07541)](https://arxiv.org/pdf/1503.07541)
- [He and Dörfler, passivity of grid-forming control (arXiv 2310.09935)](https://arxiv.org/html/2310.09935v2)
- [Singh and Cui, NeurIPS 2026 workshop poster](https://neurips.cc/virtual/2026/174543)
- [PERC1 load model (PowerWorld)](https://www.powerworld.com/files/Power-Electronic-Reconnecting-and-Ceasing-PERC1-Load-Model.pdf)
- [Texas A&M dynamics cases](https://electricgrids.engr.tamu.edu/activsg2000-dynamics-cases-2024/)
- [ANDES simulator](https://github.com/CURENT/andes)
