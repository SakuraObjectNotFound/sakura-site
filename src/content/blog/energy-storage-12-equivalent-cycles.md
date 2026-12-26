---
title: "Three discharges today. Why does the report show 0.8 cycles?"
description: "Follow three discharge records and compare event counts, discharge equivalents and two-way energy throughput."
pubDate: "2026-12-27"
tags: ["Energy storage", "EFC", "Cycles"]
featured: false
draft: false
summaryZh: "沿着三条放电记录，把动作次数、单向电量折算和双向吞吐量折算分开核对。"
---

Morning, afternoon and evening. A simulated storage log records three discharge starts. The daily report adds only 0.8 cycles. Someone hovers over the cell, ready to remove the decimal places so a count will look like a count.

Round today to one and do the same for four more identical days. The report now says five. The original numbers add to four. Leave the decimal point alone while we find out what the field counts.

## Make 100 kWh one unit

A battery can do useful work without covering its entire usable range. To combine many partial uses, choose a common reference and express the activity in equivalent full cycles, or EFC. The reporting instructions determine the actual formula.

Our fictional daily report counts discharge at the converter’s AC terminals against a fixed reference discharge of 100 kWh. Recharging takes place between events, so these are three separate discharges. Multiply average power by duration in each row.

| Period | Average discharge | Duration | Energy out | Equivalent share |
| --- | --- | --- | --- | --- |
| Morning | 40 kW | 30 minutes | 20 kWh | 0.20 |
| Afternoon | 30 kW | 1 hour | 30 kWh | 0.30 |
| Evening | 60 kW | 30 minutes | 30 kWh | 0.30 |

Evening power is twice afternoon power and lasts half as long. Both contribute 0.3. Total discharge is 80 kWh. Dividing by 100 gives 0.8. The log counts events and the report counts reference amounts delivered. Keep both.

Splitting the afternoon hour into fifteen-minute intervals gives four rows for one discharge. Provided none are lost or duplicated, they still sum to 30 kWh. When a daily export contains exactly 96 rows, consider how many quarter hours fit into a day before recording a cycle count.

## Why another sheet says 0.85

The same AC meter records 90 kWh charged that day. A second report describes two-way energy throughput. It adds the magnitudes of input and output and divides by twice the reference energy.

Ninety plus eighty gives 170 kWh. A reference trip allows 100 in and 100 out, making the denominator 200 kWh. The result is 0.85 cycles. The reference defines a unit for counting. It makes no promise that a real battery returns exactly 100 kWh for every 100 received.

Conversion losses and changes in stored inventory across midnight can both affect the difference. Without starting and ending states we cannot attribute the entire 10 kWh difference to losses. Giving charge a negative sign and discharge a positive one produces a net exchange of −10 kWh. That calculation loses sight of the 170 kWh of throughput.

Some studies integrate absolute current over time and compare the resulting ampere-hours with a reference charge capacity. Check whether two EFC reports use ampere-hours or kilowatt-hours. With varying voltage those measures can move differently.

Keep three expected results for a reporting check. There are three events, 0.8 discharge equivalents and 0.85 two-way equivalents. If changing the sampling interval alters the last two, check durations and duplicate data.

## Leave a note for next month

Suppose a test next month finds only 80 kWh deliverable under comparable conditions. With the original 100 kWh reference an 80 kWh discharge still contributes 0.8. A separate report using present capability would count one. Both can be useful. Quietly changing the denominator inside one column makes the historical comparison unreliable.

Document direction, meter location, reference energy, effective dates and rounding. For warranty questions, consult the applicable agreement and manufacturer’s counting rules. Our example describes usage alone. A deep discharge and several shallow ones with equal total energy can involve quite different temperatures, currents and charge ranges.

## Sources

- [Energies, energy throughput and equivalent cycles in frequency response, equation 5](https://www.mdpi.com/1996-1073/16/23/7686)
- [Sustainability, equivalent cycles from absolute current throughput for LFP batteries](https://www.mdpi.com/2071-1050/16/9/3645)

## Reflections

“Eight tenths of a unit” sounds less awkward than “0.8 times.” The extra cycle that turns up on Friday is a good reason to keep the decimal point.

## A question to consider

For six days a battery delivers 15 kWh each day, then nothing on day seven. Keep the 100 kWh reference. How much does the weekly result change if each day is rounded half up to one decimal place before summing, compared with adding the energy first and rounding only at the end?
