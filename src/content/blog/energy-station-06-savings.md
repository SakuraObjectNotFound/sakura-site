---
title: "The Sunday missing from the carton plant’s monthly savings"
description: "Compare two ways to make the same order of cartons, find the quarter hour that sets the monthly charge and deduct a fee per kWh delivered and a fixed monthly fee."
pubDate: "2026-12-27"
tags: ["Commercial storage", "Demand charges", "Operating costs"]
featured: false
draft: false
summaryZh: "把同一批纸盒的两份用电记录并排算，追到月底那十五分钟，再扣掉按放电量收的钱和每月固定费。"
---

Pastry boxes leave Green Apricot Cartons in bundles of a hundred. The plant’s monthly report has two columns, one without a battery and one with it. Both show the same number of bundles leaving every day. Work starts and finishes at exactly the same times. A few lines down, the plant with the battery buys an extra 8 kWh a day.

A real plant can’t live through the same day twice. We made up these two columns to see how much storage might save on this particular order.

Suppose we used last month’s bill for the left column. Last month the plant made smaller boxes that needed one fewer pass through the foil press. Who gets credit for that electricity saving? Start by matching the orders and shifts. Here we go further and specify the electricity needed for machinery and lighting in every quarter hour. The main meter on the right can’t tell us on its own what the plant would have bought without storage.

## Write a bill for the plant without the battery

Hold production loads steady. Without a battery, the plant buys all its electricity from the grid. With a battery, it charges overnight and discharges in the afternoon, finishing each day with as much energy in the battery as it had at the start. The plant has no other generation and exports nothing.

Only four quarter hours differ. The table gives their starting times in Beijing time. Both columns measure purchases at the main meter in kilowatt-hours (kWh). The storage column uses the figures checked against the four o’clock photograph.

| Start | Without storage (kWh) | With storage (kWh) | Assumed price (yuan/kWh) |
| --- | ---: | ---: | ---: |
| 01:00 | 50 | 70 | 0.25 |
| 01:15 | 55 | 75 | 0.25 |
| 15:45 | 91 | 75 | 0.70 |
| 16:00 | 91 | 75 | 1.10 |

The plant buys an extra 20 kWh twice overnight and saves 16 kWh twice in the afternoon. By assumption, storage accounts for all of the difference. The system takes in 40 kWh and delivers 32 kWh of AC electricity to the plant. That gives a round-trip efficiency of 32 ÷ 40 = 80%. The other 8 kWh cover conversion losses and the storage system’s own needs. The main meter has already counted them.

Without storage, these four intervals cost (50 + 55) × 0.25 + 91 × 0.70 + 91 × 1.10 = 190.05 yuan. With storage, they cost (70 + 75) × 0.25 + 75 × 0.70 + 75 × 1.10 = 171.25 yuan.

You can also price just the changes. The plant saves 16 × 0.70 + 16 × 1.10 = 28.80 yuan in the afternoon and spends an extra 40 × 0.25 = 10 yuan overnight. Either way it saves 18.80 yuan a day. There’s no need to send a separate invoice for the lost 8 kWh. That overnight payment has covered it.

## Open the calendar to the whole month

This month has 22 production days like the one above. At all other times, including days off, the two columns show identical purchases in every interval. The monthly saving on energy charges alone is 22 × 18.80 = 413.60 yuan.

Our fictional contract also charges for demand. Each hour is split into four fixed quarters starting on the hour. Find the average grid demand in each quarter and charge once for the highest value in the month at 24 yuan per kilowatt, with no minimum. Divide each interval’s kWh by 0.25 hours to get kilowatts. In our four rows the maximum without storage is 91 ÷ 0.25 = 364 kW. With storage it’s 75 ÷ 0.25 = 300 kW. Overnight charging counts too.

Of all the intervals left out of the table, the highest fell on a Sunday afternoon. The meter clocked 81 kWh in that quarter hour, equivalent to 324 kW. Both columns have to consider it.

| Case | Higher of the two demands (kW) | Monthly demand charge (yuan) |
| --- | --- | ---: |
| Without storage | 364 beats 324 | 8736 |
| With storage | 324 beats 300 | 7776 |

That saves another 960 yuan. Even if the plant hits 364 kW on all 22 production days, the monthly bill multiplies that figure by the rate just once.

Look at Sunday afternoon again. Without storage, Sunday trails the highest production interval by 40 kW. With storage, it leads by 24 kW. A report covering only production days would claim (364 − 300) × 24 = 1536 yuan in demand savings. The extra 576 yuan on paper is exactly the missing 24 kW times 24 yuan per kW. The two numbers happen to match. Write down the units and it’s easy to see which one should change with the tariff.

## Neither plant saved a penny on Sunday’s energy

Two expenses apply only to the storage column. A fictional service agreement charges 0.10 yuan per kWh delivered to the plant on the AC side. This month’s 32 × 22 = 704 kWh cost 70.40 yuan. A further 360 yuan is due every month. Net operating savings come to 413.60 + 960 − 70.40 − 360 = 943.20 yuan.

Here’s a cross-check. Set aside 3.20 yuan from each day’s energy savings for the discharge fee. That leaves 15.60 yuan a day. After 22 days the plant has 343.20 yuan, still 16.80 yuan short of the fixed fee. The saving on demand is carrying the whole month.

Now change that Sunday quarter to 95 kWh in both columns. It reaches 380 kW, so each monthly demand charge becomes 380 × 24 = 9120 yuan. Both plants pay the same rate for the additional Sunday energy. The difference in energy charges stays at 413.60 yuan. Take away the 960 yuan saved on demand, though, and net savings drop to **−16.80 yuan**. The column with the battery now costs more.

Try the [demand comparison calculator](/tool/energy/#demand). Enter 15 minutes and a rate of 24, then enter the four pairs of energy readings from the table. Repeating a day won’t change a maximum. For the rest of the month, add just the highest pair, 81 and 81. Change that last row to 95 and 95. Which of the earlier peaks still holds the record?

## What goes in the payback box?

Leave it open. We don’t even have a price for buying and installing the equipment. To find out when cumulative savings might cover that initial outlay, we’d need month-by-month estimates of production schedules, rates and usable battery energy, plus maintenance and replacement expenses. Leaving out a single Sunday made a difference to this fictional month. It would be a stretch to let it stand in for every month to come.

## Sources

- [US Department of Energy, Evaluating Your Utility Rate Options](https://www.energy.gov/cmei/femp/evaluating-your-utility-rate-options)
- [2024 Annual Technology Baseline, Commercial Battery Storage, costs and round-trip efficiency](https://atb.nlr.gov/electricity/2024/commercial_battery_storage)

## Reflections

Hold the two bills up to the light and the easiest numbers to cross out are the ones that line up exactly. I’d keep a finger on Sunday afternoon’s 81 kWh, though. I want each column to finish picking its highest quarter before I reach for a pen.

## A question to consider

Keep Sunday at 81 kWh. On one of the 22 production days, the battery sits idle all day. The plant fills the usual order and buys electricity according to the column without storage. All other figures, including the fixed monthly fee, stay the same. Which multipliers change and which stay put? How much more or less does the plant with storage spend this month?
