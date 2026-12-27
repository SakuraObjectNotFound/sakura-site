---
title: "Working backwards from 3:30 pm to schedule a print shop battery"
description: "Work backwards from a print shop's delivery time, then move a paper cutter by fifteen minutes and check the effect on the factory meter."
pubDate: "2026-12-27"
tags: ["Commercial and industrial storage", "Battery dispatch", "Peak shaving"]
featured: false
draft: false
summaryZh: "按印刷厂的交货单倒排充放电时间，再把早班的一台机器挪动十五分钟，看看厂门总表会多出哪一笔。"
---

Someone has rubbed out the paper cutter's entry on the print shop schedule. It used to run at 5:45 am. Now it starts one square earlier. It still runs for fifteen minutes, cuts just as many sheets and uses exactly the same energy. Leave the pencil mark there. We'll come back to it once the book covers are out the door.

## Work backwards from delivery

This is a dispatch exercise on paper. Here dispatch means deciding when the battery cabinet draws power, when it supplies the factory and how much power flows each time. The presses run as usual to meet a 3:30 pm deadline. The print shop has no other source of electricity. It wants to keep average grid purchases at or below 300 kW in each of four fixed intervals, with no exports.

Copy the original schedule, before the paper cutter moved. Each interval lasts fifteen minutes and the load is steady within it. Both early intervals must use the same charging power. In the afternoon the cabinet should discharge as little as possible while meeting the target. At all other times it sits idle and we assume its stored energy stays constant.

| Time | Factory load | Cabinet |
| --- | ---: | --- |
| 05:30–05:45 | 216 kW | Charge |
| 05:45–06:00 | 185 kW | Charge |
| 15:00–15:15 | 390 kW | Discharge |
| 15:15–15:30 | 346.8 kW | Discharge |

Cabinet C can draw or supply up to 110 kW on its alternating current (AC) side. Its full direct current (DC) energy capacity is 80 kWh. For this exercise, the percentage of that capacity in store is the state of charge (SOC). The permitted range of 15% to 80% gives a lower limit of 12 kWh and an upper limit of 64 kWh. At opening it holds 20%, or 16 kWh. There must be 16 kWh left at 15:30.

Fill in the last two rows first. Bringing 390 down to 300 takes 90 kW from the cabinet. In the next interval it takes just 46.8 kW. Copy 90 into both rows and the second reading drops to 256.8 kW. That looks like a generous cushion. But the extra 43.2 kW for a quarter hour will need another 10.8 kWh of AC energy. Circle that amount in the margin.

## Keep a separate account for the meter and the battery

The main meter measures purchases from the grid. The battery column tracks energy still in store. When the cabinet feeds the presses, the battery gives up more energy than reaches the factory. Assume 90% discharge efficiency and 95% charge efficiency, including the cabinet's own consumption.

A quarter hour is 0.25 hours. To supply 90 × 0.25 = 22.5 kWh to the factory, deduct 22.5 ÷ 0.90 = 25 kWh from the battery. The second delivery of 46.8 × 0.25 = 11.7 kWh costs another 13 kWh in storage. The two withdrawals add up to 38 kWh.

Work back from the 16 kWh due at the end of the shift. At 15:15 we need 16 + 13 = 29 kWh. At 15:00 we need 29 + 25 = 54 kWh. Nothing changes between 06:00 and 15:00, so we can already enter 54 for six in the morning.

Starting with 16 kWh, the battery must gain 38 kWh. That takes 38 ÷ 0.95 = 40 kWh at the AC connection. Two equal intervals make half an hour, so the charging power is 40 ÷ 0.5 = 80 kW. Each charging interval adds 20 kWh to grid purchases and 19 kWh to storage. With 80 kW going into the cabinet both times, will the grid purchases average the same power in both intervals? Bring back the original factory loads to check.

## Read the schedule forwards

| Start | AC power (kW) | End energy (kWh) | End SOC | Grid (kW) |
| --- | ---: | ---: | ---: | ---: |
| 05:30 | In 80 | 35 | 43.75% | 296 |
| 05:45 | In 80 | 54 | 67.5% | 265 |
| 15:00 | Out 90 | 29 | 36.25% | 300 |
| 15:15 | Out 46.8 | 16 | 20% | 300 |

In the morning the meter leaves room for 300 − 216 = 84 kW and 300 − 185 = 115 kW of charging. The second figure still has to come down to the cabinet limit of 110 kW. Both intervals must use the same rate, so the tighter limit of 84 kW applies to both. Charging at 80 kW and discharging at up to 90 kW work. Stored energy stays between 12 and 64 kWh throughout.

Go back to the 10.8 kWh we circled. Charge as planned and discharge at 90 kW in both afternoon intervals, and the battery would have to give up another 10.8 ÷ 0.90 = 12 kWh. The arithmetic leaves just 4 kWh at closing time. That draft would hit the lower limit before the covers were due.

One more check before making a clean copy. Add the four factory loads and multiply by 0.25 hours to get 284.45 kWh. Do the same with the grid column and you get 290.25 kWh. The factory buys less in the afternoon and 5.8 kWh more over the four intervals combined. Subtract the 34.2 kWh delivered to the factory from the 40 kWh drawn by the cabinet and there's the same 5.8 kWh.

Swap the first two grid readings, 296 and 265, and the total still comes out right. Subtract the factory load row by row. Now charging takes 49 kW in the first interval and 111 kW in the second, more than C can take. Even when the sum checks out, each reading needs its time.

## The paper cutter moves up fifteen minutes

The cutter draws 8 kW. Moving it from the second interval to the first changes the early loads to 224 and 177 kW. Keep charging at 80 kW and the meter will show 304 and 257 kW. The afternoon still has two readings of 300. The highest reading of the four has moved to 05:30.

What if we charge at 76 kW both times? Half an hour brings in just 38 kWh, adding 36.1 kWh to storage. Discharge as planned and the next crew gets 14.1 kWh. That's above the 12 kWh floor and still 1.9 kWh short of the agreed handover.

Can we try a higher rate? At 05:30 there's only 300 − 224 = 76 kW to spare. Equal charging rates limit the purchase to 38 kWh over half an hour. Raising the cabinet's 110 kW rating alone won't change how much the meter allows. Keep the revised shop schedule and the equal-rate requirement, and there is no solution.

Suppose the exercise now allows different charging rates. Try 76 and 84 kW. The meter sees 300 and 261 kW. The cabinet still draws a total of 40 kWh and reaches 54 kWh in storage by six. Put the change to the equal-rate rule at the top of the new sheet before handing it over.

## Sources

- [SAM, Battery Dispatch Behind the Meter, peak shaving, grid targets and SOC limits](https://samrepo.nlr.gov/help/battery_dispatch_btm.html)
- [SAM, Battery Storage Behind the Meter, AC power and conversion efficiency](https://samrepo.nlr.gov/help/battery_storage_btm.html)

## Reflections

On a daily energy report the cutter might as well have stayed put. I'd leave a wider space on the schedule for the time of each change. With just “2 kWh used” to go on, I'd have to ask about every machine on the early shift to explain that 304 at half past five.

## A question to consider

Go back to the schedule before the cutter moved. An afternoon task drawing 7.2 kW for fifteen minutes moves from the first afternoon interval to the second. With the original discharge schedule, which meter reading goes over the limit? Change only the two afternoon discharge rates to meet the target both times and leave 16 kWh at closing.
