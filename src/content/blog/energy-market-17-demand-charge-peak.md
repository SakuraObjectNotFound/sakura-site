---
title: "Shave the tallest bar. How much comes off the bill?"
description: "Rebuild interval demand from fifteen-minute energy and explore how the runner-up peak, recharging and billing terms change a sample two-part bill."
pubDate: "2026-12-27"
tags: ["Power markets", "kW", "Demand charge", "Metering"]
featured: false
draft: false
summaryZh: "看一张模拟两部制账单。用十五分钟电量还原区间需量，找出第二高峰、补电和计费口径怎样改变月末结果。"
---

The tallest bar on screen finally fell by 100 kilowatts. Someone with a calculator was quick off the mark. A hundred times thirty gives three thousand. Before anyone could celebrate, the perennial runner-up became the champion.

Let it stand there for a moment. We need to open the bill and find where that three thousand came from.

## Check whether the charge exists

Energy purchased and a charge based on capacity or demand answer different questions. China’s NDRC circular 526 of 2023 discusses single-part and two-part pricing and demand charges. It took effect on 1 June 2023. We use it as historical background for the terminology. For a particular customer today, identify the region, applicable tariff for the billing period, contract and actual statement.

Invent a simple contract. Each month take the highest average import power at the grid connection over fixed fifteen-minute windows. Charge 30 yuan per kilowatt per month on that value. No minimum billing demand or other constraints. Each hour has four fixed windows starting at minutes 00, 15, 30 and 45. They meet at the edges without overlapping. Changing any of those terms could change the exercise. In particular, a capacity-based charge would need a different calculation.

## Find the winner in four readings

Suppose these are the four largest intervals of the month. All others are below 650 kilowatts. The first column gives interval starts. The differences and multipliers have already been checked. Each energy figure is the grid import for that quarter hour.

| Interval start | Import | Mean power |
| --- | --- | --- |
| Day 3, 10:15 | 200 kWh | 800 kW |
| Day 8, 14:30 | 195 kWh | 780 kW |
| Day 21, 09:00 | 185 kWh | 740 kW |
| Day 29, 16:45 | 170 kWh | 680 kW |

Fifteen minutes is one quarter of an hour. Divide 200 by one quarter to get 800 kilowatts. Multiply the monthly maximum by the assumed rate and the original charge is 24,000 yuan. Look at the dates. First and second are five days apart. Zooming into day three will never reveal the bar on day eight.

A screenshot might show an instantaneous spike of 1,000 kilowatts. Suppose one minute holds at 1,000 while fourteen run at 700. The window average is 720 kilowatts. Instantaneous peaks can matter in operations. This billing example has its own stopwatch.

## Move the leader down the list

Change only the spreadsheet. Reduce the first interval’s import by 25 kilowatt-hours. That cuts its average by 100 kilowatts, from 800 to 700. The new billing peak is 780. The charge becomes 23,400 yuan, saving 600 on this item. The calculator’s extra 2,400 was hiding in second place.

Reduce the second interval by 25 as well. Its 780 falls to 680. Third place takes over at 740, giving a charge of 22,200 yuan. The total reduction from the original is 1,800. If the same highest value occurred ten times and you changed nine of them, the tenth could still win.

## Keep the repayment out of first place

Assume the 50 kilowatt-hours displaced across those two intervals came from a simulated store. Restoring its initial state takes 55 kilowatt-hours at the same boundary. The assumed round-trip efficiency is 50 divided by 55, about 90.9 percent.

Find a quarter hour originally averaging 600 kilowatts. Put all 55 kilowatt-hours there. The additional average power is 220 kilowatts, producing a fresh peak of 820 and a charge of 24,600 yuan. After carefully drawing two shorter bars we have drawn a taller one ourselves. This is a counterexample on paper. We have made no claim that a real asset could recharge in that interval.

Draw a second version with four separate low-load windows, each originally at 600 kilowatts. Add 13.75 kilowatt-hours to each. All four reach 655 kilowatts and the highest remains 740. Both versions buy the same additional energy, yet this charge differs by 2,400 yuan. Total cost still needs interval energy charges, loss accounting, equipment constraints and the other items on the bill. We are a long way from a return estimate.

## Before you return the three-thousand-yuan screenshot

Give the chart designer a specific test. Raise day eight to the same 200 kilowatt-hours as day three, then reduce only day three. Show both the reduction in the selected interval and the change in monthly billing demand. The first should read 100 kilowatts and the second zero. If both read 100, follow the report back to the point where it narrowed the date range.

Another easy table to overlook is the calendar of data coverage. Lose the whole of day eight and even the original peak of 800 becomes uncertain. Qualifying the maximum as applying to observed intervals is more responsible than booking a saving before month end.

## Sources

- [NDRC · Circular 526 of 2023, historical reference](https://www.ndrc.gov.cn/xxgk/zcfb/tz/202305/t20230515_1355747_ext.html)
- [NDRC and NEA · Electricity market metering and settlement rules](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20533)

## Reflections

This competition has a peculiar rule. First place can work very hard to shrink, yet the name on the certificate stays undecided until the month ends. I would give silver and bronze a place on the dashboard, complete with the dates they showed up.

## A question to consider

Change one term. The fifteen-minute window now advances every five minutes. Are totals for fixed quarters enough to reconstruct every candidate peak? What resolution would you request for a new calculation?
