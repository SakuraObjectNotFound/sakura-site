---
title: "At 0.5C, why did half an hour add only 20 points?"
description: "Count ampere-hours under a simulated charge curve and compare rates across capacities and intervals."
pubDate: "2026-12-27"
tags: ["Energy storage", "C-rate", "Battery"]
featured: false
draft: false
summaryZh: "在一段模拟充电曲线下数安时，再把不同容量、不同时间长度的倍率放到一起比较。"
---

Battery A charges at 40 A and B at 60 A. Which charges faster? B takes in more charge each minute. Now read the small print. A holds 80 Ah and B holds 200 Ah. Which gauge gains ten percentage points first?

Current answers the first question. For the second, we need capacity as a yardstick. This is where the half-rate and single-rate figures on product sheets come in.

## What fraction fits into one minute?

We define C-rate using rated capacity. For an 80 Ah battery, passing the equivalent of its rated charge in one hour takes 80 A, or 1C. A current of 40 A gives 0.5C. For a 200 Ah battery, 60 A gives only 0.3C.

Assume constant current, present full capacity equal to the rating and negligible charge losses. Each minute A receives two thirds of an ampere-hour and B receives one. Ten percentage points take 8 Ah for A, reached in twelve minutes. B needs 20 Ah and twenty minutes. For a flat 10 Ah increase A takes fifteen minutes and B just ten. Both comparisons have their uses.

Watch the degree symbol. A specification listing 0.5C and 25 °C on one line gives the rate first and the temperature condition second.

## Cut half an hour into three pieces

Take A alone. Its standard charge rate is listed as 0.5C. In a fictional history it starts at 60% state of charge. Cover the last column and work out the total charge received in half an hour.

| Elapsed time | Average current | Interval rate | Added charge |
| --- | --- | --- | --- |
| First 15 minutes | 40 A | 0.5C | 10 Ah |
| Next 10 minutes | 30 A | 0.375C | 5 Ah |
| Final 5 minutes | 12 A | 0.15C | 1 Ah |

The intervals are a quarter, a sixth and a twelfth of an hour. The total is 16 Ah, a fifth of 80 Ah. Under our assumptions the display ends at 80%. Assuming 40 A throughout would add an extra 4 Ah and predict 85%.

An average of the three rates would give the five-minute tail as much weight as the fifteen-minute opening. Divide 16 Ah by half an hour to get 32 A on average. Divide by the capacity figure of 80 for an average rate of 0.4C.

Read the table backwards for another check. Current in the final interval is 30% of the opening current and its length is one third as long. Their product gives exactly one tenth of the opening charge. Both height and length count in a long, thin tail.

For a final check, 32 A times half an hour recovers the same 16 Ah as the three separate intervals.

## What slowed it down?

A battery’s ability to accept current can change. In a common constant-current, constant-voltage charging process for lithium-ion cells, current typically tapers in the constant-voltage phase. Ambient and cell temperatures, state of charge and equipment capability can also affect the record. The three steps here make the arithmetic easy. Current and time alone cannot identify the cause.

Look for synchronized voltage, charge phase and reported allowable current. If the allowable current remained above the actual current, check what the supply could deliver. Product sheets often separate standard, continuous and short-term conditions and give distinct ratings for charging and discharge. A ten-second discharge rating is a poor guide to total charging time.

We know the battery received 16 Ah. To estimate kilowatt-hours purchased from the grid we would still need voltage over time, conversion losses and corresponding meter records. A rate alone cannot settle a bill or determine an operating current for real equipment.

## Sources

- [Battery Design, C-rate, current and capacity](https://www.batterydesign.net/c-rate-calculator/)
- [MathWorks, Designing battery systems with modeling and simulation](https://in.mathworks.com/videos/designing-battery-systems-with-modeling-and-simulation-1593688433886.html)

## Reflections

The word “faster” quietly compressed ten ampere-hours and ten percentage points into the same thing. The next charging-time claim I see will send me looking for two much smaller numbers, the starting and finishing marks on the gauge.

## A question to consider

Keep A’s three intervals but reduce its present full capacity to 64 Ah. C-rate still uses the 80 Ah nameplate and the gauge starts at 60%. What happens to average C-rate and the percentage increase? Where will a gauge based on present capacity finish?
