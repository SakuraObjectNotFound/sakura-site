---
title: "The cold store with two names on a virtual power plant roster"
description: "Audit four resource entries and two quarter-hours to catch duplicate aggregation, limited availability and a shortfall hidden by an average."
pubDate: "2026-12-27"
tags: ["Power markets", "虚拟电厂", "资源聚合"]
featured: false
draft: false
summaryZh: "核对四份资源登记和两个十五分钟时段，找出重复聚合、可用时间不足和平均数遮住的缺口。"
---

One page lists “East Bank Store No. 1”. The next says “Fresh Distribution Centre Cold Store”. The landlord named the building. The tenant printed the second name on delivery notes. Both contacts picked up the phone and agreed to help for half an hour that afternoon. The clerk has two signed forms.

At two o'clock a virtual power plant wants to reduce the combined power drawn by its resources. Do two forms give it twice the flexibility?

## Where is the plant?

Walk down this fictional roster. The cold store is east of the river. A bus depot is across the street. An industrial park has a storage facility. Each serves its own purpose and owner. Coordination requires someone to know what can change, when and for how long, to receive requests, allocate tasks and collect execution records. A virtual power plant uses communications and control technology to aggregate dispersed resources and participate as a coordinated entity in system operations and markets.

We will audit a paper demand response event. From 14:00 to 14:30, average grid demand must fall at least 180 kW below a supplied normal level in **each** fifteen-minute interval. Every contribution is measured in the same direction. The storage entry already represents the reduction in grid imports at its site. The metering boundaries have been checked for overlap except for the two cold store forms.

## Different names, matching IDs

| Registered name | Resource ID | First quarter (kW) | Second quarter (kW) |
| --- | --- | ---: | ---: |
| East Bank Store No. 1 | Store 7 | 100 | 100 |
| Bus depot | Bus 3 | 60 | 60 |
| Park storage | Battery 2 | 40 | 0 |
| Fresh Distribution Centre Cold Store | Store 7 | 100 | 100 |

Simply summing the list gives 300 and 260 kW. Follow the matching IDs and both store forms lead to the same equipment and meter, with overlapping times. We have verified that they describe the same flexibility. Check the scope and validity of both authorizations and retain one valid relationship for the calculation. If authority is disputed, flag the 100 kW as unconfirmed until the dispute is resolved.

Suppose verification is complete and the cold store counts once. Three independent resources remain. The first interval totals 200 kW and the second just 160. The average is exactly the requested 180. A tick beside the half-hour summary would hide the missing twenty until the last quarter of an hour.

The important word is “each”. The first interval's spare twenty cannot fill the second interval. Even at full available delivery, the reduction in grid energy is two hundred times a quarter plus one hundred and sixty times a quarter, exactly 90 kWh. The energy total works. The largest reduction sustainable across both intervals is only 160 kW.

## Put a date on the roster

Suppose the park storage agreement expired yesterday. Its device still sends a heartbeat. Can this row be used today? Stop at the agreement date. Telemetry demonstrates a working data link. It supplies no authority for someone to represent that resource in today's event. Remove the row and both intervals fall to 160 kW. A reviewer can mark the gap and revisit it when valid documentation arrives.

After the event, available figures still need to be compared with delivery. Collect the required baselines and readings, aggregate matching intervals, check gaps and duplicates, and apply the event's assessment rules. A phone photo of a success message rarely has room for that evidence.

The NDRC and NEA issued their national guidance on accelerating virtual power plant development in March 2025 and published it in April. Items 7 and 8 address simultaneous aggregation by multiple virtual power plants and duplicate participation while aggregated. Spot aggregation generally requires a common clearing node, subject to conditions allowing exceptions. The NEA registration rules took effect on publication in September 2024 for five years. The July 2026 event, IDs and per-interval threshold are fictional.

## Sources

- [NDRC and NEA, Guidance on Accelerating Virtual Power Plant Development, No. 357 of 2025](https://www.ndrc.gov.cn/xxgk/zcfb/tz/202504/t20250411_1397162_ext.html)
- [NEA, Basic Rules for Electricity Market Registration, No. 76 of 2024](https://zfxxgk.nea.gov.cn/2024-09/13/c_1212399683.htm)

## Reflections

The landlord knows the building. The tenant knows the goods. Both forms look conscientious if you check only names and phone numbers. The question I needed was much shorter. At two o'clock, how many meters are measuring that load?

## A question to consider

A separate resource can contribute 25 kW only in the second interval. Assume all three original authorizations remain valid and the addition is verified. What is the highest common commitment across both intervals? If the new resource shares the depot's main meter, what further evidence is needed?
