---
title: "How much power will the bakery need tomorrow?"
description: "Turn bread orders into a four-hour load forecast and see how a ramp limit can change a day-ahead schedule before the busy hour."
pubDate: "2026-12-27"
tags: ["Power markets", "日前市场", "负荷预测"]
featured: false
draft: false
summaryZh: "从一张订货单推算四小时负荷，分清预测、申报、日前出清和实际计量，并试着排一次受爬坡限制的发电计划。"
---

“Could you move half of tomorrow's eight o'clock bread order up to seven?”

The customer might feel quite accommodating. Same number of loaves, only an hour earlier, and only half the batch. The baker planning the ovens has a new problem. Borrow the baker's pencil and sketch the electricity needed tomorrow morning. That is the vantage point of the day-ahead market.

## Which hour gets the bread?

Take an imaginary operating day in April 2026. From six to ten, lights, refrigeration and other background loads use 20 kWh every hour. Each oven batch adds 10 kWh on average. The two figures absorb preparation, preheating and losses. Assign all baking energy to the scheduled hour and assume enough ovens. This is a demand estimate, with no instructions for operating equipment.

The original plan calls for one, two, four and one batches in successive hours. Move two from hour three into hour two. Add the background 20 to each slot and look for the largest change.

| Hour starting at | 06 | 07 | 08 | 09 |
| --- | ---: | ---: | ---: | ---: |
| Original forecast (kWh) | 30 | 40 | 60 | 30 |
| Revised forecast (kWh) | 30 | 60 | 40 | 30 |

The highest number survives. It arrives earlier. Give someone the total of 160 kWh or even the maximum hourly energy of 60 kWh and they would never know the customer had called.

## Who takes the forecast?

Give the bakery a fictional electricity retailer serving several customers. It gathers plans and historical profiles to estimate combined demand. The bakery's sheet is one input. The quantities, prices or other information the retailer submits under the market rules make up its bid. We assume time allows it to incorporate the change. That depends on the bidding window, contracts and local arrangements.

Can we copy those numbers straight into the day-ahead clearing column? Market operators bring the relevant supply and demand information together, consider generation capability, transmission limits and reserve requirements, and compute the market outcome or schedule. That calculation is called clearing. A single participant's submission cannot determine the system schedule.

Even the question of which generating units must be ready tomorrow has a calculation of its own. Articles 29 and 30 of the national trial rules in force at the time describe reliability unit commitment. Inputs include the system load forecast, planned power transfers between provinces and forecasts of renewable output. The oven schedule can contribute only a tiny part of the picture.

## What if we find out an hour late?

Zoom out to a separate system exercise, this time in megawatts. Average demand in three consecutive one-hour intervals is 40, 70 and 70 MW. There are two sources. A can deliver up to 80 MW but can increase its output by only 10 MW per interval. B moves quickly and can supply up to 30 MW. In the preceding interval A was at 40 and B at zero. For pencil arithmetic we omit reserves and losses and hold power constant within each hour.

Let A cover the first 40 alone. Its ceiling of 80 does little for hour two. Starting from the previous output, A can reach just 50. B must provide the missing 20. In hour three A can reach 60 and B still needs to supply 10. Add the two outputs in each slot and check against demand. A limit on the change in power between adjacent intervals is a ramp constraint.

Suppose B needs an hour's notice. Remember it only in hour two and there will be a hole in the balance sheet. This is the value of looking several intervals ahead. What the bakery actually used will have to come from the agreed metering point after the operating day.

Leave one more sheet at the bakery. Label the columns metering interval, original forecast, revised forecast and actual energy. Suppose the bakery uses 54 kWh from seven to eight. Subtract each forecast from actual energy and the errors are +14 and −6 kWh. Even the sign changes. To investigate a settlement deviation we would still need to know who bid for the load, how it was aggregated and which cleared volume applies.

This is a historical exercise for mainland China. Article 129 of the NDRC and NEA national trial rules on the spot market specified a term from 15 October 2023 to 15 October 2026. Local markets can differ in structure. The exercise reproduces no particular region's bidding deadlines, optimization program or dispatch instructions.

## Sources

- [NDRC and NEA, Basic Rules for the Electricity Spot Market (Trial), No. 1217 of 2023, historical text](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202309/P020230915357678894853.pdf)
- [NDRC Order 20, Basic Rules for Electricity Market Operation, effective July 2024](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20379)

## Reflections

Circle “eight” on an order and draw an arrow to “seven”. It takes half a line. On another person's sheet, someone has to notice that arrow an hour earlier. When we say a forecast was accurate, do we mean that it got the 160 right or that it got seven o'clock right?

## A question to consider

In the system exercise, cut demand in hour two from 70 to 50 MW. Keep hour three at 70 and have A supply as much as possible each hour. When must B start preparing at the latest? Check by writing down B's output for all three hours.
