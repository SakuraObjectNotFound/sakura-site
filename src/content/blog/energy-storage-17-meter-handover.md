---
title: "The meter went from 9998 to 3. Are we sure that means five?"
description: "A rollover, replacement, late record or scaling error can hide behind two numbers. Rebuild each interval from the handover record."
pubDate: "2026-12-27"
tags: ["Energy storage", "Metering", "kWh", "Data quality"]
featured: false
draft: false
summaryZh: "同一对数字，可能来自计数回绕、换表、补传或错用倍率。拿交接单把每段电量复算到能说清来路。"
---

Here are two numbers, 9998 and 3. One person subtracts the former from the latter and gets negative 9995. A quicker colleague adds ten thousand and gets five. Someone else takes the absolute value and sets an all-time production record for a rather small station.

Hold on to all three answers. A simulated handover slip changes the question.

## The little box cropped out of the photograph

The meter reading is the cumulative figure you see at a given time, like the number on an odometer. The register is where the meter keeps that figure. Both pictures were cropped down to the digits. Widen the frame to the left for the meter ID and to the right for the register name and unit. Import and export can have separate registers. We will follow export only, in kilowatt-hours, initially with a multiplier of one.

Can the register wrap? Some interfaces display four digits while the underlying system stores a longer value. If the full readings are 9998 and 10003, simply subtract them. The screen does not determine the range of the instrument.

Now suppose the documented register runs from 0000 through 9999 and wraps to 0000. There was no reset. Both photos show the same meter, direction and measurement basis. They are half an hour apart. In this example a verified limit at the metering point is 20 kilowatts, or at most ten kilowatt-hours in that interval. A second lap is impossible. One unit takes us from 9998 to 9999, another to 0000 and three more to 0003. Now we can defend five.

## Are we looking at the same meter?

Change the evidence. Meter A left and meter B arrived. The day report calls both of them East Gate. Its export retained only that friendly name. These fictional readings assume a continuous handover with neither overlap nor an unmetered gap.

| Time | ID | Event | Register |
| --- | --- | --- | --- |
| 14:00 | A | Window opens | 9998 |
| 14:12 | A | Handed over | 9999 |
| 14:12 | B | Accepted | 1 |
| 14:30 | B | Window closes | 3 |

A advanced one unit. B went from one to three, contributing two. Their total is three. The initial unit on B belongs elsewhere. The outer photos are unchanged. Putting the two middle ones back turns five into three.

Cover the opening reading on B. How much can you still confirm? The one unit on A has evidence. B has only a final reading. Assuming a replacement starts at zero sounds plausible, yet the slip itself provides a counterexample. Recording a missing opening reading as zero contribution would let the dashboard declare the interval complete.

## A sort can manufacture a replacement

A reading taken at 14:08 gets stuck in transit and arrives at 14:20. Sort by arrival and the old meter appears to have returned for an eight-minute shift. Show measurement time beside arrival time. Use the ID and its validity period to assign the reading before examining the timeline. If the device clock is also suspect, mark a conflict. Arrival order cannot fix it.

Scaling offers another surprise. In this example, the primary side is the line carrying power. The secondary side supplies a scaled-down signal to the meter. Suppose an auxiliary feed reports a secondary-side difference of 2 kWh with a documented multiplier of 5. That gives 2 × 5 = 10 kWh on the primary side. Another export already contains that primary value of 10 kWh. Multiplying again gives 50 kWh. Keep raw readings, units, multiplier, conversion status and record version together. A multiplier change in the middle calls for a split at its effective time. This exercise concerns data interpretation. Qualified personnel handle physical metering work.

Give the reporting team three fixtures. Keep the handover intact for a total of three. Repeat the opening row for B twice and expect the same total. Then move A’s end to 14:16 while B still starts at 14:12. Are the four extra minutes clock skew, late paperwork or two channels measuring simultaneously? Have the system flag those four minutes. Nobody needs to invent a plausible number.

Shuffle the rows before importing. If measurement times are reliable and identities and versions are unchanged, sorting should recover the same result. This also catches programs that quietly depend on file order.

## Leave a line someone can question

Hand over the evidence at each boundary, the energy you can confirm and the facts still missing. Give corrections new versions and link summaries back to their original slips. Articles 24–26 of the electricity market metering and settlement rules issued by China’s NDRC and NEA, effective 1 October 2025, address measurement and missing or erroneous data. The four-digit range and handover calculation above are teaching assumptions. Actual billing disputes depend on applicable rules, instrument records and the data confirmed by responsible institutions.

## Sources

- [NDRC and NEA · Electricity market metering and settlement rules](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20533)

## Reflections

East Gate is a thoughtful name. Everyone knows where to go. The trouble is that East Gate stays East Gate when a meter leaves. The string of digits we kindly spared people on screen can take half a day to recover from the handover files at month end.

## A question to consider

If you could keep one more handover photo, what should be in the frame together? If both meters ran for ten minutes, what evidence would tell you which reading to count?
