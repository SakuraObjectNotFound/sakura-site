---
title: "Every power reading is right. Where did two kilowatt-hours go?"
description: "Hand-calculate energy over three unequal intervals. Drop a row, repeat one and cross the hour to see when an ordinary average misleads."
pubDate: "2026-12-27"
tags: ["Energy storage", "kW", "kWh", "Telemetry"]
featured: false
draft: false
summaryZh: "拿三段长短不一的模拟功率，手算半小时的电量。试试漏一行、重复一行和跨整点，找出平均数什么时候会骗人。"
---

I was looking for a shortcut. Average the power readings, multiply by half an hour and let the daily report go home.

Three numbers from a simulated station add up to 60. The average is 20 kilowatts. Half an hour gives 10 kilowatt-hours. Across the room the meter has moved from 812 to 824, a difference of 12. Two missing units hardly make a scandal. The awkward part is that every number in the source file checks out. Even the decimal point has an alibi.

## Give the average a little room

Widen the table. The original view hid the end times. Each row here gives **average active power over its own interval**. Export is positive and there is no reverse flow during these intervals. Power and meter readings share a clock and measurement point. The primary-side values already reflect the actual power and energy on that line. No further multiplier is needed. Each interval starts where the previous one ends, with no double counting at the seam.

| Start | End | Mean power | Duration | Export |
| --- | --- | --- | --- | --- |
| 09:45 | 09:50 | 12 kW | 5 minutes | 1 kWh |
| 09:50 | 10:05 | 36 kW | 15 minutes | 9 kWh |
| 10:05 | 10:15 | 12 kW | 10 minutes | 2 kWh |

Divide minutes by 60 before multiplying. The middle row alone contributed 36 kilowatts for a quarter of an hour, or 9 kilowatt-hours. The three give 12. Divide that by half an hour to get a mean power of 24 kilowatts. The shortcut quietly gave each row ten minutes. It took five away from the busiest row.

Draw six boxes of five minutes each. The first row occupies one box, the middle three and the last two. Write 12, 36, 36, 36, 12, 12 across them. Now an ordinary average works. In a spreadsheet you can multiply each row by its own duration and add the energies. The sketch shows who got how many votes.

## Draw the hour through row two

The daily total agrees. The hourly totals are still arguing. One analyst assigns the middle row to nine because it began at 09:50. Another assigns it to ten because the completed message arrived at 10:05.

Add one assumption for a moment. Power held at 36 kilowatts throughout the middle row. Ten minutes before the hour account for 6 kilowatt-hours, five after for 3. With the outer rows that gives 7 and 5 in the two hourly buckets.

Erase the assumption. Let the first ten minutes run at 30 kilowatts and the last five at 48. The interval still contributes 9 and still averages 36. Yet now the hourly buckets receive 6 and 6. The fifteen-minute mean alone cannot distinguish those histories. Label a time-proportional split as an estimate or obtain the register at the hour.

## Delete a row, then duplicate one

Remove the middle row. We can confirm 3 kilowatt-hours in the fifteen observed minutes. Coverage is one half. The other fifteen minutes are missing. If both meter endpoints remain reliable, subtraction recovers 9 for the gap but still cannot allocate it across the hour. Without the endpoints the report needs a blank. Filling it with zero certifies that the plant sat idle without evidence.

Put the middle row back twice. A naive sum reports 21 kilowatt-hours over a forty-five-minute half hour. Energy alone might pass unnoticed. Interval coverage gives the game away. Match the measurement point, direction, interval and data version. Keep one copy of an identical retransmission. Preserve the origin of conflicting versions and resolve them against the correction record. Arrival order does not settle a dispute.

With just three instantaneous readings we have even less evidence than the original table. Carrying a value forward or interpolating between points yields an estimate. Smoothing a chart does not install an extra meter.

Give the daily report one awkward test. Shift both ends of the middle row five minutes earlier without changing power. Durations still sum to thirty minutes, but there is a five-minute overlap near the beginning and an equal gap later. Lay the intervals on the same ruler. Their union covers only twenty-five minutes. The union catches what adding durations missed. Choosing which overlapping row to trust still needs version or recovery evidence.

## Can the calculation settle an account?

This is a simulated operations report. The Chinese electricity market metering and settlement rules issued by the NDRC and NEA took effect on 1 October 2025. Articles 10 and 24–26 address settlement periods, reading schedules and responsibility for unavailable data. A line interpolated on your laptop has no automatic standing in settlement. Keep raw intervals, coverage, allocation assumptions and recovery versions so a colleague can reproduce the calculation.

## Sources

- [U.S. EIA · Measuring electricity](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php)
- [NDRC and NEA · Electricity market metering and settlement rules](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20533)

## Reflections

I would gladly spare a narrow column for “we saw fifteen minutes of this half hour.” It has more to say than the neat four decimal places next door. Especially when everyone is asking for the report right now.

## A question to consider

You can afford one extra reading to split the nine and ten o’clock buckets accurately. When would you take it, and would you record power or cumulative energy? What if the meter changed at that instant?
