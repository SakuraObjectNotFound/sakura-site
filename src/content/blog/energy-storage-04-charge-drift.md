---
title: "Why did the charge indicator drop two points overnight?"
description: "Give a simulated current sensor a small bias and follow it through eight hours of state-of-charge estimates."
pubDate: "2026-12-27"
tags: ["Energy storage", "SOC", "BMS"]
featured: false
draft: false
summaryZh: "把一夜拆成八段，给电流表添上很小的偏差，看看它怎样留在 SOC 里。"
---

At ten in the evening the battery reads 60%. At six in the morning it reads 58%. The equipment schedule shows no overnight jobs. Someone has put the missing two percentage points under “overnight consumption.”

In this simulation we can give the same battery two nights. On the first, a little current flows out. On the second, we take that current away. Will the two charts look different in the morning?

## Meet the percentage gauge

A phone battery icon and the SOC display on a storage cabinet answer the same question about what remains. SOC stands for state of charge. Give our battery a present full charge capacity of 100 ampere-hours. With 60 Ah left, the display reads 60%. The denominator stays fixed overnight.

There is no direct count of the ampere-hours left inside a cell. One common estimate starts with a known balance and tracks current over time. Count discharge as positive and charge as negative. Multiply each interval’s average current by its duration in hours to get net charge removed. Subtract that from the previous balance. This is ampere-hour integration, also called coulomb counting.

Try a quarter hour at an average discharge current of 4 A. Four times a quarter of an hour removes 1 Ah. Our battery goes from 60% to 59%. With a full charge capacity of 50 Ah, the same withdrawal would move the gauge two points. Check the denominators before comparing charts.

## Draw two nights with one pen

The first replay starts accurately. A small load draws 0.25 A continuously and the sensor reads correctly. Each hour takes 0.25 Ah, or 2 Ah in eight hours. Ignoring self-discharge and other effects, 58 Ah actually remains.

In the second replay the true current is always zero, but the sensor reads 0.25 A high throughout. The estimator receives exactly the same numbers. Record the results hourly and pick out every second entry.

| Time | Displayed SOC in both runs | True charge, first night | True charge, second night |
| --- | --- | --- | --- |
| 22:00 | 60% | 60 Ah | 60 Ah |
| 00:00 | 59.5% | 59.5 Ah | 60 Ah |
| 02:00 | 59% | 59 Ah | 60 Ah |
| 04:00 | 58.5% | 58.5 Ah | 60 Ah |
| 06:00 | 58% | 58 Ah | 60 Ah |

The lines coincide. Each hour on the second night introduces only a quarter of an ampere-hour of error, always in the same direction. By morning the estimate has drifted two percentage points.

Would a reading every minute solve it? Each minute deducts an extra 0.25 divided by 60 ampere-hours. Over 480 minutes the excess still totals 2 Ah. More samples help resolve brief changes, but this bias survives.

Try an accurate current sensor and a starting value of 58% when the true value is 60%. Every estimate stays two points low, but the gap stops growing. Against known truth, a starting error looks different from drift. That is why the table keeps the ten o’clock row.

Plot estimate minus truth against time. A fixed initial error gives a horizontal line. A persistent current bias gives a sloping one.

## Find independent evidence

An independent current record would help distinguish the two charts. Check its ability to resolve such a small current and make sure it covers the same branch and hours. A second database holding a copy of the first record supplies no independent witness.

Battery management systems can use voltage, temperature and models to correct an estimate. For instance, after a suitable rest, open-circuit voltage can be compared with a curve for that cell type. In flat regions a small voltage difference can cover a wide range of charge levels. A terminal voltage under load and an unidentified lookup table are poor evidence for resolving two points.

Leave the overnight consumption field open for now. Even the figure of 2 Ah depends on our assumed 100 Ah denominator. A report in kilowatt-hours would require energy data accounting for voltage over time.

## Sources

- [Analog Devices, SOC and SOH estimation techniques](https://www.analog.com/en/resources/technical-articles/a-closer-look-at-state-of-charge-and-state-health-estimation-tech.html)
- [Texas Instruments, Battery state of charge estimation](https://software-dl.ti.com/C2000/esd/mcu_ai/user_guide/examples/bms_soc_estimation.html)

## Reflections

The same gentle slope makes a case for two opposite stories. The luxury of simulation is having the last two columns. The sheet that usually comes our way ends at the second.

## A question to consider

For a third night let the sensor read 0.25 A high for four hours and equally low for the next four, with true current still zero. Would the evening and morning readings reveal the error? Which intermediate reading would be most useful?
