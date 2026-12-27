---
title: "How much solar power did the paper mill generate over lunch?"
description: "The April file has exactly the right number of rows, but one solar reading is missing. Follow a pair of commas to the meter and check two transactions across the factory gate."
pubDate: "2026-12-27"
tags: ["Commercial and industrial storage", "Solar power", "Data validation"]
featured: false
draft: false
summaryZh: "纸厂的四月报表行数正好，光伏一栏却空了一格。从两个逗号查到厂门电表，核对跨日时间和买卖两笔电。"
---

At a paper mill, a rewinder turns a jumbo roll of paper into several smaller rolls. On April 16 the last roll before lunch came off the machine, and the rewinder stood idle for fifteen minutes. Zoom in on that quarter hour and there's a gap in the readings from the rooftop solar panels, too.

Our job is to check the April electricity bill for this fictional mill. We have the rewinder operator's shift log, a file of readings collected around the mill and a statement from the electricity meter at the factory gate. Turn the statement face down for a moment. Would the other two records give you grounds to write a zero in the solar column?

## Two commas in a row

Open the file in a text editor. The letters CSV at the end of its name stand for comma-separated values. In this file the first line names the columns. Each line below it covers fifteen minutes. Here are the two rows either side of noon.

```csv
start,load_kw,pv_kw,available
2026-04-16 11:45,152,,0
2026-04-16 12:00,184,152,0
```

Run a finger along the second line. The first field tells you when the interval starts. The second gives the power required by all the machinery, lights and other equipment in the mill. That's the load. The third gives the power the rooftop panels deliver to the mill's alternating current supply. The fourth describes the battery cabinet. Here, 1 means available and 0 means out of service. While out of service, the battery can neither charge nor discharge.

Which column did that last zero land in? The gap between the two commas holds the place for the solar reading. In this file, a blank means unknown. Erase one comma and you've moved the battery outage up onto the roof.

Load and solar output are both average power over the quarter hour, in kilowatts (kW). To find the energy used, multiply by the time in hours. Fifteen minutes is 0.25 hours, so the mill used 152 × 0.25 = 38 kilowatt-hours (kWh). Other equipment kept running while the rewinder stood still.

## Which date goes on the last line of April?

Lay out a space for every reading. The mill uses Beijing time (UTC+8). Each day starts at 00:00, followed by 00:15, 00:30, 00:45 and so on through 23:45. Four intervals an hour give us 96 a day. With thirty days in April 2026, that makes 2,880 start times, excluding the header.

That's exactly how many rows we have. Still, tick off each expected start time. A duplicate 11:30 and a missing 11:45 on the same day would leave the row count looking perfect. Keep both copies of any duplicate until you can trace them. Flag dates outside the month and times that fall between the quarter-hour marks. This time every expected start appears once.

Now read down each column. The mill expects nonnegative numbers for load and solar output. The availability column accepts only 0 or 1. An available battery can sit idle. To see what it actually did, you'd need its charge and discharge records. List missing rows, blank fields and invalid entries separately. Here we're left with just that one blank.

The gate meter also uses Beijing time, but it stamps each interval with its end time. Count back fifteen minutes from May 1 at 00:00 on the statement and you land on April 30 at 23:45. Cross out every row marked May before you do this and April loses a quarter hour. Put both files on the same time zone and label every interval by its start before selecting the month. The next interval, the one that **starts** at 00:00 on May 1, belongs to May.

## Who can vouch for the roof?

Two records turn up. A maintenance ticket shows that the battery was out of service from 11:45 to 12:15. A communications log shows that the link carrying the solar readings went down during the first interval. The ticket tells us how long the battery was out. The log tells us why the reading failed to arrive. For the actual output we need to go back to the solar meter.

Keep the original file and work on a copy. The solar meter has a local record, Solar 17, for the same metering point and the fifteen minutes starting at 11:45 on April 16. It gives a measured average of 184 kW. Log the date, start time, field name `pv_kw`, original blank, replacement value, unit and record ID. Had the meter measured zero, we'd enter zero. If the original record can't be found or two records disagree, the exercise calls for leaving the interval open for review and holding off on signing the monthly bill.

## Turn the meter statement over

Assume steady power within each interval. The mill uses the solar output first, sends any surplus to the grid and buys any shortfall. Ignore wiring losses on site. The meter lists energy bought and sold separately. Each row gives the energy for that interval, ready to use. Some meters keep a running total like a car's odometer. For those, check that the meter hasn't been replaced or reset, then subtract the opening reading from the closing reading for each direction separately.

| Interval end on statement | Imported (kWh) | Exported (kWh) |
| --- | ---: | ---: |
| 12:00 | 0 | 8 |
| 12:15 | 8 | 0 |

In the first interval, the panels produced 184 × 0.25 = 46 kWh. The mill used 38 kWh, leaving 8 kWh to sell. The rewinder started again in the next interval. Now the mill needed 46 kWh and the panels supplied just 38 kWh. The mill bought 8 kWh. Both columns agree with our figures.

Suppose the mill pays 0.84 yuan per kWh and earns 0.27 yuan per kWh exported. For these two transactions alone, it pays 6.72 yuan and gets 2.16 yuan back, leaving 4.56 yuan to pay. Cancel the two lots of 8 kWh first and you could save the mill 4.56 yuan over lunch. A pity the contract has two prices.

## Sources

- [RFC 4180, CSV headers, records and fields](https://datatracker.ietf.org/doc/html/rfc4180#section-2)
- [US Energy Information Administration, measuring electricity](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php)
- [Australian Energy Market Operator, interpreting interval time](https://markets-portal-help.docs.public.aemo.com.au/Content/MSATSuserGuides/PUI_InterpretingIntervalData.htm?TocPath=Market+Settlement+and+Transfer+System+%28MSATS%29%7CMetering+Data%7CInterval+Metering+Data+Results%7C_____2)
- [Australian Government, how solar and battery monitoring systems report data](https://www.energy.gov.au/solar/use-your-solar-system/monitor-your-solar-system)
- [Australian Government, electricity pricing plans and feed-in tariffs](https://www.energy.gov.au/solar/financial-benefits-solar/electricity-pricing-plans-and-tariffs)

## Reflections

For this class, one line of figures on the board would do. Ask for a volunteer to write “roof” where it belongs. I'll go first if I get to draw the commas. Leave them as close together as they are in the file and I'll have to write the word vertically.

## A question to consider

Another record from the solar meter turns up. It says 12:00 on April 16 and gives an average of 152 kW, with no indication of whether the time marks the start or the end. Does it conflict with Solar 17? Match it to the mill's file both ways. What detail would you ask the sender to add?
