---
title: "A two-hour battery starts at six. When does it finish?"
description: "Shade an evening schedule for a 2 MW, 4 MWh battery and see what remains at the last interval."
pubDate: "2026-12-27"
tags: ["Energy storage", "MW", "MWh"]
featured: false
draft: false
summaryZh: "从 2 MW、4 MWh 读起，把三段晚高峰涂在方格纸上，算算最后一刻还剩多少电。"
---

At six the classrooms light up and the cafeteria is still closing down. After seven the kitchen gets quieter. On a school planning sheet, a battery marked “2 MW / 4 MWh” will cover part of the evening demand. The sheet has a blank for the time its contribution will end.

Leave some room there. Two people might have read the label correctly and written down eight and nine.

## Read the letters on either side of the slash

A watt (W) measures power, the rate at which energy moves. A megawatt (MW) equals a thousand kilowatts (kW), the unit familiar from appliance labels. Assume the battery can deliver up to two megawatts continuously at the school. A request for three would exceed that rating even with a full battery.

Multiply steady power by time to get energy. The h in kWh and MWh stands for hours. A kilowatt sustained for an hour delivers one kilowatt-hour. Four megawatt-hours equal 4,000 kilowatt-hours. For this exercise that is the entire energy initially available to the school, after losses on the way. We measure both quantities at the same point.

At two megawatts, four megawatt-hours divided by two megawatts gives two hours. This is the duration at rated power. The US Energy Information Administration also divides energy capacity by power capacity for its battery statistics. The slash on a project label often separates two specifications. To get hours, divide the number on the right by the one on the left. Read it as ordinary division in printed order and even the units come out backwards.

## Give each column half an hour

Draw a grid from six to nine. Each horizontal step is half an hour and each vertical step half a megawatt. One square represents a quarter of a megawatt-hour. We can shade sixteen squares altogether, up to four per column. Both limits matter.

This fictional schedule gives only the battery’s share. Other sources cover the rest. Power stays constant within each interval and there is no recharging.

| Time | Battery share | Squares | Delivered energy |
| --- | --- | --- | --- |
| 18:00–18:30 | 2 MW | 4 | 1 MWh |
| 18:30–20:00 | 1 MW | 6 | 1.5 MWh |
| 20:00–21:00 | 1.5 MW | 6 | 1.5 MWh |

Watch the second row. It takes three columns at two squares each. By eight, ten squares have been used and six remain. The last one goes at nine as school lets out. Filling four squares in every column from six would have exhausted the supply at eight.

Adding the power figures gives an alarming 4.5 MW, a load the battery never carried at one time. Add the three areas. In a spreadsheet, divide each interval in minutes by sixty, multiply by average power for that interval and sum the energy column. Isolated instantaneous readings leave the shape between them unknown. Flat tops would be an assumption.

To check the area, spread 4 MWh over three hours for an average of about 1.33 MW. Replace every column with that average and the first half hour falls short by about a third of a megawatt-hour. Making it up later will miss dinner.

## Would you write nine again tomorrow?

The label stays the same, but suppose only 3 MWh are available at six tomorrow. The first two rows use 2.5 MWh by eight. At 1.5 MW the remaining half a megawatt-hour lasts one third of an hour. At 8:20 another source has to pick up the load. Forty blank minutes on a chart still need light.

Check the small print in a real proposal. Four megawatt-hours might describe nominal cell energy under specified conditions. Usable range, conversion losses and station consumption can all affect delivery. Our school-side budget already accounts for those losses. Deducting them again would shorten the estimate twice.

A last-minute concert could call for 2.4 MW from the battery for five minutes at 8:30. Even with plenty of squares saved elsewhere, that column would run off the page. Half-hour averages alone cannot reveal such a demand. Look for a record that resolves those five minutes.

## Twenty minutes until closing

A night market vendor wants to charge the lamps for tomorrow. In this example, the charger needs to draw 0.6 kWh from the outlet. The vendor can choose the power setting, which stays constant throughout the session. The plan allowed an hour. Will twenty minutes do?

Open the storage runtime calculator. Enter 2 kWh for full DC capacity, 75% for starting charge, 25% for the reserve and 90% for conversion efficiency. That leaves 2 × (75% − 25%) = 1 kWh of usable DC energy. The AC side can deliver 0.9 kWh. If the sheet already gives you that AC figure, multiplying by 90% again would count the conversion loss twice.

Set the AC limit to 1.6 kW and station load to 0.2 kW. The charger is the only external load. For a full hour, enter 0.6 kW as the external load. For twenty minutes, change it to 0.6 ÷ (20 ÷ 60) = 1.8 kW. Add the station load and the total reaches 2 kW, over the limit.

Would ten extra minutes help? Try it on paper, then enter 1.2 kW. The calculator gives a maximum runtime of 0.642857 h. Stop after half an hour and the charger and station together use 1.4 × 0.5 = 0.7 kWh. At closing time, 0.2 kWh is still available on the AC side.

If the slip already gives the energy available on the AC side, choose [Available AC energy](/tool/energy/#runtime) and enter 0.9 kWh directly. Keep the same AC limit and station load.

## Sources

- [US EIA, Duration of utility-scale batteries depends on how they’re used](https://www.eia.gov/todayinenergy/detail.php?id=51798)
- [Annual Technology Baseline 2024, Utility-scale battery storage](https://atb.nlr.gov/electricity/2024/utility-scale_battery_storage)

## Reflections

What I like about the nine o’clock answer is the little bit of extra study time made possible by the cafeteria closing down. It is easy to read “two hours” as a habit of the battery and forget to ask which lights need to stay on.

## A question to consider

Start with 4 MWh again. Reduce the first interval to 1 MW and save the difference for lighting that needs 1 MWh each hour after nine. How long could it last? Where would you mark a problem if another 1.2 MW were needed at the same time for ten minutes from nine?
