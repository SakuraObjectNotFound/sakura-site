---
title: "Two outage tickets total three hours. Where did half an hour go?"
description: "Merge overlapping outages on a one-day timeline, then account for reduced power and planned maintenance."
pubDate: "2026-12-27"
tags: ["Energy storage", "Availability", "可用率"]
featured: false
draft: false
summaryZh: "在一天的时间轴上合并重叠停运，再把半功率运行和计划检修分别算进去。"
---

A storage facility has planned maintenance from 08:00 to 10:00. A separate outage for another reason runs from 09:30 to 10:30. Both tickets say the entire facility cannot provide discharge service. One lasts two hours and the other one.

The daily report records two and a half hours. Draw six half-hour boxes from eight to eleven and shade the tickets in different colors. The missing half hour leaves a particularly dark patch.

## Each minute passes once

Our simulated facility has a rated discharge power of 2 MW. Take a 24-hour day from midnight to midnight. Outside the records below, it can offer its full rated power for the agreed service. Energy and service-duration conditions have been verified separately. This exercise considers available power alone.

| Time | Available power | Record |
| --- | --- | --- |
| 08:00–09:30 | 0 | Planned maintenance |
| 09:30–10:00 | 0 | Both tickets apply |
| 10:00–10:30 | 0 | Second outage continues |
| 18:00–19:30 | 1 MW | Half power available |
| Other 20 hours | 2 MW | Full capability |

Merging the two morning records gives an interruption from 08:00 to 10:30, or two and a half hours. Keep both durations for an analysis of causes. For whole-site service loss, deduct 09:30 to 10:00 only once.

The paper method also works for records crossing midnight. Clip each ticket to today’s window and sort by start time. Write the first interval in the margin. If the next ticket starts at or before that interval’s end, keep the later of the two end times in the margin. If it starts later, record the completed interval and begin a new one.

Try inserting a short ticket from 08:30 to 09:00 between the original two. Your margin still reads 08:00 to 10:00. Compare the 09:30 start with that 10:00 end. Using only the preceding ticket’s 09:00 end would invent a half-hour gap.

## Where do the evening hours belong?

One question asks whether the facility can contribute anything at all. Deduct two and a half hours from the day and 21.5 remain. Divide by 24 for about 89.58%. The evening earns full credit under this rule.

Another question requires all 2 MW. Deduct the evening’s 1.5 hours as well and 20 hours remain, or about 83.33% at full capability.

A third approach gives proportional credit. Twenty hours at 2 MW plus 1.5 hours at 1 MW gives an available-power area of 41.5 MWh. Divide by 48 MWh, the area at rated power throughout, for about 86.46%. Equivalently, convert 1.5 hours at half power to 0.75 hours at full power.

This area measures capability over time. Stored energy is finite and charging may be needed. The calculation does not establish that 41.5 MWh was delivered today. An idle but available facility may read zero on a power meter. Check equipment status, reported capability and outage records to determine availability.

Shade half of each of the three evening boxes. The missing area equals one and a half boxes, or forty-five minutes at full capability.

## Take maintenance out of the assessment

Suppose an internal rule excludes 08:00 to 10:00 and gives credit for any contribution during the remaining hours. The denominator falls from 24 to 22. The first half hour of the other ticket also falls inside the excluded period. Only 10:00 to 10:30 remains unavailable within the assessment.

Subtract half an hour from 22 to get 21.5 available hours. Divide by 22 for about 97.73%. The site gained no working time compared with our first measure. The denominator changed. Removing maintenance from downtime while retaining all 24 hours in the denominator would give credit for excluded hours.

These definitions are illustrations. A real agreement determines how to handle planned maintenance, external causes and missing communications. Keep an “unverified” category for periods without enough information.

## Sources

- [US DOE, Battery Energy Storage System Evaluation Method, evidence needed for availability](https://www.energy.gov/sites/default/files/2024-01/bess-evaluation-method.pdf#page=14)
- [NERC GADS 2024, Appendix F, availability and derating indices](https://www.nerc.com/globalassets/programs/rapa/gads/conventional/appendix_f_equations_2024_dri.pdf#page=7)

## Reflections

Both tickets belong in the file for 09:30 to 10:00. Delete one and a cause disappears. Add them directly and half an hour appears. The number of records to keep and the minutes to count deserve separate answers.

## A question to consider

Suppose the service window runs only from 17:00 to 20:00 with a 1.5 MW minimum. How many minutes qualify today? What score results if credit is proportional to the power requirement met, capped at full credit?
