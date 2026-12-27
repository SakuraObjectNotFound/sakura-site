---
title: "Two batteries at 90% health. Which can cover ten seconds?"
description: "Compare capacity retention with short-duration power records and see what a shared health score leaves out."
pubDate: "2026-12-27"
tags: ["Energy storage", "SOH", "Battery"]
featured: false
draft: false
summaryZh: "分开读容量保持率和短时功率记录，看看同一份健康评分怎样漏掉一个任务。"
---

Two fictional batteries have left their original jobs. Both files carry a “90% health” stamp. One new assignment requires steady lighting. Another lasts just ten seconds. If you could turn to one more page in the file, which would you choose?

The short assignment calls for 12 kW throughout those ten seconds. Once you calculate the energy involved, you may wonder why choosing a battery deserves much thought at all.

## What earned the score?

State of health, or SOH, describes capability relative to a reference state. The scoring rule tells us which capability. These files use capacity retention relative to each battery’s own initial measured capacity. Both tests use the same temperature, discharge rate and start and end conditions. Here we express the rate as a current relative to a reference capacity. With an initial 100 Ah as the reference, a 50 A discharge is 0.5C.

A and B both measured 100 Ah initially and 90 Ah recently. Ninety divided by a hundred gives 90% for each. Ampere-hours measure charge. If both were full this morning, their state of charge could read 100% while the health scores stayed at 90%.

The choice of reference matters. Suppose the initial test gave 100 Ah but the nameplate said 96 Ah. Using the nameplate as denominator gives 90 divided by 96, or 93.75%. A new heading earns 3.75 extra points without moving the battery an inch. Some algorithms even map a specified end-of-life condition to zero. Collect the denominators and scoring rules before comparing reports across years.

## Let those ten seconds fill the page

A separate record covers power. Both batteries start at the same state of charge and temperature. The task and the tests share those starting conditions and the same DC terminals. The table lists the maximum power sustainable for ten seconds under those conditions. All numbers are simulated.

| Measure | A | B |
| --- | --- | --- |
| Initial ten-second power | 15 kW | 15 kW |
| Recent ten-second power | 13.5 kW | 10.5 kW |
| Recent energy delivered in a separate lighting test | 8 kWh | 8 kWh |

Relative to initial ten-second power, A retains 90% and B retains 70%. The short assignment needs just 12 times 10 divided by 3,600, or about 0.033 kWh. That is roughly 33 Wh. A covers 12 kW. B falls short by 1.5 kW. Leaving several extra kilowatt-hours in reserve would give us no assurance that B could supply the missing power in each second.

Consider one possible reason for the difference. Internal resistance contributes to a drop in battery terminal voltage under discharge. In a simple resistance model, the same current causes a larger voltage drop at higher resistance. At high current the voltage may reach the edge of its permitted range sooner. Similar charge capacities can coexist with quite different short-term current capabilities. Establishing whether resistance changed in B would take test records and a review of other constraints.

Cut “ten seconds” off the sheet and even the 70% figure is in doubt. An initial one-second test and a recent ten-second test would compare different demands. The ratio would no longer isolate the change in the battery.

## Back to the lights

Lighting needs 2 kW for three hours. Assume the same DC terminals and initial conditions as the lighting test, which also used 2 kW. The task takes 6 kWh, leaving 2 kWh of margin against either recorded result. A capacity of 90 Ah alone would leave us short of the voltage information needed for this calculation.

Now extend the 12 kW assignment to one minute. Even A’s ten-second result runs out of evidence. Temperature rise and voltage changes over the extra fifty seconds could matter. The measurement duration deserves as much attention as the figure. This is a comparison of historical data only. Real reuse requires professional assessment.

## Sources

- [MathWorks, Capacity-based SOH estimation and end-of-life scaling](https://www.mathworks.com/help/simscape-battery/ref/sohestimatorcapacitybased.html)
- [Analog Devices, estimating battery health and internal resistance](https://www.analog.com/en/resources/technical-articles/a-closer-look-at-state-of-charge-and-state-health-estimation-tech.html)

## Reflections

Write the ten-second requirement in kilowatt-hours and there is a zero immediately after the decimal point. Round to one decimal place and the whole job seems to disappear. It was the job that told the batteries apart.

## A question to consider

Battery C retains only 85% of its charge capacity but delivers 14 kW for ten seconds. Its file lacks a lighting-load energy test. Which assignment can you assess now, and what measurement would help with the other?
