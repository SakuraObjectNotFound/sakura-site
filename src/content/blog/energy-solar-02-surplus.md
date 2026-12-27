---
title: "The bakery sold 17 extra kWh. The mixer accounts for seven."
description: "The bakery roof produces the same power for two half hours. Pick a battery for the evening shift, then follow the solar surplus when the dough mixer stops."
pubDate: "2026-12-27"
tags: ["Commercial and industrial storage", "Surplus solar", "State of charge"]
featured: false
draft: false
summaryZh: "面包厂的屋顶光伏接连两格发得一样多。给晚班挑台储能柜，算算和面机停下后，哪几度电进了柜子，哪几度卖给了电网。"
---

At half past twelve the mixer finishes the last batch of dough and takes a half-hour break. The solar panels on the bakery roof keep working just as hard. Down at the gate, the meter records a change. In the previous half hour the bakery sold no electricity at all. In this one it sells 17 kilowatt-hours.

The mixer draws 14 kilowatts when it runs. Everything else in the bakery draws the same power in both intervals. If the mixer deserves credit for all 17 kilowatt-hours, how much more could the bakery sell by giving a second mixer the same break tomorrow?

Hold off on changing the shift schedule. The bakery and the electricity prices in this story are fictional. Keep the lunchtime readings handy while we find out what kind of battery the evening crew ordered.

## The oven needs 75 minutes

One oven program runs for 75 minutes straight. The bakery wants a battery cabinet that can supply 36 kilowatts (kW) for that entire run, starting at its highest permitted charge. It also needs to take in 40 kW of solar power on a sunny afternoon. Test those two requirements separately. Power tells us how fast we use energy. Draw 1 kW for one hour and we use one kilowatt-hour (kWh).

| Cabinet | Charge and discharge limit at the bakery connection | Full battery capacity |
| --- | ---: | ---: |
| A | 38 kW | 120 kWh |
| B | 50 kW | 80 kWh |
| C | 40 kW | 100 kWh |

A can run the oven, but it can't take in 40 kW at lunchtime. B looks generous. The oven needs 36 × 1.25 = 45 kWh. Surely an 80 kWh battery can manage that?

We keep track of stored energy on the direct current (DC) side of the cabinet. The bakery runs on alternating current (AC). Suppose that for every 10 kWh we draw from the battery, 9 kWh reach the bakery after conversion. At that 90% discharge efficiency, delivering 45 kWh takes 45 ÷ 0.90 = 50 kWh out of the battery.

How full is the battery? Divide the energy in it by its full capacity to get its state of charge, often marked SOC on a display. Assume no loss of capacity with age and stay between 25% and 80%. From the upper limit to the lower one, B has 80 × (80% − 25%) = 44 kWh to draw on. C has 55 kWh and passes both tests.

Put B back beside the oven for a moment. We can tell exactly when it would fall short. Its 44 kWh would deliver 44 × 0.90 = 39.6 kWh to the bakery. At 36 kW that would last 39.6 ÷ 36 = 1.1 hours. After 66 minutes B would reach its lower limit with nine minutes left on the oven timer.

## Where did the 17 kWh come from?

With C selected, set aside the oven program we used for the test. Here is a separate production day when the cabinet goes offline during the evening shift. Each row starts at the time shown and lasts half an hour. Assume steady power within each row. The load includes all the bakery equipment and lights but excludes the cabinet. Solar output is already measured as AC power the bakery can use. Supply the bakery first, charge as much as possible from the surplus, then sell whatever is left to the grid. The cabinet may never charge from the grid.

| Start | Load (kW) | Solar (kW) | Cabinet | Stored at end (kWh) |
| --- | ---: | ---: | --- | ---: |
| 12:00 | 52 | 82 | Available | 75.25 |
| 12:30 | 38 | 82 | Available | 80 |
| 18:00 | 28 | 1 | Offline | 80 |
| 18:30 | 36 | 0 | Back in service | 60 |
| 00:00 next day | 24 | 0 | Available | 60 |

Cover the rightmost column with a piece of paper. At noon we start with 61 kWh. The roof produces 82 − 52 = 30 kW more than the bakery needs, well within C's 40 kW limit. Over half an hour the cabinet takes in 15 kWh. Assume 95% charging efficiency, so the battery gains 15 × 0.95 = 14.25 kWh. Add that to 61 and you can check the first row. Each efficiency includes the losses for that direction.

Leave a line on your paper for the meter at the gate. Put down zero for the first interval and write “all surplus to the cabinet” beside it. Keep the next balance covered. How far can you get by doing the same calculation again?

At 12:30 the mixer stops. Now there's 82 − 38 = 44 kW to spare. Charging at the 40 kW limit would send another 20 kWh into the cabinet in half an hour. Is there room?

The upper limit is 80 kWh. That leaves room for just 80 − 75.25 = 4.75 kWh. Work back to the bakery side. Taking in 4.75 ÷ 0.95 = 5 kWh will do it. Spread over half an hour, that's a charging power of only 10 kW. The remaining 34 kW goes to the grid. The meter records 34 × 0.5 = 17 kWh sold.

Account for the entire half hour starting at 12:30. The roof produced 41 kWh. The bakery used 19, the cabinet took 5 and the grid took 17. It all adds up. Substitute the battery's gain of 4.75 in the middle entry and a quarter of a kilowatt-hour goes missing. Look for it between the cabinet connection and the cells.

Resting the mixer saved 14 × 0.5 = 7 kWh. Where did the other 10 come from? The cabinet took 15 kWh in the first interval and only 5 in the second. Even with the mixer running, there would still be a 30 kW surplus and the cabinet could still take only 5 kWh. The bakery could mix another batch and sell 10 kWh all the same.

## What carries over at midnight?

On this particular day, when solar falls short, the cabinet discharges as much as it can if electricity costs at least 1 yuan per kWh. It can only supply the bakery's shortfall. The two evening intervals cost 1.16 yuan per kWh and the midnight interval costs 0.46. The cabinet sits idle between the rows shown. Ignore energy losses while idle or offline.

At 18:00 the cabinet is offline and the grid is still up. The grid covers all 28 − 1 = 27 kW of the shortfall, so the bakery buys 13.5 kWh in half an hour. At 18:30 the cabinet returns with 80 kWh still inside. The bakery needs 36 kW and C can supply up to 40 kW. Delivering 18 kWh in this half hour draws 18 ÷ 0.90 = 20 kWh from the battery. That leaves plenty above the 25 kWh floor. No grid purchase is needed this time.

The night crew turn the page and copy over the 60 kWh from the last entry. At midnight electricity is cheap, so the bakery buys 12 kWh and the battery stays at 60 kWh, or 60% SOC. Start the page at yesterday's opening 61% and we've acquired an extra kilowatt-hour. Search all five rows and you won't find a charging entry for it.

## Sources

- [US EIA, Battery power, energy capacity and shifting solar energy to the evening](https://www.eia.gov/todayinenergy/detail.php?id=51798)
- [SAM, Behind-the-meter battery capacity, power and conversion efficiencies](https://samrepo.nlr.gov/help/battery_storage_btm.html)
- [SAM, Initial state of charge, limits and dispatch options](https://samrepo.nlr.gov/help/battery_dispatch_btm.html)

## Reflections

By the time I got to 7 kWh I was ready to give the mixer an award for saving energy. But if we give another mixer the same half hour off tomorrow, who's making its batch of dough? All the baker has to do is set an empty bowl on the bench. Now I have to follow that bowl around with my worksheet until somebody fills it.

## A question to consider

Move the half hour of downtime from 18:00 to 12:30. The cabinet is back in service at 18:00 and everything else stays the same. How many kWh will the night crew inherit at midnight? Start with the first entry that changes in the last column.
