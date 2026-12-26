---
title: "The midnight discharge that gave a daily report 200% efficiency"
description: "Reunite two cycles split by midnight and check how dates and averaging affect round-trip efficiency."
pubDate: "2026-12-27"
tags: ["Energy storage", "RTE", "Energy"]
featured: false
draft: false
summaryZh: "把跨过零点的两次充放电重新配对，再算一次总效率，看日期和平均数怎样改变答案。"
---

Tuesday’s storage report shows 40 kWh in and 80 kWh out. The spreadsheet divides discharge by charge as usual and proudly announces 200% efficiency. If that cell decides who wins the invention prize, hide Monday evening’s sheet first.

These fictional bidirectional meter readings are interval energies at the AC terminals of a storage unit. Other loads are metered separately. Charging and discharge have separate registers, with no simultaneous flows in the example.

| Day and time | In | Out |
| --- | --- | --- |
| Mon 22:00–23:00 | 100 kWh | 0 |
| Tue 00:00–01:00 | 0 | 80 kWh |
| Tue 23:00–23:30 | 40 kWh | 0 |
| Wed 00:30–01:00 | 0 | 36 kWh |

## Two cuts at midnight

Tuesday alone gives 80 divided by 40. The arithmetic is sound. At midnight on Monday the battery carried energy from the evening charge. At the end of Tuesday the late charge was still waiting to go out. Tuesday inherited one inventory and handed on a different one.

Round-trip efficiency asks what share of energy entering a chosen boundary returns across that same boundary after storage. Add an important condition. The stored energy is the same before Monday’s charge, after Tuesday’s early discharge and after Wednesday’s early discharge. No other charging or discharge occurs between trips. The rows cover all energy passing through this meter.

Pair the first two rows and 100 kWh in returns 80 kWh, giving 80%. The other pair returns 36 of 40 kWh, giving 90%. The prize application can go back in the drawer.

Matching endpoints in real data takes more work than finding midnight. State-of-charge histories help identify comparable moments. Estimation error, changing capacity and temperature also deserve attention. With daily totals alone and no information about opening and closing inventory, call the column “daily discharge-to-charge ratio.”

## Two ways to average the trips

The simple average of 80% and 90% is 85%. That describes the expected efficiency of a trip chosen with equal probability. To account for every kilowatt-hour through the meter, give the larger trip more weight.

Total input is 140 kWh and output 116 kWh. Dividing gives about 82.86%. A cross-check adds the individual losses of 20 and 4 kWh. Subtract 24 from 140 and we get 116 again. Using 85% to forecast the output would invent 3 kWh.

Swap the input amounts while keeping the efficiencies. Forty at 80% returns 32 and a hundred at 90% returns 90, totaling 122 kWh. Identical efficiency labels now yield 6 kWh more. Annual reporting can suffer a similar distortion when large and small cycles get equal weight.

Minute-by-minute power exports require an energy calculation first. Suppose Monday’s hour averaged 60 kW for twenty minutes and 120 kW for forty. The contributions are 20 and 80 kWh, totaling 100. Averaging the two powers without their durations and multiplying by an hour recovers only 90 kWh.

Even if the display uses two decimal places, total the original energies and round at the end to avoid accumulating small monthly errors.

## How far does the meter reach?

Suppose temperature control dedicated to these trips used another 4 kWh on a separate branch, all purchased externally. The original AC meter missed that branch. With the wider boundary, input becomes 144 kWh while output stays at 116 kWh. The ratio is about 80.56%.

A main meter already covering that branch would count those 4 kWh once. Adding them again would count them twice. Some efficiency specifications cover batteries and converters alone, others include auxiliaries. Draw the meter positions to see which trip each number describes.

## Sources

- [US DOE, Battery Energy Storage System Evaluation Method, analysis period and efficiency](https://www.energy.gov/sites/default/files/2024-01/bess-evaluation-method.pdf#page=13)
- [Annual Technology Baseline 2024, round-trip efficiency assumption for utility batteries](https://atb.nlr.gov/electricity/2024/utility-scale_battery_storage)

## Reflections

The calendar turns a page and the meter keeps going. Tuesday’s two perfectly honest figures put an ordinary battery in line for an invention prize simply by sharing a date. A surprising daily ratio is worth borrowing a page on either side.

## A question to consider

Another day shows zero charging and 30 kWh discharged. How would you record the energies and the ratio while keeping the row for monthly totals? At month-end, how would you check whether the matching charge fell inside the same reporting window?
