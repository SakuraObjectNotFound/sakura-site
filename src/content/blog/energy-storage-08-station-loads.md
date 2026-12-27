---
title: "The battery rests for half an hour. The site meter keeps moving."
description: "Read two meters through discharge and standby to separate exports, imports and net delivery."
pubDate: "2026-12-27"
tags: ["Energy storage", "计量", "Metering"]
featured: false
draft: false
summaryZh: "跟着两块电表走过一段放电和一段待机，把送出、购入、净送出三笔数分清。"
---

Choose a title for the last line of a simulated meter sheet. The choices are energy exported, energy purchased and net energy delivered. To make the check easy, limit the sheet to one hour from three to four in the afternoon.

The AC meter nearest the battery registers 50 kWh of discharge. At the gate, exports rise by only 47 kWh. Copy the import register too and another 1 kWh appears. Can we account for the missing three and the extra one together?

## The station needs electricity too

Battery operation generates heat. Temperature control equipment helps maintain suitable working conditions. Monitoring, communications, controllers and lighting also need power. These loads can continue while the battery is idle. We call electricity used to operate the facility itself station consumption.

Draw a horizontal line. At the left are the converter’s AC terminals, followed by meter one. In the middle, a branch feeds station equipment. Meter two sits at the right edge where the site meets the outside world. Assume no other generation or users, and ignore wiring and transformer losses between meters. Both meters have separate directional registers and synchronized clocks.

An arrow to the right means export. An arrow to the left means supply from outside. Write those directions in the margin. Sign conventions vary, so we will copy the two registers separately.

## Read the hour in halves

For thirty minutes the converter supplies a steady 100 kW. The station branch draws a steady 6 kW, so the gate meter sees 94 kW of export throughout. Multiplication by half an hour gives 50, 3 and 47 kWh. That explains the three missing from the export register.

Could we still record zero imports if we only knew the average station load? Suppose the station used 180 kW for the first minute and nothing for the other 29. It would still consume 3 kWh. In that first minute, though, it would import 80 × 1/60, about 1.33 kWh. Net export would stay at 47 kWh while both directional readings changed. Keep the steady 6 kW assumption for the rest of the exercise.

For the next thirty minutes there is no battery charging or discharge. Monitoring, temperature control and other station loads still need 2 kW. Power now comes from outside, supplying 1 kWh in half an hour. Both registers on the first meter stand still while the second meter’s import register advances.

| Interval | AC discharge | Station use | Export | Import |
| --- | --- | --- | --- | --- |
| 15:00–15:30 | 50 kWh | 3 kWh | 47 kWh | 0 |
| 15:30–16:00 | 0 | 1 kWh | 0 | 1 kWh |
| Total | 50 kWh | 4 kWh | 47 kWh | 1 kWh |

For net delivery, subtract the 1 kWh imported from the 47 exported. The answer is 46 kWh. Alternatively subtract all 4 kWh of station use from the first meter’s 50. The answers agree because our drawing includes all branches and omits losses.

Label the totals carefully. Exports were 47, imports 1 and net delivery 46 kWh. Reporting 46 as exports lets a later purchase rewrite the earlier export record. Subtracting station use again from 46 gives the cooling equipment a second helping.

Balance the two sides for the hour. The converter supplies 50 kWh and outside purchases add one, totaling 51. External users receive 47 kWh and station equipment uses four, also totaling 51. This check preserves both directions.

## What survives in a net total?

Erase the dividing line and keep just 46 kWh of net delivery. Another fictional site exports 46 kW continuously for an hour and imports nothing. Its hourly total looks identical. Asked whether the site depended on outside supply at any point, the two operators would give opposite answers.

For an audit retain cumulative readings by direction and the time each was taken. Subtract consecutive readings to obtain interval energy. A replacement or reset requires records to join the two periods. Draw any independent supply for station equipment too.

Public project reviews sometimes list overall efficiency, storage loss rate and station consumption rate separately. Check denominators, measurement points and reporting periods before comparing percentages. Four divided by fifty gives 8% for station use relative to AC discharge in this particular hour. It would be a poor basis for judging another station over a year.

## Sources

- [US DOE, flows hidden by net interval data, §5.5](https://www.energy.gov/sites/default/files/2024-01/bess-evaluation-method.pdf#page=19)

- [Zhongshan Development and Reform Bureau, efficiency indicators for a storage project](https://www.zs.gov.cn/fgj/xmspxx/jnsc/content/post_2632333.html)
- [Huadu District Development and Reform Bureau, auxiliary facilities and energy paths](https://www.huadu.gov.cn/zfxxgkml/gzshdqfzhggj/content/mpost_11093574.html)

## Reflections

The most interesting kilowatt-hour arrives while the battery is idle. Dropping every zero-power row from a battery chart saves space and removes half the evidence about station consumption.

## A question to consider

Suppose a separately metered external branch supplies the second half hour of station use, bypassing the original gate meter. What net delivery does the original meter show? What is the result across all external connections combined?
