---
title: "Same 11 MWh. Who travelled farther?"
description: "Trace two power profiles with equal energy but different movement, then see how a performance factor enters a regulation payment."
pubDate: "2026-12-27"
tags: ["Power markets", "辅助服务", "调频"]
featured: false
draft: false
summaryZh: "给两条功率曲线描线，算出电量相同、调节里程不同的情形，再看性能系数怎样进入调频费用。"
---

Two reports lie side by side. Both generators start at 10 MW and finish at 10 MW. Each delivers 11 MWh in the intervening hour. Is that enough to write equal payments for their frequency regulation service?

Find some squared paper and draw the two lines. When the pencil has to turn back, your hand will tell you something the totals missed.

## Count the steps in a power profile

Power produced and power used need to stay in balance. A mismatch affects system frequency. Qualified resources can adjust active power to reduce frequency deviations or tie-line control errors. This is an ancillary service. A tie-line connects two grid areas. Power crossing it can differ from the scheduled transfer. The service discussed here mainly involves secondary regulation. Picture an automatic controller setting successive power targets and a generator moving up or down to follow them.

Slow the movement down considerably for a drawing exercise. These intervals are fictional. Both sources start at 10 MW. Each then has four fifteen-minute plateaus. At the beginning of each interval, output changes instantly to the value shown and holds there. Include the transition into the first interval. Work from the simulated readings alone.

For A, use fifteen minutes per horizontal square and one megawatt per vertical square. Mark 10 on the left edge. Go straight up to 13, then move one square to the right. Only at the end of that square do you drop to 9. A diagonal from 10 to 13 would give you part of an interval below 13 MW, contrary to the instantaneous step we assumed.

| MW | Start | 1 | 2 | 3 | 4 |
| ---| ---: | ---: | ---: | ---: | ---: |
| A | 10 | 13 | 9 | 12 | 10 |
| B | 10 | 11 | 11 | 12 | 10 |

Start with energy. The initial value is an instant for comparison and takes no interval of its own. A's four plateau values add to forty-four. Multiply by a quarter of an hour to get 11 MWh. B's four also sum to forty-four. Shade the space beneath each staircase and the areas match.

## Count the return journey too

Change pencils and trace just the vertical edges. A rises three squares, falls four, rises three and falls two. Count both directions as distance travelled and the total is twelve. B moves one, zero, one and two squares, for four. Give every downward movement a minus sign and both sums fall to zero. That zero locates the finish relative to the start.

Each vertical square represents one MW. Sum the absolute changes in consecutive power levels to assign 12 MW of illustrative mileage to A and 4 MW to B. This measures the extent of back-and-forth movement in power. Multiplying by fifteen minutes here would leave the wrong units on the service statement.

A real trace sampled every quarter hour could miss many reversals. Draw a narrow bump in the middle of B's second interval. It rises and returns unseen by anyone sampling just the endpoints. Conversely, summing every little measurement wobble could overstate movement. Credited mileage depends on local instructions, metering records and qualification rules.

## Take apart the 120 yuan payment

Make another explicit assumption. Both statements credit all the mileage calculated above. Use a clearing price of 0.008 yuan per kW and a performance factor of 1.25 for each source. Convert A's twelve megawatts to twelve thousand kilowatts. Multiply by the price and factor to obtain 120 yuan. B's four thousand kilowatts give 40 yuan. The 11 MWh each delivered are settled under the energy rules separately.

Change only A's factor to 1. Its regulation payment falls to 96 yuan, showing where the other twenty-four came from. Performance depends on response time, ramp rate and tracking accuracy. Our slow staircase chart omits both the arrival time of the control request and the error between target and actual output. It cannot identify the more accurate source. The factors were supplied as inputs.

Cross-check by converting the price instead. At 0.008 yuan per kW the price is 8 yuan per MW. A's twelve times eight gives the same intermediate figure of ninety-six. On a wide spreadsheet, the mileage column in MW and price column per kW can sit a long way apart. Bring those headings together before multiplying to catch a factor of a thousand.

This fictional June 2026 account uses mainland China's national framework. Part three of NDRC and NEA pricing notice No. 196 of 2024, effective 1 March 2024, covers regulation pricing. Articles 29 and 37 of the agencies' basic ancillary services rules, effective on publication in April 2025 for five years, describe the service and payment elements. The intervals, credited mileage, factors and price are invented.

## Sources

- [NDRC and NEA, Notice on Electricity Ancillary Service Pricing, No. 196 of 2024](https://www.ndrc.gov.cn/xxgk/zcfb/tz/202402/t20240208_1364053.html)
- [NDRC and NEA, Basic Rules for the Electricity Ancillary Services Market, No. 411 of 2025](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202504/P020250429394923912678.pdf)

## Reflections

I laid one sheet on top of the other. Judging by the exposed ends, the pencil might have sat on the desk for an hour. Some jobs require a great deal of travelling back and forth, followed by putting everything exactly where it started.

## A question to consider

Change B's plateaus to 12, 10, 12 and 10 MW, keeping the starting level at 10. Retain our mileage convention, price and factor. Which total holds steady and which changes? Calculate first, then check against the vertical edges.
