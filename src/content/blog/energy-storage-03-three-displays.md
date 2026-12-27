---
title: "Three power readings on one screen. Which one counts?"
description: "Trace a 500 kW plan, a 420 kW battery limit and a 396 kW reading to the EMS, BMS and PCS."
pubDate: "2026-12-27"
tags: ["Energy storage", "BMS", "PCS", "EMS"]
featured: false
draft: false
summaryZh: "同一刻的计划是 500 千瓦，电池允许 420，变流器显示 396。顺着数据来处读懂 EMS、BMS 和 PCS。"
---

A campus dashboard refreshes once a minute. At two in the afternoon the left column reads 500 kW, the middle 420 kW and the right just 396 kW. In this simulation the printer lost the entire header row. All three units came out beautifully.

Before averaging the numbers for a generation report, recover the headings.

## Who knows about tomorrow’s extra lunch?

The cafeteria has accepted a booking and will need a few extra electric cookers tomorrow. The energy management system, or EMS, can take that information into account. It has demand forecasts, schedules and equipment status. It can plan when the battery should meet some of the load and when to conserve energy for later. The 500 kW came from an advance discharge schedule.

The battery management system, or BMS, follows cell voltages, temperatures and battery current. Measurements and models help estimate remaining charge and report charging and discharging capability. The BMS needs no details of the menu. The middle column is the maximum DC power the battery allows under current conditions.

The discharging battery supplies direct current (DC), which flows in one direction. The campus uses alternating current (AC), which reverses direction periodically. The power conversion system, or PCS, sits between the two. During discharge it converts DC energy into AC energy. During charging the energy flows the other way. The right column gives average measured active power at the AC terminals over this minute. Active power tells us the rate of energy transfer, which we will use to calculate energy.

Only the third value belongs in the actual AC output field. Real designs may distribute functions among several controllers. A battery might report a current limit alone. Check the field definitions for the particular system.

## Where did 104 kW go?

Assume all three figures apply to the minute beginning at two, with a constant limit and positive values for discharge. Take conversion efficiency as 96% for this interval and ignore other losses. The schedule refers to the AC terminals too.

| Record for this minute | Power | Location |
| --- | --- | --- |
| Scheduled contribution | 500 kW | AC terminals |
| Discharge limit | 420 kW | DC terminals |
| Actual contribution | 396 kW | AC terminals |

Translate the middle column to the location of the right one. Multiplying 420 by 0.96 gives 403.2 kW. The battery limit and conversion losses alone place the schedule out of reach. That accounts for 500 minus 403.2, or 96.8 kW of the gap.

Another 7.2 kW separates that ceiling from the actual reading. The record says nothing about the target received by the converter or its own available capacity. Treating a ceiling as a commitment would lay all the blame on the converter. Suppose a synchronized DC measurement arrives at 412.5 kW. Multiplying by 0.96 gives exactly 396. The energy balance checks out. Why only that much was supplied remains open.

## Give the minute a starting point

Switch to the phone. A faint line under the middle value says “Last updated at 13:57.” Which conclusions still hold?

The 396 kW average over one sixtieth of an hour still gives 6.6 kWh. The 500 kW plan stands. What we have lost is evidence that the 420 kW limit used to explain the gap still applied at two. Three numbers can share a screen without sharing a measurement interval.

Add start and end times, the schedule version, the validity period of the limit and the measurement point. The next reader can then tell which figures go together. A question about reduced grid purchases would also require the campus boundary meter and changes in campus consumption.

## Sources

- [College Physics §20.5, alternating and direct current](https://pressbooks-dev.oer.hawaii.edu/collegephysics/chapter/20-5-alternating-current-versus-direct-current/)

- [Yuxi project filing, battery, conversion and management systems](https://www.yuxi.gov.cn/u/cms/yxszfxxgk/202504/03112712jzly.pdf#page=57)
- [Qingxin project filing, converters, energy management and scheduling](https://www.qingxin.gov.cn/attachment/0/186/186313/1618389.pdf#page=18)

## Reflections

A printer that swallows a header gives us a chance to print it again. Once the figures move to another sheet with a single field called “power,” we may lose even that chance. The small grey timestamp deserves to travel too.

## A question to consider

In the next minute the schedule stays the same. The battery limit is already expressed on the AC side at 450 kW. The converter averages 440 kW AC. Which calculation can you skip? Which two timestamped records would help distinguish an updated schedule from a failure to follow it?
