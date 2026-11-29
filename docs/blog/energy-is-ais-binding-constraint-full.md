# Energy is AI's binding constraint

*Demand for electricity is rising faster than the world can build the power plants, grids and equipment to supply it. AI is the newest and fastest-moving part of that demand, and energy is the resource it will be shortest of.*

By Siddhant Saxena ([@sidgraph](https://x.com/sidgraph)). Revised 27 November 2026; first published 10 February 2026. 16 min read.

---

**How to read this file**

- Text in the article that is underlined on the site (it opens a note on hover) is marked here as ==term==. The note itself follows the paragraph as a remark block, starting with **Hover:**.
- Each interactive figure is described in a **Figure** block: what it shows, its controls, its data, what the readout says, its caption and its source.

---

Every computing boom so far has treated electricity as a utility bill: always on, and cheap enough to ignore. AI is the first to outgrow that assumption. It needs power faster than power can be built, and what it makes from each kilowatt-hour is worth ==twenty times or more== what the electricity costs. An industry with those economics does not wait for cheap power. It outbids everyone else for whatever power there is.

> **Hover: twenty times or more** · *What a kilowatt-hour of compute is worth* · tag: Derived
> An H100 rents for about $2.35–4.50 an hour and, with its share of the server, cooling and building, draws about 1.0–1.2 kWh in that hour. Rented compute therefore sells for roughly $2–4 per kWh of electricity it uses, while grid power costs about 5–10¢ (ERCOT wholesale is forecast near 5¢ for 2026). Electricity is 3–5% of the rent, and a smaller share still of what the model earns.
> Source: SemiAnalysis H100 index; provider rate cards; EIA; our arithmetic.

The standard reply is that scarcity is just a price, and prices bring supply. The prices have come. Capacity on the largest US grid has ==cleared at its legal cap three auctions running==, and ==gas turbines== now cost about half as much again as a year ago, with delivery slots being sold for 2032. What has not come is the supply. A higher price can pay for a power plant, but it cannot deliver one before its turbine, its transformer and its place in the grid queue allow, and it cannot reopen a grid that ==has stopped connecting data centres==.

> **Hover: cleared at its legal cap three auctions running** · *At the cap, and still short* · tag: Reported
> The 2027/28 auction cleared at $333.44/MW-day and came up 6,623 MW short of the reliability requirement. The 2028/29 auction cleared at $325.00 and fell 6,831 MW short. PJM's simulation without the cap puts 2027/28 at $529.80, and Modo Energy estimates 2028/29 would have cleared near $555. The cap has been extended for two more auctions.
> *Mini chart:* PJM clearing prices (as under "capacity auction").
> Source: PJM Base Residual Auction results; Modo Energy.

> **Hover: gas turbines** · *Turbine prices and delivery slots* · tag: Reported
> GE Vernova expects 2026 gas-turbine order pricing per kW to be about 50% above 2025, and has already sold delivery slots for 2032. Its gas backlog plus slot reservations grew from 83 GW at the end of 2025 to 122 GW in Q3 2026, though Q3 added only 6 GW. Siemens Energy ended fiscal 2026 with a record €164B backlog.
> Source: GE Vernova Q3 2026 filing and commentary; Siemens Energy FY2026 results.

> **Hover: has stopped connecting data centres** · *Where connections have stopped* · tag: Reported
> Ireland, where data centres take 23% of metered electricity, now limits new connections; the Netherlands and Singapore imposed moratoria or connection limits earlier. In Texas, governor-elect Gina Hinojosa has pledged to pause data-centre approvals until new laws pass, which Jefferies estimates could put 13.3 GW of announced projects at risk.
> Source: research synthesis (Nov 2026); Texas Tribune; Jefferies via Fast Company.

AI is also not bidding alone. It arrives in an energy system with ==little slack== to give, where a hotter world needs more cooling and countries shaken by this year's oil and gas shock are moving more of their economies onto the grid. All of them want the same power, at the same hours.

> **Hover: little slack** · *A system with little slack* · tag: Reported
> In 2026 a conflict at the Strait of Hormuz cut off Gulf oil and LNG that had no other route to market, and twenty-five countries announced new plans to electrify. August was the hottest month on record. Electricity demand has grown 3.3% a year since 2019, faster than the economy (2.9%) and twice as fast as total energy use (1.5%). It was about 28,600 TWh in 2025, and the IEA expects it to rise by more than 10,000 TWh over the next decade, an increase of more than a third.
> Source: IEA, World Energy Outlook 2026; Electricity Mid-Year Update 2026; research synthesis (Nov 2026).

It is tempting to wave this away, because data centres still use under 2% of the world's electricity. We think that is the wrong number to look at. Energy can be scarce in three ways. The resource can be running out. There can be enough of it, in the wrong places. Or there can be enough that cannot be produced in the form, at the hour and at the pace that demand asks for. The world's reserves will not be exhausted this decade, but it still gets ==about 86% of its energy from fossil fuels== that travel through places like ==Hormuz==. The other two kinds of scarcity are already here, and almost all the growth in demand is heading into them.

> **Hover: about 86% of its energy from fossil fuels** · *Primary energy is still fossil* · tag: Reported
> Total energy supply passed 600 EJ in 2025, up 1.7%. Oil (201 EJ), coal (166 EJ) and gas (~151 EJ) together supply about 86% of it, and fossil fuels supplied about 60% of the year's growth. Electricity is the part that has turned; transport, industry and heat have not.
> Source: Energy Institute, Statistical Review of World Energy 2026; IEA.

> **Hover: Hormuz** · *The Hormuz disruption* · tag: Reported
> The 2026 conflict disrupted Gulf oil and LNG, which has no bypass route; about 90% of the LNG that passes Hormuz went to Asia. Twenty-five countries announced new electrification policies after February 2026. For compute, it made physical security a first-order siting risk in the Gulf.
> Source: IEA, World Energy Outlook 2026.

Our claim is that energy is becoming a scarce resource, and will stay one into the 2030s. What runs short first is ==firm megawatts==, delivered at the ==grid nodes== where they are needed, by the date they are needed. AI did not create that scarcity, but it is arriving fast and with a great deal of money. Until about 2029 the scarcity will set the price of compute. It already reaches people who have never used a language model, through their electricity bills and through coal and gas plants kept running past retirement.

> **Hover: firm megawatts** · *Firm megawatts* · tag: Definition
> Power a grid can count on at the hour of peak demand, every day. A data centre needs firm supply: a solar farm that makes 100 MW at noon is not 100 MW of firm capacity at 7 pm unless storage carries it. Terawatt-hours measure energy over a year. Megawatts measure power at an instant. AI is short of the second.

> **Hover: grid nodes** · *Grid node* · tag: Definition
> A place where load connects to the grid: a substation, a transmission zone, a capacity market. Power cannot move freely between nodes, because transmission lines are limited and take about a decade to build. Spare capacity in one region does nothing for a shortage in another.

We first made this argument in February. This version rebuilds it on data current to November 2026, corrects what we got wrong, and follows the constraint from the grid up through the AI stack to the price of a token. In brief:

1. **AI's small share of energy is the wrong comfort.** Data centres are heading to ==about 3% of world electricity by 2030==, but that figure says nothing about where, when or how fast the energy can be delivered, or about everything else that needs it.
2. **The energy is in the wrong places.** Electricity cannot move freely between regions. Data centres already use a quarter of Virginia's electricity and 23% of Ireland's, and the countries with spare power are not the ones with the chips.
3. **Production cannot follow demand.** It cannot at the peak hour: the largest US grid's capacity auctions ==cleared at the cap and still fell short==. And it cannot at the pace AI is building: gas turbines are ==sold out to about 2029==, and a large transformer takes ==about 2.5 years== to arrive.
4. **People outside AI are already paying.** About ==$6.2B of the $16.4B== cost of one of those auctions came from data centres that did not yet exist, and it flows through to household bills.
5. **Capital is running ahead of power.** Big-four capex roughly ==doubles to ~$730B in 2026==, but announced gigawatt campuses are running at ==11–69% of their headline size==.
6. **Scarcity, not electricity, sets the price of compute.** Power is about ==10% of a data centre's total cost== and 3–5% of a GPU-hour. The price of a GPU-hour is ==set by scarcity==.

> **Hover: about 3% of world electricity by 2030** · *The IEA's base case* · tag: Projection
> Global data-centre use roughly doubles to ~950 TWh by 2030 and reaches ~1,200 TWh by 2035, within a range of 700–1,700 TWh. Even doubled, that is about 3% of world demand. Gartner puts 2026 at 565 TWh, close to the high-AI path.
> *Mini chart:* same as "485 TWh" (share of world electricity: 1.5%, 1.7%, 2.8%, 3.1%).
> Source: IEA, Energy and AI; World Energy Outlook 2026.

> **Hover: cleared at the cap and still fell short** · same note as "cleared at its legal cap three auctions running" (At the cap, and still short).

> **Hover: sold out to about 2029** · *Gas turbines are sold out* · tag: Reported
> GE Vernova holds 122 GW of backlog and slot reservations and is sold out through 2028. Siemens Energy holds 69 GW and Mitsubishi Power 35 GW. GE plans to raise output from ~20 GW to 30 GW a year by 2030. Even if no new orders arrived, its book would clear only around 2030.
> *Mini chart, gas-turbine order backlog, Q3 2026, GW:* GE Vernova 122 · Siemens Energy 69 · Mitsubishi Power 35.
> Source: GE Vernova Q2 and Q3 2026 filings; company disclosures.

> **Hover: about 2.5 years** · *Transformer lead times* · tag: Reported
> Large power transformers take ~128 weeks to arrive. Generator step-up units, which connect a power plant to the grid, take ~144. The US ran a ~30% supply deficit in 2025, expected to narrow to ~5% by 2030. About 80% of US units are imported.
> Source: Wood Mackenzie lead-time surveys.

> **Hover: $6.2B of the $16.4B** · *Who pays* · tag: Reported
> The Market Monitor attributes ~$6.2B of the December 2025 auction's $16.4B cost to forecast data centres that did not yet exist. Data centres added ~$9.95/MWh (9.8%) to PJM wholesale costs in January–September 2026, and New Jersey bills rose ~20% in 2025. Nationally, one study attributes only ~4% of 2020–25 residential price increases to data centres. The effect is local.
> Source: PJM Independent Market Monitor; EIA.

> **Hover: doubles to ~$730B in 2026** · *Hyperscaler capex* · tag: Reported
> The big four spent ~$376B in 2025 and guide to ~$730B in 2026. Amazon goes from $132B to ~$220B, Alphabet from $91B to ~$200B and Meta from $72B to ~$140B. Microsoft's 2026 figure includes finance leases. Capex at five tech firms now exceeds global oil and gas upstream investment. S&P models ~$1.3T for six firms in 2027.
> *Mini chart, 2026 capex guidance, $B:* Amazon ~220 · Alphabet ~200 · Microsoft ~170 · Meta ~140.
> Source: Company guidance after Q3 2026 earnings, via secondary aggregators.

> **Hover: 11–69% of their headline size** · *Announced against running* · tag: Reported
> By late 2026, Stargate Abilene ran 0.82 of its announced 1.2 GW (69%), xAI's Colossus 2 0.95 of 1.5 GW (63%), AWS Project Rainier ~0.97 of 2.25 GW (43%), and OpenAI's Stargate sites ~1 of 9 GW (11%).
> Source: Epoch AI estimates (Nov 2026).

> **Hover: 10% of a data centre's total cost** · *Electricity's share of total cost* · tag: Derived
> A 1 MW IT load uses ~10,500 MWh a year at a PUE of 1.2. Against $8M a year of annualised capital, electricity is 5% of total cost at $40/MWh, 9.5% at $80, 13.6% at $120 and 17.4% at $160. In a GPU-hour, electricity alone is about 3–5% of the price.
> Source: Derived from 1 MW IT, PUE 1.2 and $8M per MW-year of annualised capital.

> **Hover: set by scarcity** · *The scarcity premium* · tag: Reported
> One published breakdown of a $3.99 H100-hour: energy and facility $0.33 (8%), hardware amortisation $1.12 (28%), and a scarcity premium of $2.54 (64%), the price of energised capacity being short.
> Source: Published cost decomposition (secondary, 2026).

> ### Aside: What we got wrong in February
>
> - We set ==500 MW of off-grid clean power against 120–220 GW of demand==. That compared a niche source of supply with total demand, most of which the grid will serve. The real gaps are smaller and local, and they are measured in years of waiting.
> - We wrote that PJM capacity prices rose 833% in a year, to $329.17. The 833% jump was to $269.92, for 2025/26. The $329.17 price came a year later, at the cap.
> - We said efficiency never reduces total energy use. That was too strong. Energy per AI task falls about tenfold a year, and so far demand has grown faster. That is an observation about the last few years, not a law.
> - We described the shortage as one of energy in general. It is more specific than that: firm capacity, at a node, by a date.

> **Hover: 500 MW of off-grid clean power against 120–220 GW of demand** · *The February comparison* · tag: Correction
> About 500 MW was our count of off-grid clean power flowing to AI data centres. 120–220 GW was total projected demand for 2030, much of it pipeline. Setting one against the other ignored the grid, which serves most of that demand. The real gaps are local: PJM may be 5–20 GW short in 2027–2030.

---

## A small share of a tightening system

The usual objection is that AI is a small load, and today it is.

Every data centre on earth, for every purpose, used ==485 TWh== in 2025, about 1.7% of the world's electricity. The IEA's base case roughly doubles that to ==~950 TWh by 2030==, which is still under 3%. ==Wind and solar added 841 TWh== of generation in 2025 alone, and the world's solar and battery ==factories can build about twice== what was installed that year.

> **Hover: 485 TWh** · *Data-centre electricity, 2025* · tag: Reported
> Data centres used ~415 TWh in 2024 and ~485 TWh in 2025, up 17%. Consumption by AI-focused data centres grew about 50%. The US and China account for about 80% of the growth expected to 2030.
> *Mini chart, data centres' share of world electricity:* 2024 1.5% · 2025 1.7% · 2030 2.8% (IEA base case) · 2035 3.1% (IEA base case).
> Source: IEA, Energy and AI (2025); Key Questions on Energy and AI (2026).

> **Hover: ~950 TWh by 2030** · same note as "about 3% of world electricity by 2030" (The IEA's base case).

> **Hover: Wind and solar added 841 TWh** · *Electricity has already turned* · tag: Reported
> In 2025 wind and solar grew by 841 TWh and met 99% of electricity demand growth. Renewables including hydro (~34%) overtook coal (32.6%) for the first time, and fossil generation was flat. Solar alone added a record 636 TWh. Total primary energy is still ~86% fossil, mainly because of transport, industry and heat.
> *Mini chart, share of world electricity generation, 2025, %:* Coal 32.6 · Natural gas 22 · Hydro 14 · Solar 9.5 · Nuclear 9 · Wind 8 · Oil 2.5 (grey = fossil, blue = hydro and nuclear, teal = wind and solar).
> Source: Ember, Global Electricity Review 2026; Energy Institute.

> **Hover: factories can build about twice** · *Solar and batteries are not sold out* · tag: Reported
> Solar additions hit 664 GW in 2025. Storage reached 112 GW / 307 GWh, up 48%, with 158 GW / 459 GWh forecast for 2026. Global PV and battery manufacturing capacity is about twice 2025 deployment.
> Source: BloombergNEF; SolarPower Europe; research synthesis.

Three things make those numbers less comforting than they look.

The first is that AI is one claim among several, and all of them are growing. Over the next decade ==space cooling== adds more than twice as much demand as data centres do. The oil shock is pushing transport and heating onto the grid. About 720 million people still have no electricity at all. AI is not asking for a share of a fixed supply. It is competing with everything else that is arriving at the same time.

> **Hover: space cooling** · *Cooling outgrows AI* · tag: Projection
> Space cooling adds ~1,700 TWh of demand by 2035, or 2,400 TWh in a heatwave case. Data centres add ~715 TWh in the base case and ~1,215 TWh in the high case. Globally, data centres are about 10% of electricity growth to 2030. Fewer than 20% of exposed households in emerging economies outside China own an air conditioner.
> *Mini chart, added electricity demand 2025–2035, TWh:* Cooling, heatwave case +2,400 · Cooling +1,700 · Data centres, high +1,215 · Data centres, base +715.
> Source: IEA, World Energy Outlook 2026; Energy and AI.

The second is that nobody knows how large AI's own claim will be. The IEA's range for data centres in 2035 runs from 700 to 1,700 TWh. Energy per AI task falls about tenfold a year, and total consumption has risen anyway.

The third is what the totals are made of. The world's energy as a whole is still about 86% fossil, and fossil fuels supplied most of the growth in 2025. In 2026 one closed strait was enough to cause a global supply shock. The reserves were not exhausted. They were out of reach, which for the countries that depended on them came to the same thing.

So a small global share is a poor guide. Energy is not consumed as a yearly total across the whole planet. It has to be in a particular place, at a particular hour, and it has to be built before it can be used. On each of those counts it is already scarce.

## It is in the wrong places

The first real scarcity is distribution.

Energy has always been unevenly spread, and so are the means of moving it. The Hormuz crisis was scarcity of this kind: about 90% of the LNG that passes through the strait was bound for Asia, and there was no other way to send it. Electricity is harder to move than gas. It travels only over transmission lines, which are limited and take about a decade to permit and build, and the IEA estimates the world needs 25 million km of new ==transmission== within ten years. Until those lines exist, electricity is abundant or scarce one grid node at a time, and spare capacity in one region does nothing for a shortage in another.

> **Hover: transmission** · *Transmission* · tag: Projection
> The IEA estimates the world needs at least 25 million km of new lines and 15 million km of upgrades within ten years. A new line takes about a decade to permit and build, so this binds into the 2030s.
> Source: IEA.

AI is being built at very few nodes. Data centres are under 2% of the world's electricity, but they already use ==about a quarter of Virginia's electricity== and ==23% of Ireland's==. Ireland now limits new connections, as the Netherlands and Singapore did before it. In Texas, ==requests to connect large loads== add up to nearly five times the highest demand the grid has ever met.

> **Hover: about a quarter of Virginia's electricity** · *Northern Virginia* · tag: Reported
> Data centres use about 25% of Virginia's electricity and could reach 39–57% by 2030. Virginia's residential power price rose 13% in 2026, and PJM's capacity price is up ~11× since 2024/25.
> Source: EPRI, Powering Intelligence 2026.

> **Hover: 23% of Ireland's** · *Ireland* · tag: Reported
> Data centres took 23% of Ireland's metered electricity in 2025, up from 5% in 2015. New connections face de facto limits. The Netherlands and Singapore imposed early moratoria or connection limits too.
> Source: Research synthesis (Nov 2026).

> **Hover: requests to connect large loads** · *ERCOT's large-load queue* · tag: Reported
> ERCOT reported more than 438 GW of large-load requests on 18 June 2026, nearly 89% of them from data centres, and 198 GW arrived in the first quarter alone. The grid's record peak is 91,155 MW, set on 22 July 2026. About 9.5 GW of large load is approved to energise. Most of the queue is speculative: observed load has run at about half of requested load.
> Source: ERCOT (18 June 2026); Utility Dive; ERCOT testimony to the Texas Senate (29 July 2026).

> **Figure 1: Data centres' share of electricity depends on where you measure it** · tag: Reported
>
> - **Type:** horizontal bar chart, one row per scale. A solid blue bar shows the 2025 share; a thin light-blue range bar beneath it shows the 2030 projection (a dot when it's a single value).
> - **Interaction:** hover or keyboard-focus a row to show its detail in the readout line below the chart.
> - **Axis:** 0–60% of electricity.
> - **Data:**
>
>   | Scale | 2025 | 2030 projection | Readout on hover |
>   |---|---|---|---|
>   | World | 1.7% | 2.8% | ~485 TWh in 2025; IEA base case ~950 TWh (~2.8%) by 2030. |
>   | China | 1.6% | — | Computing centres ~170 TWh; power-rich, constrained by chips and HBM. |
>   | United States | 5.9% | 9–17% | ~5.9% in 2025 (BNEF); EPRI projects 9–17% by 2030. |
>   | Ireland | 23% | — | 23% of metered electricity, up from 5% in 2015; connections limited. |
>   | Virginia | 25% | 39–57% | ~25% (EPRI), possibly 39–57% by 2030; residential prices +13% in 2026. |
>
> - **Default readout:** "Under 2% of the world's electricity, and about a quarter of Virginia's."
> - **Source:** IEA; BNEF; EPRI Powering Intelligence 2026; national metered data, via the research synthesis (Nov 2026).
> - **Data table** toggle ("Show the data").

Both scales are true at once, and much of the confusion about AI and energy comes from borrowing a number from one to make a claim about the other.

The mismatch holds between countries too. ==China== added about 540 GW of generating capacity in 2025, and its constraint is advanced chips. The United States has the chips, the capital and the frontier labs, and is short of energised megawatts. The ==Gulf== has cheap gas and capital and, since this year, a security premium. ==India== is the cheapest major market to build in. Power is plentiful where chips are restricted, and tight where the chips are.

> **Hover: China** · *China: power-rich, chip-poor* · tag: Reported
> China installed ~380 GW of solar in 2025, about 57% of the world's, and added ~540 GW of capacity, more than 80% of it renewable. Hub data centres pay ~$0.055/kWh, and power in the western provinces is ~40% cheaper under the "East Data, West Computing" programme. Its binding constraint is advanced chips and HBM, under US export controls.
> Source: Research synthesis (Nov 2026); IEA.

> **Hover: Gulf** · *The Gulf* · tag: Reported
> The UAE and Saudi Arabia offer cheap gas, land and sovereign capital: MGX raised close to $50B in June 2026. The 2026 Hormuz conflict and attacks on infrastructure add a physical and political risk premium. That points to regional and sovereign workloads rather than a global backstop.
> Source: Research synthesis (Nov 2026).

> **Hover: India** · *India* · tag: Reported
> Shell and core cost ~$6.5M per MW, the cheapest of any major market. Demand grows ~7% in 2026, and renewables grew 24% in 2025. India is exposed to Hormuz for oil and gas.
> Source: Research synthesis (Nov 2026); JLL.

## Energy is not power

The second real scarcity is the least intuitive. A grid can have plenty of energy over a year and still fall short in a single hour.

Terawatt-hours measure energy over a year. Megawatts measure power at an instant. A data centre needs its power every hour of every day, so what it asks of the grid is capacity that can be counted on at the hour of peak demand. A solar farm that makes 100 MW at noon is not 100 MW of firm capacity at 7 pm unless storage carries it. So the fastest-growing source of energy, the one that is not sold out, does not by itself produce the thing AI is short of.

That certainty is what a ==capacity auction== buys. PJM, the largest grid operator in the United States, runs the grid from Illinois to Virginia and pays generators in advance to be available at peak. Capacity cleared at $28.92 per megawatt-day for 2024/25 and $269.92 the year after, about nine times as much. Then it reached the cap and stayed there. The last two auctions ==cleared at the cap and still fell 6.6 GW and 6.8 GW short== of the reliability target. PJM has energy for most hours of the year. It could not buy enough certainty for the worst ones.

> **Hover: capacity auction** · *Capacity auction* · tag: Definition
> PJM pays power plants in advance to be available at times of peak demand. The price is set in dollars per megawatt-day, and its cost flows through to customers' bills. A clearing price at the cap means buyers would have paid more. In the last two auctions, even the cap did not buy enough capacity to meet the reliability target.
> *Mini chart:* PJM clearing prices (as under "cleared at the cap and still fell short").

> **Hover: cleared at the cap and still fell 6.6 GW and 6.8 GW short** · same note as "cleared at the cap and still fell short" (At the cap, and still short).

## Supply cannot keep pace

The last part of the mismatch is pace. Demand for AI power moves at the speed of chips and capital. Supply moves at the speed of heavy industry.

ERCOT, which runs most of the Texas grid, shows the gap. In the first quarter of 2026 alone, 198 GW of large loads asked to connect. In the two years before, Texas connected about 23 GW of new generation. By June the queue held ==more than 438 GW of large loads==, with about 9.5 GW approved to energise. Most of that queue is speculative. Even so, Texas has changed the terms of entry: since January, new large loads must accept ==mandatory curtailment== in grid emergencies.

> **Hover: more than 438 GW of large loads** · same note as "requests to connect large loads" (ERCOT's large-load queue).

> **Hover: mandatory curtailment** · *Texas SB6* · tag: Reported
> Since January 2026, new large loads must accept mandatory curtailment in grid emergencies, meet disclosure rules and post ~$50,000 per MW of financial security. Ride-through rules, which keep loads connected through grid faults, apply from August 2026.
> Source: Texas SB6; ERCOT.

> ### Sub-post: grid-interconnection-ai-loads
> Connecting to the grid is now a question of behaviour as much as of megawatts, and in 2026 its rules changed faster than its engineering. A connecting data centre has to do three things: stay online through a normal fault, never drop more load at once than the grid can absorb, and keep its power swings out of the grid's resonant frequencies. In July about 3,800 MW of data-centre load left Northern Virginia's grid after a fault that cleared normally, the largest such loss in PJM's history. Texas now studies large loads in batches, and ERCOT limits how much can be lost at once to 2,720 MW. What is still missing is a validated model of how this load behaves, and studies that run automatically.

> **Figure 2: Two grids where the crunch is already visible** · tag: Reported
>
> - **Type:** two views behind a tab control: **PJM capacity price** | **ERCOT connection requests**.
> - **PJM view:** column chart of auction clearing price ($/MW-day) by delivery year; y-axis $0–$500. Ember columns cleared at the cap or collar; blue columns cleared below it. The last two columns carry "6.6 GW short" and "6.8 GW short" labels.
>   - Toggle **Show uncapped estimate:** adds a dashed outline column for 2027/28 at $529.80, labelled "$529.80 uncapped".
>
>   | Delivery year | $/MW-day | At cap | Shortfall | Readout on hover |
>   |---|---|---|---|---|
>   | 2024/25 | 28.92 | No | — | Below the cap. |
>   | 2025/26 | 269.92 | No | — | About nine times the year before. |
>   | 2026/27 | 329.17 | Yes | — | At the cap or collar. |
>   | 2027/28 | 333.44 | Yes | 6.6 GW | 6,623 MW short; uncapped simulation $529.80. |
>   | 2028/29 | 325.00 | Yes | 6.8 GW | 6,831 MW short; cap extended for two more auctions. |
>
> - **PJM default readout:** "The last two auctions cleared at the cap and still fell short of the reliability target."
> - **ERCOT view:** horizontal bars in GW, axis 0–500.
>
>   | Measure | When | GW | Colour | Readout on hover |
>   |---|---|---|---|---|
>   | Large-load requests | June 2026 | 438 | ember | nearly 89% data centres; 198 GW arrived in Q1 2026 alone. |
>   | Record peak demand | 22 July 2026 | 91.2 | grey | 91,155 MW, the Texas grid's all-time peak. |
>   | New generation | synced 2024–25 | 23 | teal | ~23 GW connected over two years. |
>   | Approved to energise | Sept 2026 | 9.5 | blue | About 2% of what has been requested. |
>
> - **ERCOT default readout:** "Requests are nearly five times the grid's record peak; about 2% are approved to energise."
> - **Sources:** PJM Base Residual Auction results; PJM Independent Market Monitor / ERCOT testimony to the Texas Senate (29 July 2026); ERCOT.

In most markets, a price at the cap would bring new supply within a year or two. Here it can't, and generating technology is not the reason. Anything new, firm or not, has to stand in three lines.

The first line is for permission. US ==interconnection queues== hold 2,061 GW of generation and storage waiting for grid studies, and the median wait is over five years. Of the projects that applied between 2000 and 2020, 13% were built.

> **Hover: interconnection queues** · *Interconnection queues* · tag: Reported
> Before a power plant connects, the grid operator studies what upgrades it needs, and projects wait in a queue for those studies. US queues hold 2,061 GW: 1,312 GW of generation and 749 GW of storage. Only 13% of requests made from 2000 to 2020 reached commercial operation. The median wait is over five years.
> Source: Lawrence Berkeley National Laboratory, Queued Up (2026 edition).

The second is for a turbine. Gas is the near-term American answer, and the three companies that make large turbines hold ==~226 GW of orders==. GE Vernova's book alone is about six years of its current output.

> **Hover: ~226 GW of orders** · same note as "sold out to about 2029" (Gas turbines are sold out).

The third is for a transformer. A large power transformer takes ==~128 weeks== to arrive, and about 80% of the units installed in the US are imported. Behind the equipment are materials: ==copper== at record prices, and refining of ==19 of 20 strategic energy minerals== dominated by China.

> **Hover: ~128 weeks** · same note as "about 2.5 years" (Transformer lead times).

> **Hover: copper** · *Copper* · tag: Reported
> Prices set records above $13,000 a tonne in 2026. Whether the near-term market is in surplus or deficit is disputed; S&P sees a 10 Mt structural deficit by 2040.
> Source: S&P Global; ICSG.

> **Hover: 19 of 20 strategic energy minerals** · *Mineral processing* · tag: Reported
> China dominates refining of 19 of 20 strategic energy minerals, and more than half of them are under export controls. That is a geopolitical risk that can bind at any time.
> Source: IEA.

> ### Sub-post: transformers-power-electronics
> For the largest units, the wait for a transformer is getting longer. The 128-week figure is a survey average from mid-2025, and in 2026 individual analysts cited waits of up to four and five years. The US has one mill for the core steel. The way out most often proposed is a solid-state transformer built on silicon carbide. It fits data-centre DC power well, but the only independently witnessed megawatt test ran for three days, below full power. NVIDIA's 800-volt racks arrive in 2027 on conventional rectifiers.

Nuclear arrives late. ==Nuclear restarts== are the only nuclear that helps before 2030, and the first of them, the former Three Mile Island unit, may itself wait on transmission upgrades. Small modular reactors are a story for 2030–2035.

> **Hover: Nuclear restarts** · *Restarts first, reactors later* · tag: Projection
> Crane (formerly Three Mile Island 1, 835 MW, for Microsoft) targets 2027, though PJM transmission upgrades could delay full delivery to 2030. Duane Arnold (Google) targets early 2029. Of ~45 GW of conditional data-centre agreements for small modular reactors, only Kairos's 50 MW Hermes 2 is under construction. TerraPower and Meta target 690 MW by 2032; Kairos and Google, 500 MW by 2035.
> Source: Company statements; research synthesis.

So the scarcity is real. Too little energy reaches the places where demand is growing, too little of that is firm at the peak hour, and adding more takes years. On current trends the gap widens before it narrows.

## Who pays first

A scarcity that prices cannot clear gets rationed, and the first to pay are not the companies building AI.

A capacity price is a bill, and everyone on the grid shares it. PJM's December 2025 auction cost $16.4B, and the grid's independent market monitor attributes ==about $6.2B== of that to data centres that were forecast but did not yet exist. In Virginia, where data centres use a quarter of the electricity, residential prices rose 13% this year. The effect is as local as the shortage: across the US, one study attributes only about 4% of the rise in residential prices between 2020 and 2025 to data centres.

> **Hover: about $6.2B** · same note as "$6.2B of the $16.4B" (Who pays).

The same megawatts are wanted elsewhere. Firm capacity at the evening peak is what air conditioning needs, and fewer than one in five of the heat-exposed households in emerging economies outside China owns an air conditioner today. ==Cooling== is the larger source of new demand. AI is the buyer with the larger budget: five technology companies now ==invest more than the oil and gas industry== spends worldwide on finding and producing fuel.

> **Hover: Cooling** · same note as "space cooling" (Cooling outgrows AI).
> **Hover: invest more than the oil and gas industry** · same note as "doubles to ~$730B in 2026" (Hyperscaler capex).

The quickest sources of firm power are also the oldest. Coal and gas plants are being kept open past retirement under emergency orders, and turbines installed at a data centre today are ==a 20–30 year commitment to gas==. The IEA expects data-centre emissions to roughly double by 2035, to ==about 2% of power-sector emissions==. The share is small. The lock-in is the larger cost.

> **Hover: a 20–30 year commitment to gas** · *Gas is the near-term answer* · tag: Reported
> Turbine orders rose ~70% in 2025, and active gas requests in US interconnection queues rose 86% to 253 GW. Gas adds ~175 TWh of data-centre supply by 2030. The cost is lock-in: turbines built behind the meter commit capacity to 20–30 years of operation. US coal use also rose 10% in 2025, as gas prices rose ~50%.
> Source: Research synthesis (Nov 2026); IEA.

> **Hover: about 2% of power-sector emissions** · *Emissions and lock-in* · tag: Projection
> The IEA expects data-centre emissions to roughly double to ~350 Mt CO₂ by 2035, about 2% of power-sector emissions. Offsetting this, data-centre renewable power purchases grew about tenfold from 2021 to 2025 (~1.5 TWh to ~15 TWh), nuclear restarts are under way, and China requires 80% green power for new hub data centres.
> Source: IEA; research synthesis (Nov 2026), Sec. 6.4.

## From joule to token

Power delivery is the slowest link in a longer chain. Turning energy into tokens runs through primary energy, generation, the grid, the facility, chips and capital. Each layer has its own lead time, and the slowest sets the pace for the rest.

> **Figure 3: When each layer of the stack binds, and when it eases** · tag: Projection
>
> - **Type:** timeline (Gantt) from 2026 to 2035. One row per layer, physical at the top, financial at the bottom. An ember bar marks when the layer binds; a light-blue bar continues it while it eases. A dashed vertical line marks "today" (November 2026).
> - **Interaction:** hover or focus a row to read the constraint.
> - **Data:**
>
>   | Layer | Binds | Eases | Readout on hover |
>   |---|---|---|---|
>   | Primary energy | — | — | Not binding for AI. 2026 brought an oil and gas shock; an LNG glut is possible after it. |
>   | Firm generation | 2026–mid 2029 | mid 2029–2031 | Gas-turbine slots, nuclear timelines, deferred coal retirements. |
>   | Grid and transformers | 2026–2030 | 2030–2031 | Queues with a >5-year median wait; transformers ~2.5–3 years. Flexible connections ease it in part. |
>   | Transmission | 2026–2033 | 2033–2035 | ≥25 million km of new lines and 15 million km of upgrades needed globally within ten years. |
>   | Facility | 2026–2028 | 2028–2029 | Liquid cooling, 800 VDC, construction labour, $11–20M per MW. |
>   | Chips and memory | 2026–2028 | 2028–mid 2028 | HBM shortage, advanced packaging, export controls. |
>   | Capital | spring 2026–2028 | 2028–2029 | Neocloud credit spreads, hyperscaler free cash flow; easing depends on AI revenue. |
>   | GPU-hour price | 2026–2028 | 2028–2029 | Scarcity premium ~50–65% of price until energised capacity catches up. |
>
> - **Default readout:** "Chips and facilities ease around 2028. The grid binds to 2030 and transmission into the 2030s."
> - **Caption:** Indicative timing, from primary energy at the top to the price of compute at the bottom.
> - **Source:** Research synthesis (Nov 2026), Sec. 1 and 6.1.

Read from the top, the figure shows where the constraint sits. Primary energy does not bind at all. Firm generation binds until about 2029, the grid until 2030, and ==transmission== into the 2030s.

> **Hover: transmission** · same note as "transmission" above (Transmission).

Read from the bottom, it shows who is waiting. Chips and memory are tight now and ease around 2028, as the ==HBM shortage== clears. Facilities ease as ==liquid cooling and 800-volt DC power== become standard. The layers nearest the model ease first, and the layers nearest the ground ease last.

> **Hover: HBM shortage** · *Memory is the tightest chip input* · tag: Reported
> High-bandwidth memory (HBM), the stacked DRAM beside each GPU, is expected to stay short through at least the end of 2027. Advanced packaging and export controls also bind until about 2028.
> Source: Research synthesis (Nov 2026).

> **Hover: liquid cooling and 800-volt DC power** · *Racks heading to a megawatt* · tag: Reported
> A GB200 NVL72 rack draws ~120 kW and a GB300 ~135 kW; Vera Rubin NVL72 is ~187–227 kW. Kyber (Rubin Ultra) was shown at 600 kW and has reportedly slipped to 2028. NVIDIA is moving to 800 VDC distribution to support 1 MW racks from 2027. AI server power density rose 11× from 2020 to 2025, which forces direct-to-chip liquid cooling.
> *Mini chart, power per rack, kW:* GB200 NVL72 120 · GB300 NVL72 135 · Vera Rubin NVL72 187–227 · Kyber / Rubin Ultra 600 · 800 VDC target 1,000.
> Source: NVIDIA technical blog (800 VDC architecture); SemiAnalysis; IEA.

The dependence runs both ways. Racks that draw 120–135 kW today are headed toward a megawatt each, so every chip generation asks more of the substation behind it. The workload reaches the grid too: in synchronous training thousands of GPUs draw power in lockstep, and a site's load can swing by ==tens of megawatts, up to a few times a second==. Load also leaves all at once. Northern Virginia lost about 1,500 MW of data-centre load in July 2024 and again in February 2025, and in May 2026 NERC, North America's grid reliability authority, issued a ==Level 3 alert==. Two months later the same area lost about 3,800 MW. How a model is trained has become a question for grid engineers.

> **Hover: tens of megawatts, up to a few times a second** · *Load swings* · tag: Reported
> In synchronous training, thousands of GPUs draw power in lockstep, so a site's power alternates between near-peak compute and near-idle communication. Production telemetry from Microsoft, OpenAI and NVIDIA puts the swings at tens of megawatts per site, with most of the energy at 0.2 to 3 Hz. The IEA expects 20–25 GW of batteries inside data centres by 2030 to buffer it, and NVIDIA's GB300 racks add power smoothing in hardware.
> Source: Choukse et al. (2025); NERC; IEA; NVIDIA.

> **Hover: Level 3 alert** · *The Level 3 alert* · tag: Reported
> NERC found the industry generally lacked adequate processes for large computational loads. It issued the alert, its highest category, on 4 May 2026. Dominion's zone in Northern Virginia had lost about 1,500 MW twice, on 10 July 2024 and 17 February 2025, as data centres switched to backup power together. On 22 July 2026 it lost about 3,800 MW after a fault that cleared normally, the largest such event in PJM's history.
> Source: NERC Level 3 alert on computational loads; PJM; Dominion.

> ### Sub-post: stability-certificates-ai-loads
> Swings like these can excite oscillations in the grid itself. In one simulated US planning case, a 50 MW oscillation swung the flow on a transmission line by about 185 MW and, after one more outage, tripped a generator. Today the only check is case-by-case simulation, which can miss the worst case. A stability certificate would prove that the grid holds across a whole range of disturbances. The largest one formally verified for a power system covers 15 buses, and none yet includes a data-centre load.

## Pipeline is not load

Money is not what's short. The four largest hyperscalers roughly ==double their capex in 2026==. What's short is energised capacity, and forecasts that count pipeline as load hide how short it is. A queue position is a right to connect, not consumption. An announcement is not a building.

> **Hover: double their capex in 2026** · same note as "doubles to ~$730B in 2026" (Hyperscaler capex).

> **Figure 4: Announced is not energised** · tag: Reported
>
> - **Type:** two views behind a tab control: **Gigawatt campuses** | **Forecast drift**.
> - **Campuses view:** paired horizontal bars per campus; light blue = announced, blue = running in late 2026, labelled with the share. Axis 0–10 GW.
>
>   | Campus | Announced GW | Running GW | Share | Readout on hover |
>   |---|---|---|---|---|
>   | Stargate Abilene | 1.2 | 0.82 | 69% | Arrived on time by using on-site gas. |
>   | xAI Colossus 2 | 1.5 | 0.95 | 63% | Also leaned on on-site turbines. |
>   | AWS Project Rainier | 2.25 | 0.97 | 43% | Midpoint of a 0.91–1.04 GW estimate. |
>   | OpenAI Stargate, all US | 9 | 1.0 | 11% | 9 GW announced across US sites. |
>
> - **Campuses default readout:** "Announced gigawatts arrive at 30–50% of their stated scale on the stated date."
> - **Forecast view:** columns showing BloombergNEF's forecast of 2035 US data-centre capacity by publication date, with a dashed ember line at BNEF's own installed base case (53 GW).
>
>   | Published | 2035 US capacity, GW |
>   |---|---|
>   | Apr 2025 | 78 |
>   | Dec 2025 | 106 |
>   | Jul 2026 | 194 (counts pipeline) |
>   | Installed base case (2026 outlook) | 53 |
>
> - **Forecast default readout:** "The headline forecast rose 2.5× in fifteen months, but it counts pipeline. BNEF's own installed base case for 2035 is 53 GW."
> - **Sources:** Epoch AI estimates (Nov 2026); company statements / BloombergNEF US data-centre outlooks (Apr 2025, Dec 2025, Jul 2026).

Of ==16 GW of US capacity slated for 2026==, about 5 GW was under construction. ==BNEF's forecast== of US data-centre capacity in 2035 rose 2.5× in fifteen months, to 194 GW, while its own base case for what will be installed that year is 53 GW.

> **Hover: 16 GW of US capacity slated for 2026** · *The 2026 build* · tag: Reported
> Of at least 16 GW slated for 2026 across 140 projects, ~5 GW was under construction and 11 GW was still at the announced stage. Close to half of planned 2026 US builds were expected to be delayed or cancelled.
> Source: Sightline Climate.

> **Hover: BNEF's forecast** · *Forecast drift* · tag: Reported
> BNEF's forecast of 2035 US data-centre capacity went from 78 GW (April 2025) to 106 GW (December 2025) to 194 GW (July 2026). The 194 GW counts pipeline; BNEF's installed base case for 2035 is 53 GW.
> Source: BloombergNEF US data-centre outlooks (Apr 2025, Dec 2025, Jul 2026).

Our rule of thumb is that announced gigawatts arrive at 30–50% of their stated scale on the stated date, and the rest slips 12–24 months. The two campuses that came closest to schedule, Abilene and Colossus 2, did it by ==generating their own power on site== with gas.

> **Hover: generating their own power on site** · *Behind the meter* · tag: Definition
> Generation built on site that serves the load directly instead of through the grid. Stargate Abilene runs 360 MW on site plus 900 MW for Microsoft, xAI's Colossus 2 runs its own turbines, and a 7.65 GW plant is permitted for an Amazon campus in Texas. It costs more per MWh than grid power. It arrives years sooner.
> Source: Company statements; research synthesis.

That gives a working range for 2030 of ==900–1,100 TWh== of global data-centre demand, with the US adding roughly 25–60 GW of real load. The ceiling is set by turbines, transformers and interconnection, not by demand.

> **Hover: 900–1,100 TWh** · *Our working range* · tag: Derived
> About 900–1,100 TWh of global data-centre demand in 2030, with the US adding roughly 25–60 GW of real load. Weighting our three scenarios by probability gives ~960 TWh globally, close to the IEA base case.
> Source: Research synthesis (Nov 2026), Sec. 4.2 and 7.

## Waiting costs more than power

If AI's costs were mostly electricity, developers would wait for cheap power. They are mostly capital, so developers pay for fast power instead.

Take 1 MW of IT load running all year. At a ==PUE== of 1.2 it draws about 10,500 MWh, which at $80/MWh costs $0.84M. Against that sits ==$7–9M of annualised capital==. Electricity is about 10% of the total, so doubling its price raises the total by about 10%.

> **Hover: PUE** · *PUE* · tag: Definition
> Power usage effectiveness: total facility power divided by the power that reaches IT equipment. A PUE of 1.2 means 20% overhead for cooling and power conversion. Google's fleet runs at about 1.09; the industry average is about 1.56.
> Source: Google; Uptime Institute.

> **Hover: $7–9M of annualised capital** · *Annualised capital* · tag: Derived
> Servers written off over ~5 years and the facility over ~15 come to about $7–9M per MW a year. JLL puts shell and core at ~$11.3M per MW in 2026; an AI facility with liquid cooling runs $15–20M+ per MW before the IT.
> Source: JLL; research synthesis (Sec. 5.1 and 5.2).

Delay is the expensive line. A gigawatt of AI capacity ==costs $35–60B all-in==, and while it waits for power that capital earns nothing. Two years of waiting leaves about $16B idle per gigawatt. Power at 2.5 times the grid price for the same two years costs about $4.2B.

> **Hover: costs $35–60B all-in** · *The cost of a gigawatt* · tag: Reported
> Estimates of the all-in cost of 1 GW of AI capacity run from ~$35B (Bernstein) to ~$60B (Nvidia). Nvidia's own share per GW rises from ~$18B for Hopper to ~$25B for Grace Blackwell and ~$40B for Vera Rubin.
> *Mini chart, all-in cost of 1 GW, $B:* Bernstein 35 · Epoch AI 38 · Foxconn 47 · Nvidia 60.
> Source: Bernstein; Epoch AI; Foxconn; Nvidia (Aug 2026).

> **Figure 5: What waiting for the grid costs, against what fast power costs** · tag: Derived
>
> - **Type:** interactive calculator. Four sliders above two horizontal bars on a fixed $0–$50B axis (per GW of IT load).
> - **Sliders (defaults):**
>   - Grid power price: $20–200/MWh (default **$80/MWh**)
>   - Annualised capital: $5–12M per MW-year (default **$8M**)
>   - Price of fast power: 1–5× grid (default **2.5×**)
>   - How much sooner it arrives: 3–48 months (default **24 months**)
> - **Bars:**
>   - *Capital idle while waiting* (ember) = annualised capital × months ÷ 12 → default **$16B**
>   - *Energy bill at the fast-power price* (teal) = premium × annual energy cost × months ÷ 12 → default **$4.2B**
> - **Model:** 1 GW IT × 8,760 h × PUE 1.2 = 10.5 TWh a year; at $80/MWh that is ~$0.84B a year.
> - **Readout (updates live):** "Waiting 2 years leaves $16B of capital idle per GW. Power at 2.5× the grid price for the same 2 years costs $4.2B, so fast power wins by $12B." If fast power costs more, it says so instead.
> - **Live summary line:** "Electricity is **9.5%** of total cost at this price, so doubling the price raises total cost by about that much. Fast power stays cheaper than waiting until it costs about **9.5×** the grid price." (break-even = annualised capital ÷ annual energy cost)
> - **Caption:** Per gigawatt of IT load at a PUE of 1.2. Idle cost assumes the facility and chips are in place while power is pending; if chips are bought later, it is lower.
> - **Data table:**
>
>   | Power price | Annual energy cost per MW | Electricity share of TCO ($8M capital) |
>   |---|---|---|
>   | $40/MWh | $0.42M | 5.0% |
>   | $80/MWh | $0.84M | 9.5% |
>   | $120/MWh | $1.26M | 13.6% |
>   | $160/MWh | $1.68M | 17.4% |
>
> - **Source:** Derived from the research synthesis (Sec. 5.2): 1 MW IT, PUE 1.2, $7–9M per MW-year of annualised capital (servers over ~5 years, facility over ~15).

So developers will pay two to three times more for power that arrives two to three years sooner. That is why ==behind-the-meter gas== is spreading, even though it costs more per megawatt-hour than the grid. It also explains the pressure on everyone else: a buyer who can pay several times the going rate is bidding for the same capacity as households that cannot.

> **Hover: behind-the-meter gas** · same note as "generating their own power on site" (Behind the meter).

> ### Sub-post: salp-letter-5-energy
> Some investors are already trading on this. Situational Awareness LP's November 2026 letter argues that power is a price, not a wall: scarcity raises the price until new supply arrives. So the fund backed the fastest power over the cheapest, buying the fuel-cell maker Bloom Energy and selling Siemens Energy once its turbine slots were gone. The arithmetic holds. Electricity costs about 5¢ per kilowatt-hour, and the compute it runs rents for $1 to $4. Bloom's revenue is up 138% in a year, though its shares have gone from $65 to $345 and back to $142. What is unsettled is whether price works in time. PJM has cleared at its cap three times, and its latest auction still fell 6.8 GW short. And a moratorium, like the one pledged in Texas, is a block rather than a cost.

## A GPU-hour is priced on scarcity

One layer up, the wait becomes the price of compute. GPU rents rose in 2026, for a chip that is no longer the newest. SemiAnalysis's one-year ==H100 index== went from $1.70 an hour in October 2025 to $2.35 in March 2026, and Nebius and Lambda now list H100s at about $4.50. The electricity in each of those hours costs 10 to 13 cents.

> **Hover: H100 index** · *H100 rents* · tag: Reported
> The one-year H100 index rose ~40%, from $1.70/hr (October 2025) to $2.35/hr (March 2026), as reasoning and agentic demand surged. Nebius raised its H100 price to $4.50 on 1 October 2026; Lambda lists $4.59 from 16 November. Hyperscalers charge ~$6.88–12.29.
> Source: SemiAnalysis H100 index; provider rate cards.

> **Figure 6: Scarcity, not electricity, sets the price of a GPU-hour** · tag: Reported
>
> - **Type:** two parts.
>   1. **Top:** a segmented bar splitting one $3.99 H100-hour into three parts, labelled inside where they fit.
>   2. **Bottom:** dot plot of H100 price points ($ per GPU-hour, axis $0–14), with a thin teal band at $0.10–0.13 labelled "electricity ≈ $0.10–0.13". Ranges are drawn as a bar between two dots.
> - **Interaction:** hover or focus a segment or a row for detail.
> - **Segmented bar data:**
>
>   | Part | $ | Share | Colour | Readout |
>   |---|---|---|---|---|
>   | Energy and facility | 0.33 | 8% | teal | Electricity alone is about $0.10–0.13. |
>   | Hardware amortisation | 1.12 | 28% | blue | GPU and server paid off over their life. |
>   | Scarcity premium | 2.54 | 64% | ember | What the market pays because energised capacity is short. |
>
> - **Price-point data:**
>
>   | Price point | $ per H100-hour |
>   |---|---|
>   | 1-year index, Oct 2025 | 1.70 |
>   | 1-year index, Mar 2026 | 2.35 (up ~40% in five months) |
>   | On-demand median, late 2026 | 2.95–3.43 |
>   | Nebius, from 1 Oct 2026 | 4.50 |
>   | Lambda, from 16 Nov 2026 | 4.59 |
>   | Hyperscalers | 6.88–12.29 |
>
> - **Default readout:** "In an example $3.99 H100-hour, almost two-thirds is scarcity premium. Electricity is about a dime."
> - **Caption:** Top: one published decomposition of a $3.99 H100-hour. Bottom: H100 price points in 2025–26, in dollars per GPU-hour; the green band is the electricity cost.
> - **Source:** Published cost decomposition (secondary, 2026); SemiAnalysis H100 index; provider rate cards.

In one published breakdown of a $3.99 H100-hour, energy and the facility account for 33 cents and the hardware for $1.12. The remaining $2.54, almost two-thirds of the price, is ==scarcity==: what the market pays because energised capacity is short.

> **Hover: scarcity** · same note as "set by scarcity" (The scarcity premium).

The cost of a token keeps falling anyway. New hardware and better algorithms cut ==energy per task about tenfold a year==, and a B200 is often ==cheaper per token== than an H100 despite its higher hourly rate. But reasoning and agentic workloads use ==100–1,000× more tokens per task==, and so far that effect is winning. AI-focused data centres used about 50% more electricity in 2025 than in 2024.

> **Hover: energy per task about tenfold a year** · *Energy per task* · tag: Reported
> Each hardware generation (H100 to B200 to Rubin), together with algorithmic gains, cuts the energy per AI task by roughly an order of magnitude a year.
> Source: IEA; research synthesis.

> **Hover: cheaper per token** · *Cheapest per token* · tag: Reported
> A B200 rents for ~$3.70–8.50 an hour but delivers ~2.3–4× the throughput of an H100, so it is often the cheapest per token. Portability across H100, B200, TPU and Trainium pays.
> Source: Research synthesis (Nov 2026).

> **Hover: 100–1,000× more tokens per task** · *The Jevons paradox* · tag: Definition
> When efficiency makes something cheaper, total use can grow faster than efficiency improves. Reasoning, agentic and video workloads use hundreds or thousands of times more energy per query than simple text generation. So far demand is winning: AI-focused data-centre consumption grew ~50% in 2025.
> Source: IEA; research synthesis.

## What the crunch looks like

Between 2027 and 2030, data-centre demand in PJM and parts of the West is likely to exceed deliverable firm supply by roughly ==5–20 GW==. That probably does not mean widespread blackouts. It means rationing by other means: capacity prices pinned at their caps, ==non-firm connections== and curtailment for new large loads, energisation dates that slip, and old plants held open. NERC rates ==13 of 23 North American areas== at elevated or high risk through 2030, and frames that as an early warning.

> **Hover: 5–20 GW** · *The size of the gap* · tag: Projection
> In PJM, ~31 GW of data-centre capacity by 2030 meets ~28.7 GW of expected new generation; with other load growth, the shortfall could reach 15 GW. Across the US, BNEF sees a 19 GW shortfall by 2035, even at 7.1 GW a year of connections plus on-site gas.
> Source: BNEF; EIA; Ascend, via the research synthesis.

> **Hover: non-firm connections** · *Flexible connections* · tag: Definition
> A large load connects before the grid is fully upgraded, on condition that it can be curtailed when the grid is tight. Rules like Texas's make curtailment a condition of connection, and they are the lever most likely to ease the crunch. Interruptible, curtailable compute tiers are likely to spread with them, and to be the cheapest GPU-hours.
> Source: Research synthesis (Nov 2026); Texas SB6.

> **Hover: 13 of 23 North American areas** · *NERC's long-term assessment* · tag: Reported
> Demand growth outpaces new resources, and data centres are the main source of load growth. 13 of 23 assessment areas are at elevated or high risk for 2026–2030. NERC frames this as an early warning, not a prediction of failure.
> Source: NERC, 2025 Long-Term Reliability Assessment.

There is a fair counterpoint. Utility queues overstate demand, and when ==Grid Strategies== forecasts from chip supply instead, nearly every region meets its 2030 needs. The truth is probably in between, and Figure 7 gives our odds.

> **Hover: Grid Strategies** · *The counterpoint* · tag: Reported
> Grid Strategies argues that utility queues overstate demand. Forecasting from chip supply instead, it finds nearly all regions meet their 2030 needs.
> Source: Grid Strategies (March 2026).

> **Figure 7: US data-centre load in 2030, three ways** · tag: Projection
>
> - **Type:** range bars per scenario on a 0–110 GW axis, with a solid vertical line at the probability-weighted value (≈ 59 GW).
> - **Interaction:** hover or focus a scenario for its drivers and market signature.
> - **Data:**
>
>   | Scenario | Probability | US load 2030 | Global 2030 | Colour | Readout on hover |
>   |---|---|---|---|---|---|
>   | High-AI | ~25% | 80–100+ GW | ~1,100–1,200 TWh | ember | Agentic and video use explode, bottlenecks clear faster, capital stays open. Rolling curtailment of new loads, on-site gas at scale, more coal deferrals, GPU rent spikes. |
>   | Base | ~55% | 45–60 GW | ~950 TWh | blue | Capex $700B–1T a year; GE reaches 30 GW of turbines a year by 2030; gas, restarts, solar and storage fill in. PJM at the cap through 2029; GPU prices firm, then soften as Rubin ramps in 2027–28. |
>   | Efficiency or bust | ~20% | 35–40 GW | ~700–800 TWh | teal | A neocloud credit event or poor returns cut capex 30–50%. Queue positions strand, PJM prices fall from the cap, H100s back to $1–2/hr, ratepayers carry over-procured capacity. |
>
> - **Default readout:** "Weighting each range by its probability gives about 59 GW of US load in 2030, and ~960 TWh globally, close to the IEA base case."
> - **Caption:** Probabilities are judgement, not model output. The expected value uses each range's midpoint: 0.55 × 52.5 + 0.25 × 90 + 0.20 × 37.5 ≈ 59 GW.
> - **Source:** Research synthesis scenario framework (Nov 2026), Sec. 7, drawing on the IEA's range.

Either way, the outcome depends less on how much gets built than on how flexible the new load is, because the shortage is one of hours. A Duke University study estimates that the largest US grids could absorb 76–126 GW of new load if it can be ==curtailed for 0.25–1% of its maximum annual uptime==. Because most of that curtailment is partial, it is spread over roughly 85 to 370 hours a year. The low end of that estimate is more than all the US data-centre load in our base case for 2030. The megawatts exist for most of the year, and a load that can step back in the hours when they don't can connect years sooner.

> **Hover: curtailed for 0.25–1% of its maximum annual uptime** · *Headroom for flexible load* · tag: Reported
> Duke University estimates that the 22 largest US balancing authorities, which carry 95% of US load, could absorb 76–126 GW of new load if it can be curtailed for 0.25–1% of its maximum annual uptime. Most curtailment is partial, so it is spread over about 85 to 366 hours a year. Field tests are under way. EPRI's DCFlex programme had nine demonstration sites by early 2026; an Arizona demonstration cut an AI cluster's power by 25% for three hours while meeting its service commitments, and a UK demonstration cut demand by up to 40%.
> Source: Norris et al., Duke University Nicholas Institute (2025); EPRI DCFlex.

> ### Sub-post: flexible-ai-loads
> The rules now reward that flexibility: PJM and ERCOT both attach curtailment to connection. A London trial met every power target on a 96-GPU cluster, with cuts of up to 40% held for hours. But every measured trial has run at 60 to 130 kW, about a thousandth of the 100 MW demonstration now planned. No one has proved a scheduler that keeps both promises at once: never exceed the grid's cap, and still finish the important work. And curtailment pays far less than training hours are worth, so the cheapest way to flex may be to bring storage and flex the energy, not the work.

## What follows

For anyone building with AI, four things follow.

- **Plan for scarcity and deflation at once.** Tokens get cheaper every year, while GPU-hours stay scarce and volatile through about 2028.
- **Buy energised capacity, not cheap power.** Choose providers on megawatts already live, delivery dates and contract terms. Their power price barely matters.
- **Route work by how long it can wait.** Batch evaluation, embeddings and fine-tuning can run in power-rich regions and off-peak hours, while interactive inference stays near users. ==Interruptible compute== will be the cheapest GPU-hour on offer.
- **Hedge the bust.** A ==neocloud credit event== in 2027–28 could push H100s back toward $1–2 an hour. Avoid long take-or-pay contracts at 2026 prices.

> **Hover: Interruptible compute** · same note as "non-firm connections" (Flexible connections).

> **Hover: neocloud credit event** · *Neocloud credit* · tag: Reported
> CoreWeave carries ~$47.5B of debt against a $132.5B backlog and ~1.7 GW of active power. Its 2032 bonds hit a record 14.5% yield in October 2026, and it funds ~5-year debt with customer contracts averaging ~3 years. Hyperscaler free cash flow is projected to fall ~90% in 2026, and cross-commitments among Nvidia, OpenAI, AMD, Oracle and the neoclouds make backlog a weaker demand signal.
> Source: Company filings; secondary aggregators.

## Why we start from energy

For Matrix, the same evidence says where to work. If the scarcity is one of place, hour and pace, the most valuable compute brings its own power and can flex.

Two facts point the same way. Solar and batteries are the one part of the supply chain that is not sold out, and the IEA already expects ==20–25 GW of batteries inside data centres== by 2030. And the rules most likely to resolve the crunch, ==flexible and curtailable connections==, reward machines that can slow down when the grid is tight.

> **Hover: 20–25 GW of batteries inside data centres** · *Batteries inside data centres* · tag: Projection
> The IEA expects 20–25 GW of batteries inside data centres by 2030, mainly to buffer AI's load swings. Global storage additions were 112 GW in 2025, with 158 GW forecast for 2026.
> Source: IEA; BloombergNEF.

> **Hover: flexible and curtailable connections** · same note as "non-firm connections" (Flexible connections).

That is why we start from energy. The [Matrix Node](/node) brings its own generation and storage, and our research schedules learning around the energy a machine actually has: moving work to the hours and places where power is abundant, and backing off when it is not. Compute built that way has a shorter path to power, and leans less on the grid it shares with everyone else.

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

*Matrix is a research lab for energy, taste and intelligence. If you work on interconnection, on-site power or energy-aware scheduling, [we should talk](https://x.com/sidgraph).*
