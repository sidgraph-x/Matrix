---
title: "Energy is AI's binding constraint"
date: "2026-11-27"
first_published: "2026-02-10"
author: "Siddhant Saxena"
author_url: "https://x.com/sidgraph"
hero: "/Starlit Park Beneath a Glowing Earth.png"
description: "Demand for electricity is rising faster than the world can build the power plants, grids and equipment to supply it. AI is the newest and fastest-moving part of that demand, and energy is the resource it will be shortest of."
tags: ["thesis", "energy", "grid", "compute"]
---

Every computing boom so far has treated electricity as a utility bill: always on, and cheap enough to ignore. AI is the first to outgrow that assumption. It needs power faster than power can be built, and what it makes from each kilowatt-hour is worth [twenty times or more](#note-what-a-kilowatt-hour-of-compute-is-worth) what the electricity costs. An industry with those economics does not wait for cheap power. It outbids everyone else for whatever power there is.

The standard reply is that scarcity is just a price, and prices bring supply. The prices have come. Capacity on the largest US grid has [cleared at its legal cap three auctions running](#note-pjm-short), and [gas turbines](#note-turbine-prices-and-delivery-slots) now cost about half as much again as a year ago, with delivery slots being sold for 2032. What has not come is the supply. A higher price can pay for a power plant, but it cannot deliver one before its turbine, its transformer and its place in the grid queue allow, and it cannot reopen a grid that [has stopped connecting data centres](#note-where-connections-have-stopped).

AI is also not bidding alone. It arrives in an energy system with [little slack](#note-a-system-with-little-slack) to give, where a hotter world needs more cooling and countries shaken by this year's oil and gas shock are moving more of their economies onto the grid. All of them want the same power, at the same hours.

It is tempting to wave this away, because data centres still use under 2% of the world's electricity. We think that is the wrong number to look at. Energy can be scarce in three ways. The resource can be running out. There can be enough of it, in the wrong places. Or there can be enough that cannot be produced in the form, at the hour and at the pace that demand asks for. The world's reserves will not be exhausted this decade, but it still gets [about 86% of its energy from fossil fuels](#note-primary-energy-is-still-fossil) that travel through places like [Hormuz](#note-hormuz). The other two kinds of scarcity are already here, and almost all the growth in demand is heading into them.

Our claim is that energy is becoming a scarce resource, and will stay one into the 2030s. What runs short first is [firm megawatts](#note-firm-mw), delivered at the [grid nodes](#note-node) where they are needed, by the date they are needed. AI did not create that scarcity, but it is arriving fast and with a great deal of money. Until about 2029 the scarcity will set the price of compute. It already reaches people who have never used a language model, through their electricity bills and through coal and gas plants kept running past retirement.

We first made this argument in February. This version rebuilds it on data current to November 2026, corrects what we got wrong, and follows the constraint from the grid up through the AI stack to the price of a token. In brief:

1. **AI's small share of energy is the wrong comfort.** Data centres are heading to [about 3% of world electricity by 2030](#note-iea-base), but that figure says nothing about where, when or how fast the energy can be delivered, or about everything else that needs it.
2. **The energy is in the wrong places.** Electricity cannot move freely between regions. Data centres already use a quarter of Virginia's electricity and 23% of Ireland's, and the countries with spare power are not the ones with the chips.
3. **Production cannot follow demand.** It cannot at the peak hour: the largest US grid's capacity auctions [cleared at the cap and still fell short](#note-pjm-short). And it cannot at the pace AI is building: gas turbines are [sold out to about 2029](#note-turbines), and a large transformer takes [about 2.5 years](#note-transformers) to arrive.
4. **People outside AI are already paying.** About [$6.2B of the $16.4B](#note-imm) cost of one of those auctions came from data centres that did not yet exist, and it flows through to household bills.
5. **Capital is running ahead of power.** Big-four capex roughly [doubles to ~$730B in 2026](#note-capex), but announced gigawatt campuses are running at [11–69% of their headline size](#note-epoch).
6. **Scarcity, not electricity, sets the price of compute.** Power is about [10% of a data centre's total cost](#note-tco) and 3–5% of a GPU-hour. The price of a GPU-hour is [set by scarcity](#note-scarcity).

```aside
### What we got wrong in February

- We set [500 MW of off-grid clean power against 120–220 GW of demand](#note-errata-gap). That compared a niche source of supply with total demand, most of which the grid will serve. The real gaps are smaller and local, and they are measured in years of waiting.
- We wrote that PJM capacity prices rose 833% in a year, to $329.17. The 833% jump was to $269.92, for 2025/26. The $329.17 price came a year later, at the cap.
- We said efficiency never reduces total energy use. That was too strong. Energy per AI task falls about tenfold a year, and so far demand has grown faster. That is an observation about the last few years, not a law.
- We described the shortage as one of energy in general. It is more specific than that: firm capacity, at a node, by a date.
```

## A small share of a tightening system

The usual objection is that AI is a small load, and today it is.

Every data centre on earth, for every purpose, used [485 TWh](#note-dc-2025) in 2025, about 1.7% of the world's electricity. The IEA's base case roughly doubles that to [~950 TWh by 2030](#note-iea-base), which is still under 3%. [Wind and solar added 841 TWh](#note-ember) of generation in 2025 alone, and the world's solar and battery [factories can build about twice](#note-solar-storage) what was installed that year.

Three things make those numbers less comforting than they look.

The first is that AI is one claim among several, and all of them are growing. Over the next decade [space cooling](#note-cooling) adds more than twice as much demand as data centres do. The oil shock is pushing transport and heating onto the grid. About 720 million people still have no electricity at all. AI is not asking for a share of a fixed supply. It is competing with everything else that is arriving at the same time.

The second is that nobody knows how large AI's own claim will be. The IEA's range for data centres in 2035 runs from 700 to 1,700 TWh. Energy per AI task falls about tenfold a year, and total consumption has risen anyway.

The third is what the totals are made of. The world's energy as a whole is still about 86% fossil, and fossil fuels supplied most of the growth in 2025. In 2026 one closed strait was enough to cause a global supply shock. The reserves were not exhausted. They were out of reach, which for the countries that depended on them came to the same thing.

So a small global share is a poor guide. Energy is not consumed as a yearly total across the whole planet. It has to be in a particular place, at a particular hour, and it has to be built before it can be used. On each of those counts it is already scarce.

## It is in the wrong places

The first real scarcity is distribution.

Energy has always been unevenly spread, and so are the means of moving it. The Hormuz crisis was scarcity of this kind: about 90% of the LNG that passes through the strait was bound for Asia, and there was no other way to send it. Electricity is harder to move than gas. It travels only over transmission lines, which are limited and take about a decade to permit and build, and the IEA estimates the world needs 25 million km of new [transmission](#note-transmission) within ten years. Until those lines exist, electricity is abundant or scarce one grid node at a time, and spare capacity in one region does nothing for a shortage in another.

AI is being built at very few nodes. Data centres are under 2% of the world's electricity, but they already use [about a quarter of Virginia's electricity](#note-virginia) and [23% of Ireland's](#note-ireland). Ireland now limits new connections, as the Netherlands and Singapore did before it. In Texas, [requests to connect large loads](#note-ercot-queue) add up to nearly five times the highest demand the grid has ever met.

```figure
scales
```

Both scales are true at once, and much of the confusion about AI and energy comes from borrowing a number from one to make a claim about the other.

The mismatch holds between countries too. [China](#note-china) added about 540 GW of generating capacity in 2025, and its constraint is advanced chips. The United States has the chips, the capital and the frontier labs, and is short of energised megawatts. The [Gulf](#note-gulf) has cheap gas and capital and, since this year, a security premium. [India](#note-india) is the cheapest major market to build in. Power is plentiful where chips are restricted, and tight where the chips are.

## Energy is not power

The second real scarcity is the least intuitive. A grid can have plenty of energy over a year and still fall short in a single hour.

Terawatt-hours measure energy over a year. Megawatts measure power at an instant. A data centre needs its power every hour of every day, so what it asks of the grid is capacity that can be counted on at the hour of peak demand. A solar farm that makes 100 MW at noon is not 100 MW of firm capacity at 7 pm unless storage carries it. So the fastest-growing source of energy, the one that is not sold out, does not by itself produce the thing AI is short of.

That certainty is what a [capacity auction](#note-capacity-auction) buys. PJM, the largest grid operator in the United States, runs the grid from Illinois to Virginia and pays generators in advance to be available at peak. Capacity cleared at $28.92 per megawatt-day for 2024/25 and $269.92 the year after, about nine times as much. Then it reached the cap and stayed there. The last two auctions [cleared at the cap and still fell 6.6 GW and 6.8 GW short](#note-pjm-short) of the reliability target. PJM has energy for most hours of the year. It could not buy enough certainty for the worst ones.

## Supply cannot keep pace

The last part of the mismatch is pace. Demand for AI power moves at the speed of chips and capital. Supply moves at the speed of heavy industry.

ERCOT, which runs most of the Texas grid, shows the gap. In the first quarter of 2026 alone, 198 GW of large loads asked to connect. In the two years before, Texas connected about 23 GW of new generation. By June the queue held [more than 438 GW of large loads](#note-ercot-queue), with about 9.5 GW approved to energise. Most of that queue is speculative. Even so, Texas has changed the terms of entry: since January, new large loads must accept [mandatory curtailment](#note-sb6) in grid emergencies.

```sub
grid-interconnection-ai-loads

Connecting to the grid is now a question of behaviour as much as of megawatts, and in 2026 its rules changed faster than its engineering. A connecting data centre has to do three things: stay online through a normal fault, never drop more load at once than the grid can absorb, and keep its power swings out of the grid's resonant frequencies. In July about 3,800 MW of data-centre load left Northern Virginia's grid after a fault that cleared normally, the largest such loss in PJM's history. Texas now studies large loads in batches, and ERCOT limits how much can be lost at once to 2,720 MW. What is still missing is a validated model of how this load behaves, and studies that run automatically.
```

```figure
binds
```

In most markets, a price at the cap would bring new supply within a year or two. Here it can't, and generating technology is not the reason. Anything new, firm or not, has to stand in three lines.

The first line is for permission. US [interconnection queues](#note-interconnection) hold 2,061 GW of generation and storage waiting for grid studies, and the median wait is over five years. Of the projects that applied between 2000 and 2020, 13% were built.

The second is for a turbine. Gas is the near-term American answer, and the three companies that make large turbines hold [~226 GW of orders](#note-turbines). GE Vernova's book alone is about six years of its current output.

The third is for a transformer. A large power transformer takes [~128 weeks](#note-transformers) to arrive, and about 80% of the units installed in the US are imported. Behind the equipment are materials: [copper](#note-copper) at record prices, and refining of [19 of 20 strategic energy minerals](#note-minerals) dominated by China.

```sub
transformers-power-electronics

For the largest units, the wait for a transformer is getting longer. The 128-week figure is a survey average from mid-2025, and in 2026 individual analysts cited waits of up to four and five years. The US has one mill for the core steel. The way out most often proposed is a solid-state transformer built on silicon carbide. It fits data-centre DC power well, but the only independently witnessed megawatt test ran for three days, below full power. NVIDIA's 800-volt racks arrive in 2027 on conventional rectifiers.
```

Nuclear arrives late. [Nuclear restarts](#note-nuclear) are the only nuclear that helps before 2030, and the first of them, the former Three Mile Island unit, may itself wait on transmission upgrades. Small modular reactors are a story for 2030–2035.

So the scarcity is real. Too little energy reaches the places where demand is growing, too little of that is firm at the peak hour, and adding more takes years. On current trends the gap widens before it narrows.

## Who pays first

A scarcity that prices cannot clear gets rationed, and the first to pay are not the companies building AI.

A capacity price is a bill, and everyone on the grid shares it. PJM's December 2025 auction cost $16.4B, and the grid's independent market monitor attributes [about $6.2B](#note-imm) of that to data centres that were forecast but did not yet exist. In Virginia, where data centres use a quarter of the electricity, residential prices rose 13% this year. The effect is as local as the shortage: across the US, one study attributes only about 4% of the rise in residential prices between 2020 and 2025 to data centres.

The same megawatts are wanted elsewhere. Firm capacity at the evening peak is what air conditioning needs, and fewer than one in five of the heat-exposed households in emerging economies outside China owns an air conditioner today. [Cooling](#note-cooling) is the larger source of new demand. AI is the buyer with the larger budget: five technology companies now [invest more than the oil and gas industry](#note-capex) spends worldwide on finding and producing fuel.

The quickest sources of firm power are also the oldest. Coal and gas plants are being kept open past retirement under emergency orders, and turbines installed at a data centre today are [a 20–30 year commitment to gas](#note-gas). The IEA expects data-centre emissions to roughly double by 2035, to [about 2% of power-sector emissions](#note-emissions). The share is small. The lock-in is the larger cost.

## From joule to token

Power delivery is the slowest link in a longer chain. Turning energy into tokens runs through primary energy, generation, the grid, the facility, chips and capital. Each layer has its own lead time, and the slowest sets the pace for the rest.

```figure
stack
```

Read from the top, the figure shows where the constraint sits. Primary energy does not bind at all. Firm generation binds until about 2029, the grid until 2030, and [transmission](#note-transmission) into the 2030s.

Read from the bottom, it shows who is waiting. Chips and memory are tight now and ease around 2028, as the [HBM shortage](#note-hbm) clears. Facilities ease as [liquid cooling and 800-volt DC power](#note-rack) become standard. The layers nearest the model ease first, and the layers nearest the ground ease last.

The dependence runs both ways. Racks that draw 120–135 kW today are headed toward a megawatt each, so every chip generation asks more of the substation behind it. The workload reaches the grid too: in synchronous training thousands of GPUs draw power in lockstep, and a site's load can swing by [tens of megawatts, up to a few times a second](#note-volatility). Load also leaves all at once. Northern Virginia lost about 1,500 MW of data-centre load in July 2024 and again in February 2025, and in May 2026 NERC, North America's grid reliability authority, issued a [Level 3 alert](#note-nerc-alert). Two months later the same area lost about 3,800 MW. How a model is trained has become a question for grid engineers.

```sub
stability-certificates-ai-loads

Swings like these can excite oscillations in the grid itself. In one simulated US planning case, a 50 MW oscillation swung the flow on a transmission line by about 185 MW and, after one more outage, tripped a generator. Today the only check is case-by-case simulation, which can miss the worst case. A stability certificate would prove that the grid holds across a whole range of disturbances. The largest one formally verified for a power system covers 15 buses, and none yet includes a data-centre load.
```

## Pipeline is not load

Money is not what's short. The four largest hyperscalers roughly [double their capex in 2026](#note-capex). What's short is energised capacity, and forecasts that count pipeline as load hide how short it is. A queue position is a right to connect, not consumption. An announcement is not a building.

```figure
pipeline
```

Of [16 GW of US capacity slated for 2026](#note-sightline), about 5 GW was under construction. [BNEF's forecast](#note-bnef) of US data-centre capacity in 2035 rose 2.5× in fifteen months, to 194 GW, while its own base case for what will be installed that year is 53 GW.

Our rule of thumb is that announced gigawatts arrive at 30–50% of their stated scale on the stated date, and the rest slips 12–24 months. The two campuses that came closest to schedule, Abilene and Colossus 2, did it by [generating their own power on site](#note-btm) with gas.

That gives a working range for 2030 of [900–1,100 TWh](#note-working-range) of global data-centre demand, with the US adding roughly 25–60 GW of real load. The ceiling is set by turbines, transformers and interconnection, not by demand.

## Waiting costs more than power

If AI's costs were mostly electricity, developers would wait for cheap power. They are mostly capital, so developers pay for fast power instead.

Take 1 MW of IT load running all year. At a [PUE](#note-pue) of 1.2 it draws about 10,500 MWh, which at $80/MWh costs $0.84M. Against that sits [$7–9M of annualised capital](#note-capital). Electricity is about 10% of the total, so doubling its price raises the total by about 10%.

Delay is the expensive line. A gigawatt of AI capacity [costs $35–60B all-in](#note-gw-cost), and while it waits for power that capital earns nothing. Two years of waiting leaves about $16B idle per gigawatt. Power at 2.5 times the grid price for the same two years costs about $4.2B.

```figure
speed
```

So developers will pay two to three times more for power that arrives two to three years sooner. That is why [behind-the-meter gas](#note-btm) is spreading, even though it costs more per megawatt-hour than the grid. It also explains the pressure on everyone else: a buyer who can pay several times the going rate is bidding for the same capacity as households that cannot.

```sub
salp-letter-5-energy

Some investors are already trading on this. Situational Awareness LP's November 2026 letter argues that power is a price, not a wall: scarcity raises the price until new supply arrives. So the fund backed the fastest power over the cheapest, buying the fuel-cell maker Bloom Energy and selling Siemens Energy once its turbine slots were gone. The arithmetic holds. Electricity costs about 5¢ per kilowatt-hour, and the compute it runs rents for $1 to $4. Bloom's revenue is up 138% in a year, though its shares have gone from $65 to $345 and back to $142. What is unsettled is whether price works in time. PJM has cleared at its cap three times, and its latest auction still fell 6.8 GW short. And a moratorium, like the one pledged in Texas, is a block rather than a cost.
```

## A GPU-hour is priced on scarcity

One layer up, the wait becomes the price of compute. GPU rents rose in 2026, for a chip that is no longer the newest. SemiAnalysis's one-year [H100 index](#note-h100) went from $1.70 an hour in October 2025 to $2.35 in March 2026, and Nebius and Lambda now list H100s at about $4.50. The electricity in each of those hours costs 10 to 13 cents.

```figure
gpuhour
```

In one published breakdown of a $3.99 H100-hour, energy and the facility account for 33 cents and the hardware for $1.12. The remaining $2.54, almost two-thirds of the price, is [scarcity](#note-scarcity): what the market pays because energised capacity is short.

The cost of a token keeps falling anyway. New hardware and better algorithms cut [energy per task about tenfold a year](#note-per-task), and a B200 is often [cheaper per token](#note-b200) than an H100 despite its higher hourly rate. But reasoning and agentic workloads use [100–1,000× more tokens per task](#note-jevons), and so far that effect is winning. AI-focused data centres used about 50% more electricity in 2025 than in 2024.

## What the crunch looks like

Between 2027 and 2030, data-centre demand in PJM and parts of the West is likely to exceed deliverable firm supply by roughly [5–20 GW](#note-gap). That probably does not mean widespread blackouts. It means rationing by other means: capacity prices pinned at their caps, [non-firm connections](#note-flex) and curtailment for new large loads, energisation dates that slip, and old plants held open. NERC rates [13 of 23 North American areas](#note-nerc) at elevated or high risk through 2030, and frames that as an early warning.

There is a fair counterpoint. Utility queues overstate demand, and when [Grid Strategies](#note-grid-strategies) forecasts from chip supply instead, nearly every region meets its 2030 needs. The truth is probably in between, and Figure 7 gives our odds.

```figure
scenarios
```

Either way, the outcome depends less on how much gets built than on how flexible the new load is, because the shortage is one of hours. A Duke University study estimates that the largest US grids could absorb 76–126 GW of new load if it can be [curtailed for 0.25–1% of its maximum annual uptime](#note-headroom). Because most of that curtailment is partial, it is spread over roughly 85 to 370 hours a year. The low end of that estimate is more than all the US data-centre load in our base case for 2030. The megawatts exist for most of the year, and a load that can step back in the hours when they don't can connect years sooner.

```sub
flexible-ai-loads

The rules now reward that flexibility: PJM and ERCOT both attach curtailment to connection. A London trial met every power target on a 96-GPU cluster, with cuts of up to 40% held for hours. But every measured trial has run at 60 to 130 kW, about a thousandth of the 100 MW demonstration now planned. No one has proved a scheduler that keeps both promises at once: never exceed the grid's cap, and still finish the important work. And curtailment pays far less than training hours are worth, so the cheapest way to flex may be to bring storage and flex the energy, not the work.
```

## What follows

For anyone building with AI, four things follow.

- **Plan for scarcity and deflation at once.** Tokens get cheaper every year, while GPU-hours stay scarce and volatile through about 2028.
- **Buy energised capacity, not cheap power.** Choose providers on megawatts already live, delivery dates and contract terms. Their power price barely matters.
- **Route work by how long it can wait.** Batch evaluation, embeddings and fine-tuning can run in power-rich regions and off-peak hours, while interactive inference stays near users. [Interruptible compute](#note-flex) will be the cheapest GPU-hour on offer.
- **Hedge the bust.** A [neocloud credit event](#note-neocloud) in 2027–28 could push H100s back toward $1–2 an hour. Avoid long take-or-pay contracts at 2026 prices.

## Why we start from energy

For Matrix Intelligence PBC, the same evidence says where to work. If the scarcity is one of place, hour and pace, the most valuable compute brings its own power and can flex.

Two facts point the same way. Solar and batteries are the one part of the supply chain that is not sold out, and the IEA already expects [20–25 GW of batteries inside data centres](#note-dc-batteries) by 2030. And the rules most likely to resolve the crunch, [flexible and curtailable connections](#note-flex), reward machines that can slow down when the grid is tight.

That is why we start from energy. The [Matrix Intelligence Node](/node) brings its own generation and storage, and our research schedules learning around the energy a machine actually has: moving work to the hours and places where power is abundant, and backing off when it is not. Compute built that way has a shorter path to power, and leans less on the grid it shares with everyone else.

Energy is AI's binding constraint. Demand is growing faster than the plants, grids and equipment that deliver power can be built, so energy is already scarce where AI needs it, and through the rest of this decade it will get scarcer before it gets easier. AI will have to compete for it with everything else people need power for.

## What we're watching

- **PJM and ERCOT.** The next PJM auction and whether the cap is extended again; ERCOT's Batch Zero outcome and its verification report to the Texas PUC, due 10 December 2026.
- **Equipment books.** GE Vernova's quarterly backlog, Siemens Energy and Mitsubishi Power, and transformer lead-time surveys.
- **Neocloud credit.** CoreWeave's bond yields, and whether its ≥$4B secured loan prices at investment grade.
- **GPU rents.** The H100 one-year index, and B200 and B300 spot prices.
- **Memory and racks.** The HBM supply ramp, and when Kyber racks and 800 VDC arrive.
- **Hormuz and LNG.** Gas prices drive US coal–gas switching, the economics of on-site gas, and Asian power prices.
- **The Crane restart.** Whether PJM transmission upgrades push full delivery from 2027 to 2030.

## Sources and method

Figures come from a research synthesis current to November 2026. Its principal sources are the IEA (*World Energy Outlook 2026*, *Electricity Mid-Year Update 2026*, *Energy and AI*), the Energy Institute's *Statistical Review of World Energy 2026*, Ember's *Global Electricity Review 2026*, BloombergNEF, EPRI's *Powering Intelligence 2026*, Lawrence Berkeley National Laboratory's *Queued Up*, NERC, PJM and its Independent Market Monitor, ERCOT, Grid Strategies, Duke University's Nicholas Institute, S&P Global, Wood Mackenzie, GE Vernova filings, Epoch AI, SemiAnalysis, JLL and Sightline Climate.

Some 2026 figures come from secondary aggregators rather than primary documents: hyperscaler capex totals, H100 price indices, CoreWeave bond yields and ERCOT queue snapshots. Forecast definitions differ: gigawatts of capacity, gigawatts of pipeline, peak gigawatts and terawatt-hours are not interchangeable. Values tagged Derived are our arithmetic on reported inputs, and scenario probabilities are judgement.

---

Matrix Intelligence PBC is a research lab for energy, taste and intelligence. If you work on interconnection, on-site power or energy-aware scheduling, [we should talk](https://x.com/sidgraph).

<!-- notes -->

## note: what-a-kilowatt-hour-of-compute-is-worth
tag: Derived
title: What a kilowatt-hour of compute is worth
source: SemiAnalysis H100 index; provider rate cards; EIA; our arithmetic

An H100 rents for about $2.35–4.50 an hour and, with its share of the server, cooling and building, draws about 1.0–1.2 kWh in that hour. Rented compute therefore sells for roughly $2–4 per kWh of electricity it uses, while grid power costs about 5–10¢ (ERCOT wholesale is forecast near 5¢ for 2026). Electricity is 3–5% of the rent, and a smaller share still of what the model earns.

## note: pjm-short
tag: Reported
title: At the cap, and still short
source: PJM Base Residual Auction results; Modo Energy
figure: pjm

The 2027/28 auction cleared at $333.44/MW-day and came up 6,623 MW short of the reliability requirement. The 2028/29 auction cleared at $325.00 and fell 6,831 MW short. PJM's simulation without the cap puts 2027/28 at $529.80, and Modo Energy estimates 2028/29 would have cleared near $555. The cap has been extended for two more auctions.

## note: turbine-prices-and-delivery-slots
tag: Reported
title: Turbine prices and delivery slots
source: GE Vernova Q3 2026 filing and commentary; Siemens Energy FY2026 results

GE Vernova expects 2026 gas-turbine order pricing per kW to be about 50% above 2025, and has already sold delivery slots for 2032. Its gas backlog plus slot reservations grew from 83 GW at the end of 2025 to 122 GW in Q3 2026, though Q3 added only 6 GW. Siemens Energy ended fiscal 2026 with a record €164B backlog.

## note: where-connections-have-stopped
tag: Reported
title: Where connections have stopped
source: research synthesis (Nov 2026); Texas Tribune; Jefferies via Fast Company

Ireland, where data centres take 23% of metered electricity, now limits new connections; the Netherlands and Singapore imposed moratoria or connection limits earlier. In Texas, governor-elect Gina Hinojosa has pledged to pause data-centre approvals until new laws pass, which Jefferies estimates could put 13.3 GW of announced projects at risk.

## note: a-system-with-little-slack
tag: Reported
title: A system with little slack
source: IEA, World Energy Outlook 2026; Electricity Mid-Year Update 2026; research synthesis (Nov 2026)

In 2026 a conflict at the Strait of Hormuz cut off Gulf oil and LNG that had no other route to market, and twenty-five countries announced new plans to electrify. August was the hottest month on record. Electricity demand has grown 3.3% a year since 2019, faster than the economy (2.9%) and twice as fast as total energy use (1.5%). It was about 28,600 TWh in 2025, and the IEA expects it to rise by more than 10,000 TWh over the next decade, an increase of more than a third.

## note: primary-energy-is-still-fossil
tag: Reported
title: Primary energy is still fossil
source: Energy Institute, Statistical Review of World Energy 2026; IEA

Total energy supply passed 600 EJ in 2025, up 1.7%. Oil (201 EJ), coal (166 EJ) and gas (~151 EJ) together supply about 86% of it, and fossil fuels supplied about 60% of the year's growth. Electricity is the part that has turned; transport, industry and heat have not.

## note: hormuz
tag: Reported
title: The Hormuz disruption
source: IEA, World Energy Outlook 2026

The 2026 conflict disrupted Gulf oil and LNG, which has no bypass route; about 90% of the LNG that passes Hormuz went to Asia. Twenty-five countries announced new electrification policies after February 2026.

For compute, it made physical security a first-order siting risk in the Gulf.

## note: firm-mw
tag: Definition
title: Firm megawatts

Power a grid can count on at the hour of peak demand, every day. A data centre needs firm supply: a solar farm that makes 100 MW at noon is not 100 MW of firm capacity at 7 pm unless storage carries it.

Terawatt-hours measure energy over a year. Megawatts measure power at an instant. AI is short of the second.

## note: node
tag: Definition
title: Grid node

A place where load connects to the grid: a substation, a transmission zone, a capacity market. Power cannot move freely between nodes, because transmission lines are limited and take about a decade to build. Spare capacity in one region does nothing for a shortage in another.

## note: iea-base
tag: Projection
title: The IEA's base case
source: IEA, Energy and AI; World Energy Outlook 2026
figure: dc-share

Global data-centre use roughly doubles to ~950 TWh by 2030 and reaches ~1,200 TWh by 2035, within a range of 700–1,700 TWh. Even doubled, that is about 3% of world demand.

Gartner puts 2026 at 565 TWh, close to the high-AI path.

## note: turbines
tag: Reported
title: Gas turbines are sold out
source: GE Vernova Q2 and Q3 2026 filings; company disclosures
figure: turbines

GE Vernova holds 122 GW of backlog and slot reservations and is sold out through 2028. Siemens Energy holds 69 GW and Mitsubishi Power 35 GW.

GE plans to raise output from ~20 GW to 30 GW a year by 2030. Even if no new orders arrived, its book would clear only around 2030.

## note: transformers
tag: Reported
title: Transformer lead times
source: Wood Mackenzie lead-time surveys

Large power transformers take ~128 weeks to arrive. Generator step-up units, which connect a power plant to the grid, take ~144. The US ran a ~30% supply deficit in 2025, expected to narrow to ~5% by 2030. About 80% of US units are imported.

## note: imm
tag: Reported
title: Who pays
source: PJM Independent Market Monitor; EIA

The Market Monitor attributes ~$6.2B of the December 2025 auction's $16.4B cost to forecast data centres that did not yet exist. Data centres added ~$9.95/MWh (9.8%) to PJM wholesale costs in January–September 2026, and New Jersey bills rose ~20% in 2025.

Nationally, one study attributes only ~4% of 2020–25 residential price increases to data centres. The effect is local.

## note: capex
tag: Reported
title: Hyperscaler capex
source: Company guidance after Q3 2026 earnings, via secondary aggregators
figure: capex

The big four spent ~$376B in 2025 and guide to ~$730B in 2026. Amazon goes from $132B to ~$220B, Alphabet from $91B to ~$200B and Meta from $72B to ~$140B. Microsoft's 2026 figure includes finance leases.

Capex at five tech firms now exceeds global oil and gas upstream investment. S&P models ~$1.3T for six firms in 2027.

## note: epoch
tag: Reported
title: Announced against running
source: Epoch AI estimates (Nov 2026)

By late 2026, Stargate Abilene ran 0.82 of its announced 1.2 GW (69%), xAI's Colossus 2 0.95 of 1.5 GW (63%), AWS Project Rainier ~0.97 of 2.25 GW (43%), and OpenAI's Stargate sites ~1 of 9 GW (11%).

## note: tco
tag: Derived
title: Electricity's share of total cost
source: Derived from 1 MW IT, PUE 1.2 and $8M per MW-year of annualised capital

A 1 MW IT load uses ~10,500 MWh a year at a PUE of 1.2. Against $8M a year of annualised capital, electricity is 5% of total cost at $40/MWh, 9.5% at $80, 13.6% at $120 and 17.4% at $160.

In a GPU-hour, electricity alone is about 3–5% of the price.

## note: scarcity
tag: Reported
title: The scarcity premium
source: Published cost decomposition (secondary, 2026)

One published breakdown of a $3.99 H100-hour: energy and facility $0.33 (8%), hardware amortisation $1.12 (28%), and a scarcity premium of $2.54 (64%), the price of energised capacity being short.

## note: errata-gap
tag: Correction
title: The February comparison

About 500 MW was our count of off-grid clean power flowing to AI data centres. 120–220 GW was total projected demand for 2030, much of it pipeline. Setting one against the other ignored the grid, which serves most of that demand.

The real gaps are local: PJM may be 5–20 GW short in 2027–2030.

## note: dc-2025
tag: Reported
title: Data-centre electricity, 2025
source: IEA, Energy and AI (2025); Key Questions on Energy and AI (2026)
figure: dc-share

Data centres used ~415 TWh in 2024 and ~485 TWh in 2025, up 17%. Consumption by AI-focused data centres grew about 50%.

The US and China account for about 80% of the growth expected to 2030.

## note: ember
tag: Reported
title: Electricity has already turned
source: Ember, Global Electricity Review 2026; Energy Institute
figure: mix

In 2025 wind and solar grew by 841 TWh and met 99% of electricity demand growth. Renewables including hydro (~34%) overtook coal (32.6%) for the first time, and fossil generation was flat. Solar alone added a record 636 TWh.

Total primary energy is still ~86% fossil, mainly because of transport, industry and heat.

## note: solar-storage
tag: Reported
title: Solar and batteries are not sold out
source: BloombergNEF; SolarPower Europe; research synthesis

Solar additions hit 664 GW in 2025. Storage reached 112 GW / 307 GWh, up 48%, with 158 GW / 459 GWh forecast for 2026. Global PV and battery manufacturing capacity is about twice 2025 deployment.

## note: cooling
tag: Projection
title: Cooling outgrows AI
source: IEA, World Energy Outlook 2026; Energy and AI
figure: cooling

Space cooling adds ~1,700 TWh of demand by 2035, or 2,400 TWh in a heatwave case. Data centres add ~715 TWh in the base case and ~1,215 TWh in the high case.

Globally, data centres are about 10% of electricity growth to 2030. Fewer than 20% of exposed households in emerging economies outside China own an air conditioner.

## note: transmission
tag: Projection
title: Transmission
source: IEA

The IEA estimates the world needs at least 25 million km of new lines and 15 million km of upgrades within ten years. A new line takes about a decade to permit and build, so this binds into the 2030s.

## note: virginia
tag: Reported
title: Northern Virginia
source: EPRI, Powering Intelligence 2026

Data centres use about 25% of Virginia's electricity and could reach 39–57% by 2030. Virginia's residential power price rose 13% in 2026, and PJM's capacity price is up ~11× since 2024/25.

## note: ireland
tag: Reported
title: Ireland
source: Research synthesis (Nov 2026)

Data centres took 23% of Ireland's metered electricity in 2025, up from 5% in 2015. New connections face de facto limits. The Netherlands and Singapore imposed early moratoria or connection limits too.

## note: ercot-queue
tag: Reported
title: ERCOT's large-load queue
source: ERCOT (18 June 2026); Utility Dive; ERCOT testimony to the Texas Senate (29 July 2026)

ERCOT reported more than 438 GW of large-load requests on 18 June 2026, nearly 89% of them from data centres, and 198 GW arrived in the first quarter alone. The grid's record peak is 91,155 MW, set on 22 July 2026. About 9.5 GW of large load is approved to energise. Most of the queue is speculative: observed load has run at about half of requested load.

## note: china
tag: Reported
title: China: power-rich, chip-poor
source: Research synthesis (Nov 2026); IEA

China installed ~380 GW of solar in 2025, about 57% of the world's, and added ~540 GW of capacity, more than 80% of it renewable. Hub data centres pay ~$0.055/kWh, and power in the western provinces is ~40% cheaper under the "East Data, West Computing" programme.

Its binding constraint is advanced chips and HBM, under US export controls.

## note: gulf
tag: Reported
title: The Gulf
source: Research synthesis (Nov 2026)

The UAE and Saudi Arabia offer cheap gas, land and sovereign capital: MGX raised close to $50B in June 2026. The 2026 Hormuz conflict and attacks on infrastructure add a physical and political risk premium. That points to regional and sovereign workloads rather than a global backstop.

## note: india
tag: Reported
title: India
source: Research synthesis (Nov 2026); JLL

Shell and core cost ~$6.5M per MW, the cheapest of any major market. Demand grows ~7% in 2026, and renewables grew 24% in 2025. India is exposed to Hormuz for oil and gas.

## note: capacity-auction
tag: Definition
title: Capacity auction
figure: pjm

PJM pays power plants in advance to be available at times of peak demand. The price is set in dollars per megawatt-day, and its cost flows through to customers' bills.

A clearing price at the cap means buyers would have paid more. In the last two auctions, even the cap did not buy enough capacity to meet the reliability target.

## note: sb6
tag: Reported
title: Texas SB6
source: Texas SB6; ERCOT

Since January 2026, new large loads must accept mandatory curtailment in grid emergencies, meet disclosure rules and post ~$50,000 per MW of financial security. Ride-through rules, which keep loads connected through grid faults, apply from August 2026.

## note: interconnection
tag: Reported
title: Interconnection queues
source: Lawrence Berkeley National Laboratory, Queued Up (2026 edition)

Before a power plant connects, the grid operator studies what upgrades it needs, and projects wait in a queue for those studies. US queues hold 2,061 GW: 1,312 GW of generation and 749 GW of storage.

Only 13% of requests made from 2000 to 2020 reached commercial operation. The median wait is over five years.

## note: copper
tag: Reported
title: Copper
source: S&P Global; ICSG

Prices set records above $13,000 a tonne in 2026. Whether the near-term market is in surplus or deficit is disputed; S&P sees a 10 Mt structural deficit by 2040.

## note: minerals
tag: Reported
title: Mineral processing
source: IEA

China dominates refining of 19 of 20 strategic energy minerals, and more than half of them are under export controls. That is a geopolitical risk that can bind at any time.

## note: nuclear
tag: Projection
title: Restarts first, reactors later
source: Company statements; research synthesis

Crane (formerly Three Mile Island 1, 835 MW, for Microsoft) targets 2027, though PJM transmission upgrades could delay full delivery to 2030. Duane Arnold (Google) targets early 2029.

Of ~45 GW of conditional data-centre agreements for small modular reactors, only Kairos's 50 MW Hermes 2 is under construction. TerraPower and Meta target 690 MW by 2032; Kairos and Google, 500 MW by 2035.

## note: gas
tag: Reported
title: Gas is the near-term answer
source: Research synthesis (Nov 2026); IEA

Turbine orders rose ~70% in 2025, and active gas requests in US interconnection queues rose 86% to 253 GW. Gas adds ~175 TWh of data-centre supply by 2030.

The cost is lock-in: turbines built behind the meter commit capacity to 20–30 years of operation. US coal use also rose 10% in 2025, as gas prices rose ~50%.

## note: emissions
tag: Projection
title: Emissions and lock-in
source: IEA; research synthesis (Nov 2026), Sec. 6.4

The IEA expects data-centre emissions to roughly double to ~350 Mt CO₂ by 2035, about 2% of power-sector emissions. Offsetting this, data-centre renewable power purchases grew about tenfold from 2021 to 2025 (~1.5 TWh to ~15 TWh), nuclear restarts are under way, and China requires 80% green power for new hub data centres.

## note: hbm
tag: Reported
title: Memory is the tightest chip input
source: Research synthesis (Nov 2026)

High-bandwidth memory (HBM), the stacked DRAM beside each GPU, is expected to stay short through at least the end of 2027. Advanced packaging and export controls also bind until about 2028.

## note: rack
tag: Reported
title: Racks heading to a megawatt
source: NVIDIA technical blog (800 VDC architecture); SemiAnalysis; IEA
figure: rack

A GB200 NVL72 rack draws ~120 kW and a GB300 ~135 kW; Vera Rubin NVL72 is ~187–227 kW. Kyber (Rubin Ultra) was shown at 600 kW and has reportedly slipped to 2028. NVIDIA is moving to 800 VDC distribution to support 1 MW racks from 2027.

AI server power density rose 11× from 2020 to 2025, which forces direct-to-chip liquid cooling.

## note: volatility
tag: Reported
title: Load swings
source: Choukse et al. (2025); NERC; IEA; NVIDIA

In synchronous training, thousands of GPUs draw power in lockstep, so a site's power alternates between near-peak compute and near-idle communication. Production telemetry from Microsoft, OpenAI and NVIDIA puts the swings at tens of megawatts per site, with most of the energy at 0.2 to 3 Hz. The IEA expects 20–25 GW of batteries inside data centres by 2030 to buffer it, and NVIDIA's GB300 racks add power smoothing in hardware.

## note: nerc-alert
tag: Reported
title: The Level 3 alert
source: NERC Level 3 alert on computational loads; PJM; Dominion

NERC found the industry generally lacked adequate processes for large computational loads. It issued the alert, its highest category, on 4 May 2026. Dominion's zone in Northern Virginia had lost about 1,500 MW twice, on 10 July 2024 and 17 February 2025, as data centres switched to backup power together. On 22 July 2026 it lost about 3,800 MW after a fault that cleared normally, the largest such event in PJM's history.

## note: sightline
tag: Reported
title: The 2026 build
source: Sightline Climate

Of at least 16 GW slated for 2026 across 140 projects, ~5 GW was under construction and 11 GW was still at the announced stage. Close to half of planned 2026 US builds were expected to be delayed or cancelled.

## note: bnef
tag: Reported
title: Forecast drift
source: BloombergNEF US data-centre outlooks (Apr 2025, Dec 2025, Jul 2026)

BNEF's forecast of 2035 US data-centre capacity went from 78 GW (April 2025) to 106 GW (December 2025) to 194 GW (July 2026). The 194 GW counts pipeline; BNEF's installed base case for 2035 is 53 GW.

## note: btm
tag: Definition
title: Behind the meter
source: Company statements; research synthesis

Generation built on site that serves the load directly instead of through the grid. Stargate Abilene runs 360 MW on site plus 900 MW for Microsoft, xAI's Colossus 2 runs its own turbines, and a 7.65 GW plant is permitted for an Amazon campus in Texas.

It costs more per MWh than grid power. It arrives years sooner.

## note: working-range
tag: Derived
title: Our working range
source: Research synthesis (Nov 2026), Sec. 4.2 and 7

About 900–1,100 TWh of global data-centre demand in 2030, with the US adding roughly 25–60 GW of real load. Weighting our three scenarios by probability gives ~960 TWh globally, close to the IEA base case.

## note: pue
tag: Definition
title: PUE
source: Google; Uptime Institute

Power usage effectiveness: total facility power divided by the power that reaches IT equipment. A PUE of 1.2 means 20% overhead for cooling and power conversion. Google's fleet runs at about 1.09; the industry average is about 1.56.

## note: capital
tag: Derived
title: Annualised capital
source: JLL; research synthesis (Sec. 5.1 and 5.2)

Servers written off over ~5 years and the facility over ~15 come to about $7–9M per MW a year. JLL puts shell and core at ~$11.3M per MW in 2026; an AI facility with liquid cooling runs $15–20M+ per MW before the IT.

## note: gw-cost
tag: Reported
title: The cost of a gigawatt
source: Bernstein; Epoch AI; Foxconn; Nvidia (Aug 2026)
figure: gw-cost

Estimates of the all-in cost of 1 GW of AI capacity run from ~$35B (Bernstein) to ~$60B (Nvidia). Nvidia's own share per GW rises from ~$18B for Hopper to ~$25B for Grace Blackwell and ~$40B for Vera Rubin.

## note: h100
tag: Reported
title: H100 rents
source: SemiAnalysis H100 index; provider rate cards

The one-year H100 index rose ~40%, from $1.70/hr (October 2025) to $2.35/hr (March 2026), as reasoning and agentic demand surged. Nebius raised its H100 price to $4.50 on 1 October 2026; Lambda lists $4.59 from 16 November. Hyperscalers charge ~$6.88–12.29.

## note: per-task
tag: Reported
title: Energy per task
source: IEA; research synthesis

Each hardware generation (H100 to B200 to Rubin), together with algorithmic gains, cuts the energy per AI task by roughly an order of magnitude a year.

## note: b200
tag: Reported
title: Cheapest per token
source: Research synthesis (Nov 2026)

A B200 rents for ~$3.70–8.50 an hour but delivers ~2.3–4× the throughput of an H100, so it is often the cheapest per token. Portability across H100, B200, TPU and Trainium pays.

## note: jevons
tag: Definition
title: The Jevons paradox
source: IEA; research synthesis

When efficiency makes something cheaper, total use can grow faster than efficiency improves. Reasoning, agentic and video workloads use hundreds or thousands of times more energy per query than simple text generation.

So far demand is winning: AI-focused data-centre consumption grew ~50% in 2025.

## note: gap
tag: Projection
title: The size of the gap
source: BNEF; EIA; Ascend, via the research synthesis

In PJM, ~31 GW of data-centre capacity by 2030 meets ~28.7 GW of expected new generation; with other load growth, the shortfall could reach 15 GW. Across the US, BNEF sees a 19 GW shortfall by 2035, even at 7.1 GW a year of connections plus on-site gas.

## note: flex
tag: Definition
title: Flexible connections
source: Research synthesis (Nov 2026); Texas SB6

A large load connects before the grid is fully upgraded, on condition that it can be curtailed when the grid is tight. Rules like Texas's make curtailment a condition of connection, and they are the lever most likely to ease the crunch.

Interruptible, curtailable compute tiers are likely to spread with them, and to be the cheapest GPU-hours.

## note: nerc
tag: Reported
title: NERC's long-term assessment
source: NERC, 2025 Long-Term Reliability Assessment

Demand growth outpaces new resources, and data centres are the main source of load growth. 13 of 23 assessment areas are at elevated or high risk for 2026–2030. NERC frames this as an early warning, not a prediction of failure.

## note: grid-strategies
tag: Reported
title: The counterpoint
source: Grid Strategies (March 2026)

Grid Strategies argues that utility queues overstate demand. Forecasting from chip supply instead, it finds nearly all regions meet their 2030 needs.

## note: headroom
tag: Reported
title: Headroom for flexible load
source: Norris et al., Duke University Nicholas Institute (2025); EPRI DCFlex

Duke University estimates that the 22 largest US balancing authorities, which carry 95% of US load, could absorb 76–126 GW of new load if it can be curtailed for 0.25–1% of its maximum annual uptime. Most curtailment is partial, so it is spread over about 85 to 366 hours a year. Field tests are under way. EPRI's DCFlex programme had nine demonstration sites by early 2026; an Arizona demonstration cut an AI cluster's power by 25% for three hours while meeting its service commitments, and a UK demonstration cut demand by up to 40%.

## note: neocloud
tag: Reported
title: Neocloud credit
source: Company filings; secondary aggregators

CoreWeave carries ~$47.5B of debt against a $132.5B backlog and ~1.7 GW of active power. Its 2032 bonds hit a record 14.5% yield in October 2026, and it funds ~5-year debt with customer contracts averaging ~3 years.

Hyperscaler free cash flow is projected to fall ~90% in 2026, and cross-commitments among Nvidia, OpenAI, AMD, Oracle and the neoclouds make backlog a weaker demand signal.

## note: dc-batteries
tag: Projection
title: Batteries inside data centres
source: IEA; BloombergNEF

The IEA expects 20–25 GW of batteries inside data centres by 2030, mainly to buffer AI's load swings. Global storage additions were 112 GW in 2025, with 158 GW forecast for 2026.
