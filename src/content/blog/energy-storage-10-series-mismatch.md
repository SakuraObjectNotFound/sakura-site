---
title: "Will the smallest cell run out first?"
description: "Give four series cells separate charge balances and find which one limits the string as starting conditions change."
pubDate: "2026-12-27"
tags: ["Energy storage", "Cell", "电芯"]
featured: false
draft: false
summaryZh: "给四只串联电芯各发一张余额单，比较起始电量和容量差异，算算整串何时停下。"
---

Line up four fictional cells, A through D. When full they hold 100, 90, 100 and 100 ampere-hours. Put them in a series string on paper. Which will run out first?

B looks like a safe bet. Now hand out the starting balances. A has 80 Ah, B has 81, C has just 65 and D has 80. Does your vote stand?

## Deduct the same amount from every balance

The same current passes through each series cell. Our model has no bypass and no redistribution of charge. Each balance represents what remains available for discharge within this exercise’s usable range. The round ends as soon as one balance reaches zero. Zero here means only that the usable allowance is exhausted.

Keep capacity and starting balance separate. Percentages in this example count from the bottom of each cell’s usable range, with the entire range representing 100%.

| Cell | Usable capacity | Starting fraction | Starting balance | After one hour |
| --- | --- | --- | --- | --- |
| A | 100 Ah | 80% | 80 Ah | 60 Ah |
| B | 90 Ah | 90% | 81 Ah | 61 Ah |
| C | 100 Ah | 65% | 65 Ah | 45 Ah |
| D | 100 Ah | 80% | 80 Ah | 60 Ah |

Assume a simulated constant current of 20 A. An hour deducts 20 Ah from every balance. Smaller B still has one more ampere-hour than A. Two hours later C has 5 Ah left, enough for another quarter hour. The string lasts three hours and fifteen minutes and passes 65 Ah.

A still has 15 Ah, B has 16 and D has 15. Together they have 46 Ah left. Why stop? Every further deduction along this path must also come from C. Adding individual balances to predict additional ampere-hours through the string overlooks the path the charge must take.

For a check, cross 65 Ah off each starting balance. The four deductions total 260 Ah against 306 at the start, leaving 46. This is a sum across four balance sheets. The same 65 Ah passes through all four cells and counts once at the string terminals.

## Start every gauge at the same mark

Repeat the paper experiment with every cell starting at 80% and capacities unchanged. A, C and D each have 80 Ah. B has 72 Ah. At 20 A, B reaches the end first after 3.6 hours, or three hours and 36 minutes.

B starts with 9 Ah less than before, yet the string delivers 7 Ah more. Raising C’s starting balance has extended the journey it previously limited. The total initial charge across the cells has changed too, so those seven extra ampere-hours cannot be credited to a technology as a measured gain.

Real cells can differ in starting state of charge, capacity, resistance and temperature. Balancing can reduce charge differences under appropriate conditions. Some methods dissipate energy in resistors. Others transfer energy between locations. Bringing starting percentages closer cannot restore a 90 Ah cell to 100 Ah.

## Which cell keeps arriving first?

A battery management system also considers cell voltages, temperatures and other conditions. High current may bring an individual cell to an operating boundary earlier. Three hours and fifteen minutes applies only to our simplified model.

For several historical discharges record the starting distribution, current, temperature, identity of the first cell to reach a boundary and its timestamp. If that identity changes with starting conditions, examine those conditions. If the same identifier keeps appearing under similar starts and loads, compare capacity tests and measurement quality. A single last-place finish tells us little about a cell’s future.

## Sources

- [MathWorks, Cell balancing examples for series cells](https://www.mathworks.com/help/simscape-battery/cell-balancing.html)
- [Analog Devices, Passive battery cell balancing](https://www.analog.com/en/resources/technical-articles/passive-battery-cell-balancing.html)

## Reflections

B had the smallest bowl in the first round but the most food. Only when everyone filled their bowl to eight tenths did B finish first. Anyone reporting “80% left” might mention the size of the bowl too.

## A question to consider

Keep the original capacities. A, B and D start at 80% and C at 72%. Who runs out first? What disappears from later statistics if the form has room for just one identifier?
