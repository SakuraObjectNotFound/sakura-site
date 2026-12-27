---
title: "Two more hours at the library. Do the delivery records agree?"
description: "Audit a simulated evening at a library. Trace a duplicate message and a meter change to find the half hour when the library received less energy than promised."
pubDate: "2026-12-27"
tags: ["Energy storage", "Power", "Meters"]
featured: false
draft: false
summaryZh: "接手一份延时开放的模拟用电记录，查一次重发、一次换表，算清图书馆哪半小时没分到约好的电。"
---

The lending desk stayed open until eight. After closing, two slips landed on the desk in the duty office. The storage operator had written “Energy left over.” The library’s meter reader had written “Delivery short.” The reader lined up the two slips and tapped the seam with a pen. Could the electricity have fallen through there?

Hang on to both slips. Tomorrow you owe the library a small table based on this simulation. Put the energy promised over two hours in the first column, the energy received in the second and the interval of any shortfall in the third. There are three attachments. Which one will let you start the first column?

## Where was the delivery promised?

The first attachment is the library's schedule. Power is constant within each row. The agreed delivery point is the library entrance. The grid supplies the rest of the building's demand and makes up any shortfall immediately. We are checking only the storage facility's share. The readers who heard the closing bell had power all evening.

| Interval | Promised power | Duration |
| --- | ---: | ---: |
| 18:00–18:20 | 6 kW | 20 min |
| 18:20–19:00 | 7.5 kW | 40 min |
| 19:00–19:30 | 9 kW | 30 min |
| 19:30–20:00 | 5 kW | 30 min |

## How many copies should count?

The second attachment records output at the converter's AC terminals inside the storage facility. Before entering it in column two, draw the equipment that cools and monitors the installation. It takes a steady 0.6 kW from that output. The remainder goes to the library. Assume no other branches or losses on the way, no reverse power flow and synchronized clocks.

The export lists messages in the order received. Each power value stays constant throughout its interval. Each ID identifies a single original record. There are no corrected versions in this file.

| ID | Recorded interval | AC output |
| --- | --- | ---: |
| A | 18:00–18:20 | 6.6 kW |
| B | 18:20–19:00 | 8.1 kW |
| C | 19:00–19:30 | 8.6 kW |
| B | 18:20–19:00 | 8.1 kW |
| D | 19:30–20:00 | 5.6 kW |

## Two readings at seven

The meter sits on the dedicated feed from the storage facility to the library. All readings are cumulative kilowatt-hours in the same direction, already scaled to actual energy. A replacement at 19:00 leaves no gap or overlap. Neither meter rolled over.

| Time | Meter | Reading (kWh) |
| --- | --- | ---: |
| 18:00 | Old | 412.5 |
| 19:00 | Old | 419.5 |
| 19:00 | New | 3.0 |
| 19:30 | New | 7.0 |
| 20:00 | New | 9.5 |

Two more figures appear in the opening record. At 18:00 the converter could deliver 15.2 kWh at its AC terminals, with conversion losses already allowed for. There was no recharge over the two hours. The continuous output limit at those terminals stayed at 8.6 kW.

Write the planned and delivered energy, the interval with the shortfall and the remaining energy under the third table. Stop here until you have an answer of your own.

<details class="energy-solution"><summary>Check your own work against the full walkthrough</summary>

## Two hours with the same total

Start with the first two rows, which span one hour together. Six kilowatts for one third of an hour gives 2 kWh. Another 7.5 kW for two thirds of an hour gives 5 kWh. The next hour has two equal halves, giving 4.5 and 2.5 kWh. Another seven. Write 14 kWh in column one. Imagine how alike those two hours would look if all we had were the hourly totals.

Adding the durations gives a surprising 160 minutes. The second copy of B matches the first in every field. Keep its history and count the record once. Sorted by recorded time, the intervals now form a continuous 120 minutes. Counting B twice would add 8.1 × 40 ÷ 60 = 5.4 kWh.

Subtract 0.6 kW from every AC output. The library receives 6, 7.5, 8 and 5 kW. Compare row three with the plan. From 19:00 to 19:30 the shortfall is a steady 1 kW, or half a kilowatt-hour over that half hour. The station records imply a delivery of 13.5 kWh. Time to check the third attachment.

Keep both rows at seven. The old meter contributes 419.5 minus 412.5, or 7 kWh. The new meter gives 9.5 minus 3, or 6.5 kWh. Enter 13.5 kWh in column two. At half past seven the new meter had advanced just 4 kWh against a scheduled 4.5. Column three now has independent support.

Cover the 19:30 reading. We still know the second hour brought in 6.5 kWh. When did the shortfall occur? A delivery of 4.5 kWh in the first half and 2 kWh in the second would give the same total. Without the half-hour reading the library meter alone cannot distinguish those histories. We still have the station log, but we have lost a chance to check it from the other end.

## Where did the energy go?

The station consumed 0.6 × 2 = 1.2 kWh. Add the library's 13.5 kWh and the converter supplied 14.7 kWh. Subtract that from the starting 15.2 and there is the remaining half kilowatt-hour.

Check the AC column in the second attachment independently. Row A delivers 6.6 kW for twenty minutes, giving 2.2 kWh. Count B once for 5.4 kWh. C and D last half an hour each, delivering 4.3 and 2.8 kWh. These four numbers also add to 14.7 kWh.

At seven the converter had supplied 7 kWh plus 0.6 kWh, leaving 7.6 kWh available. To deliver 9 kW to the library and serve the station at the same time would have required 9.6 kW at the converter. Its limit was 8.6 kW, exactly 1 kW short. Whatever remained after 19:30, the grid had already covered the missing delivery.

</details>

## Sources

- [US Energy Information Administration, measuring power and energy](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php)
- [US DOE, Battery Energy Storage System Evaluation Method, §5.5 on time resolution](https://www.energy.gov/sites/default/files/2024-01/bess-evaluation-method.pdf#page=18)

## Reflections

Five messages and I wanted to drop one. Five meter readings and the two I most needed to keep had exactly the same time. Give me only a column of timestamps and I suspect I could undo all the good I did in the second attachment by the time I reached the third.

## A question to consider

Move a 1 kW sorting task from 19:00–19:30 to the final half hour. Keep all other demand, station use, starting energy and power limits unchanged. The storage facility follows the new plan as far as its capability allows. What should the new meter read at 19:30 and 20:00? What balance will the operator report?
