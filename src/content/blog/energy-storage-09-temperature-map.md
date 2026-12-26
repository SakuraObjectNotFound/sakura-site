---
title: "Two temperature maps average 28 °C. Which deserves a closer look?"
description: "Use four sensors to see how averages, temperature spread and sampling time change the interpretation of cooling data."
pubDate: "2026-12-27"
tags: ["Energy storage", "温度", "Thermal"]
featured: false
draft: false
summaryZh: "四个测点换两种排法，观察平均数、温差和采样时间怎样影响对电池热管理的判断。"
---

Write 27, 28, 28 and 29 on four slips of paper and take their average. Now borrow a little from each of the first three, changing them to 25, 26 and 27. Give everything borrowed to the last slip. It now reads 34. The average has barely stirred. In fact it is identical.

Imagine four temperature readings in a battery cabinet, all in degrees Celsius. A dashboard with room for one number displays 28 both times. If another line became available, what would you put there?

## Give the slips a seating plan

These fictional historical temperatures establish no operating limits. Two identical simulated cabinets have comparable sensors at locations A through D, sampled at the same time. Each measures cell surface temperature. Outside air temperature has its own record.

| Cabinet | A | B | C | D | Mean | Max minus min |
| --- | --- | --- | --- | --- | --- | --- |
| One | 27 | 28 | 28 | 29 | 28 | 2 |
| Two | 25 | 26 | 27 | 34 | 28 | 9 |

The warmest and coolest locations differ by two degrees in cabinet one and nine in cabinet two. For a look at uniformity, enlarge the second map. I would use the extra line for both extremes and their locations. A spread of nine again tomorrow would tell us little about whether D was still the warmest.

Swap A and D in cabinet two. Mean, maximum, minimum and spread stay put while the spatial pattern reverses. A location map lets us ask whether one side repeatedly runs warmer or a reading consistently follows a particular sensor identifier.

A time series for each location adds another view. Converging lines mean the readings are getting closer. If all lines rise together, heat conditions may be changing even with a constant spread.

## Where heat comes from and where it goes

During charging and discharge some energy becomes heat. In a simple resistance model, heating power equals current squared times resistance. Double the current at constant resistance and this contribution quadruples. Cells have other sources of heat and can store heat temporarily. Temperature does not instantly rise by the same factor.

Heat can travel through several paths into air or coolant and be carried away by thermal management equipment. Coolant routes, thermal contact and surroundings can shift the timing of temperature changes at different locations. A surface sensor describes its own location. It gives limited evidence about temperatures inside the cells.

Compare current, starting temperature, ambient temperature and cooling system records over the same interval before evaluating cooling performance. A minute of data makes a poor comparison if cabinet two has just experienced high current while cabinet one has been resting.

## Set D’s clock back ten minutes

Attach sampling times to the second row. A, B and C all came from 14:10. The 34 °C reading at D was last received at 14:00. The dashboard clock at 14:10 showed a refresh time. The nine-degree spread has lost its footing.

Suppose the missing simultaneous reading at D arrives at 28 °C. The corrected row is 25, 26, 27 and 28. The total is 106, the average 26.5 and the spread three degrees. Keep the old 34 in the 14:00 row alongside its original companions.

If the missing reading never arrives, the three valid sensors average 26 °C with a spread of two degrees. Label the result “three readings only, D missing.” Filling the gap with zero invents a freezing point. Carrying the old reading forward can suggest that 34 °C persisted for ten minutes. The two methods tell different stories.

These data help identify which records to check next. They establish neither a fault nor normal operation. Sensor placement, data quality and applicable equipment conditions still need qualified review.

## Sources

- [OSTI · Electro-thermal modelling and component analysis of a stationary battery container](https://www.osti.gov/biblio/1409737)
- [MathWorks, Battery pack thermal management model](https://www.mathworks.com/help/simscape-electrical/ug/lithium-pack-cooling.html)

## Reflections

The slip marked 34 first changed seats and then changed time. The number stayed put. The little labels traveling with it decided where the reader would look.

## A question to consider

Tomorrow both cabinets have the same average and spread over a comparable interval. To tell whether the hottest location stays on one side, what fields would you retain alongside the maximum? How would you record a tie between two sensors?
