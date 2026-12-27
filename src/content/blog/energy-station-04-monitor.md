---
title: "A message came in ten seconds ago. Why is the power reading still stale?"
description: "Sort eight reports from a box factory into a chart and a live display. Count usable samples over six minutes and leave the next shift a lead on two conflicting records and one missing reading."
pubDate: "2026-12-27"
tags: ["Commercial energy storage", "Data quality", "Monitoring"]
featured: false
draft: false
summaryZh: "把纸箱厂的八条记录分给曲线和看板，算出六分钟里有几笔可用。交班时，给冲突的两行和没来的那一行各留个去处。"
---

At 8:50 in the morning the stale indicator is lit next to cabinet A’s power reading at the box factory. A new line appeared in the receipt log ten seconds ago. Put that time next to the words “last received” on the display and the incoming shift might well wonder how ten seconds could already be too old.

Cover the display for a moment. You have eight slips of paper, one per message received. Pick one for the display and a handful for a chart covering the six minutes from 8:40.

## Sort the slips twice

These simulated readings come from one point on the AC side of cabinet A’s converter, all from the same run of the collection program, `r7`. Power supplied to the factory is positive. Power drawn by the cabinet is negative. The program samples instantaneous power on the minute, increasing the sequence number by one each time. Both clocks agree. All times below are Beijing time on December 26.

| Received | Sequence | Sampled | Power in kW |
| --- | ---: | --- | ---: |
| 08:40:03 | 61 | 08:40:00 | −8 |
| 08:42:01 | 63 | 08:42:00 | +12 |
| 08:42:07 | 61 | 08:40:00 | −8 |
| 08:44:02 | 65 | 08:44:00 | +24 |
| 08:44:10 | 63 | 08:42:00 | +16 |
| 08:45:04 | 66 | 08:45:00 | +20 |
| 08:46:03 | 67 | 08:46:00 | +18 |
| 08:49:50 | 62 | 08:41:00 | −4 |

The table is already in arrival order. Keep it and sort a copy by sampling time. The bottom slip, 62, moves all the way up between 61 and 63. Eight minutes and fifty seconds passed before it got here. One sheet tells us when the reading finally arrived. The other tells us where to put the dot on the chart. Neither tells us where it spent those eight minutes and fifty seconds.

If the original sample timestamps end in Z, convert from UTC to Beijing time by adding eight hours and carrying the date forward where necessary. Then line them up with the local receipt log. With only hours and minutes to go on, check that both columns refer to the same day and time zone. A late reading from last night could otherwise turn up on either side of this morning’s shift.

## How many of the six spaces can we fill?

Mark six spaces from 08:40 to 08:46. Include the start and leave the end to the next interval. We write this as [08:40, 08:46). Go by sampling time and we expect 61 through 66. Group the entire batch by measurement point, run and sequence first. A slip with a bad timestamp might otherwise land in a different interval and escape comparison with its partner.

Our exercise counts matching copies once if both sampling time and value agree. If either differs, hold the entire group for review. Keep the originals.

- Both copies of 61 have the same sampling time and value. Count one sample and log one retry.
- One copy of 63 reads 12 and the other 16. Both arrived and we still have nothing to put in that space. If 12 is already on the chart, take the dot off and recalculate the affected figures.
- Sample 64 was due at 08:43. Nobody has seen it by handover. Leave another gap and label this one “missing”. Label 63 “under review”.
- Sample 67 lands at exactly 08:46 and belongs to the next interval. The last arrival, 62, goes back into this one.

We can use 61, 62, 65 and 66. Coverage is 4 out of 6, about 66.7%. The arithmetic mean of those four samples is (−8 − 4 + 24 + 20) ÷ 4 = 8 kW. Multiply 8 by six minutes expressed in hours and you get a plausible 0.8 kWh. We have two empty spaces and no record of what happened between instants. For billing we still need acceptable energy measurements at the agreed metering point.

Suppose a zero pops up when you hover over each gap. Try the calculation again. The numerator is still 32 but the denominator has quietly grown to 6, bringing the mean down to about 5.33 kW. A zero amounts to a claim that the cabinet was neither supplying nor drawing power at that instant.

Now try a different experiment. Suppose the source record later confirms 12 kW for sample 63 and someone finds a copying error in the other version. With that one correction we can use five of the six samples. The mean becomes (32 + 12) ÷ 5 = 8.8 kW. Date this trial sheet separately. At the 08:50 handover we had no such evidence.

## Uncover the display

The last usable sample on our six-minute chart is 66. The display can use every valid sample received by handover. Sample 67 is newer. Show “18 kW supplied, sampled at 08:46”. When 62 arrives, the chart gains a dot. Overwrite the display with the last arrival and even the direction of power flow would change.

For this exercise the stale indicator comes on when the time since the latest valid sample strictly exceeds three minutes. At 08:49:00 the reading is exactly three minutes old and the light is off. At 08:49:01 it comes on. By 08:50 the reading is four minutes old. That slip arriving ten seconds ago did nothing to turn the light off. Keep the last reading on screen with its time and stale flag. Whether the cabinet is still supplying power is an open question.

## Leave the next shift somewhere to start

Here is one possible handover note.

> Cabinet A AC power stale at 08:50. Last valid reading +18 kW at 08:46. The message received at 08:49:50 was sampled at 08:41. Four samples usable in the six-minute report. Compare both copies of 63 with the source record. Trace 64 through collection, forwarding and database writes. Check the absence of newer samples after 08:46 too. Once verified, fill in the history, recalculate and keep both versions of the report.

If the original log contains 64, see whether it ever left the collector. If it reached the receiver too, look at storage and query filters. The next shift can do better than take the same vague report of a gap to everyone along the way.

## Sources

- [OpenTelemetry, event and observation times in the logs data model](https://opentelemetry.io/docs/specs/otel/logs/data-model/)
- [Apache Beam Programming Guide, section 8 on windows, ordering and late data](https://beam.apache.org/documentation/programming-guide/)
- [RFC 3339, Internet timestamps and offsets](https://www.rfc-editor.org/rfc/rfc3339.html)

## Reflections

I’d make those two blank spaces a little bigger. The one on the left has to hold two slips of paper. The one on the right could use a line for someone to jot down how far they got in the search. Give both gaps the same look on a chart and the next shift has to ask all over again.

## A question to consider

At 08:50:10 another copy of 67 arrives. Its sampling time is still 08:46 but the value is +22 kW. Everything else stays the same. Which sample should take over on the display for now? How old is it? Does the earlier six-minute report need to change?
