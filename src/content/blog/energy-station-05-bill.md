---
title: "The four o’clock reading was too high. How big is the refund?"
description: "A carton plant copied a meter reading incorrectly just as the price changed. Use six readings to check four energy charges and a fifteen-minute demand limit."
pubDate: "2026-12-27"
tags: ["Commercial storage", "Time-of-use rates", "Maximum demand"]
featured: false
draft: false
summaryZh: "纸盒厂在换价那一分钟抄错了表。拿六个累计读数核对四段购电量、分时电费和十五分钟平均功率。"
---

Green Apricot Cartons is stamping gold foil on pastry boxes. Between 15:45 and 16:15 the plant bought exactly 150 kilowatt-hours from the grid. Someone copied the 16:00 meter reading onto the worksheet five kilowatt-hours too high. There’s a line on the review form marked “Refund due.”

Before you put a figure there, find out where those five kilowatt-hours went.

## Six photographs and a blank row

The plant is fictional. It has a battery, but all six photographs show the same register on the main meter. It counts energy coming into the plant from the grid. Charging the battery at night adds to that count. When the battery helps run the machinery in the afternoon, the meter records whatever the grid still has to supply. You can’t pick out the foil press’s own consumption from that reading.

The register keeps a running total in kilowatt-hours (kWh). Assume the meter stayed in place all day, never reset and never rolled over. Any meter multiplier has already been applied. All times are Beijing time on the same day. The first column of figures comes from the worksheet. The second has been checked against the time-stamped photographs.

| Time | Original total (kWh) | Checked total (kWh) |
| --- | ---: | ---: |
| 01:00 | 10005 | 10005 |
| 01:15 | 10075 | 10075 |
| 01:30 | 10150 | 10150 |
| Readings omitted | — | — |
| 15:45 | 13000 | 13000 |
| 16:00 | 13080 | 13075 |
| 16:15 | 13150 | 13150 |

Subtract the first reading from the second. That gives 10075 − 10005 = 70 kWh. The next row gives 10150 − 10075 = 75 kWh. Drag that formula down a spreadsheet of the six readings and the third result jumps to 2850 kWh.

The subtraction is sound. Check the clock. From 01:30 to 15:45 there are fourteen hours and fifteen minutes, enough for 57 quarter hours. Divide 2850 by 57 and you get an average of 50 kWh per interval. Which interval had the highest consumption? How much fell on either side of any price changes in that gap? The two photographs can’t tell us. Set that block aside until the detailed records arrive for the full-day check.

Try two sheets of graph paper. On the first, write 50 in all 57 squares. Copy it onto the second, changing just the first two squares to 10 and 90. Both sheets add up to the same total. Photographs at 01:30 and 15:45 would match down to the last digit. Did the plant buy more than 80 kWh in any quarter hour? The sheets give opposite answers. Filling every gap with the average would quietly choose the first sheet for the plant.

## Use the four o’clock photograph twice

Draw three short vertical lines and label them 13000, 13080 and 13150. Write the differences in the spaces between them. You should have 80 kWh on the left and 70 on the right. Now erase the middle reading and put 13075 in its place.

The interval on the left ends five units lower, giving 75 kWh. The one on the right starts five units lower, so we subtract five less from 13150. That gives 75 kWh too. Correct only the first interval and the two add up to 145 kWh. The outside readings still say 150.

Under this fictional contract the start of each interval sets its price. Both overnight intervals cost 0.25 yuan per kWh. The interval starting at 15:45 costs 0.70 and the one starting at 16:00 costs 1.10. Even though we take the closing reading at four, the quarter hour just finished still gets the 0.70 rate.

| Start | Original kWh | Checked kWh | Original charge (yuan) | Checked charge (yuan) |
| --- | ---: | ---: | ---: | ---: |
| 01:00 | 70 | 70 | 17.50 | 17.50 |
| 01:15 | 75 | 75 | 18.75 | 18.75 |
| 15:45 | 80 | 75 | 56.00 | 52.50 |
| 16:00 | 70 | 75 | 77.00 | 82.50 |

The four energy charges rise from 169.25 to 171.25 yuan. The form needs a different line. **Additional payment due, 2 yuan.** Five kilowatt-hours moved into the more expensive interval, costing an extra 5 × (1.10 − 0.70) yuan. At equal rates the total would stay put.

Keep the original figures for the next shift. Put the meter ID, date and time from the photograph beside the checked column. Mark the first affected interval down five and the next one up five. Anyone asking where the earlier 169.25 yuan came from can reproduce both totals. Append the two versions as if they were separate days and even the correct overnight entries will get billed twice.

Try the [time-of-use calculator](/tool/energy/#tariff). It takes prices per megawatt-hour, which contains 1000 kWh. Use the checked quantities and enter 250, 250, 700 and 1100 for the four prices. Entering 0.25 for the first rate would shrink that charge to a thousandth of its value.

## One more box on the acceptance form

The plant also requires average grid demand of at most 300 kilowatts (kW) in each of these four intervals. Fifteen minutes is 0.25 hours. Divide the energy in kWh by the hours to get average power. The worksheet gives 280, 300, 320 and 280 kW. The third interval fails. The checked figures give 280, 300, 300 and 300 kW. All four pass. This box would need updating even if the two afternoon rates were identical.

Turn that limit around. A quarter hour allows at most 300 × 0.25 = 75 kWh. Run a ruler down the checked energy column and you can skip the division. The photographs can establish only a quarter-hour average. You’d need another record to tell whether demand crossed 300 kW in the second the foil press started.

A separate demand charge comes due at month’s end. In this example the clock divides each hour into four fixed quarters. The plant pays once for the highest average grid demand in any quarter of the month. The high among our four intervals fell by 20 kW. Leave the monthly figure open. That blank row alone holds 57 chances to beat it.

China’s National Development and Reform Commission discussed how regions set peak and off-peak periods in its 2021 notice on time-of-use pricing. The times, prices and demand rule here belong to this exercise. A real bill depends on the local terms in force for that billing period.

## Sources

- [National Development and Reform Commission of China, 2021 notice on time-of-use pricing, No. 1093 (Chinese)](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?code=&id=18212&state=123)
- [US Department of Energy, Understanding Your Utility Bills, Electricity](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/BP%20Understanding%20your%20Utility%20Bill%20-%20Electricity_FINAL.pdf#page=12)

## Reflections

“Refund due” did a remarkable amount of work for two words. As soon as I heard the reading was five units high, I was picking a rate to multiply by. A blank piece of paper might have given me time to write down the subtraction on the right.

## A question to consider

A correction to the tariff moves the rise to 1.10 yuan per kWh to 16:05. The earlier part of the afternoon block costs 0.70 per kWh. Split energy charges at the actual price change and keep the original quarter hours for acceptance. Which check can you finish with the six photographs? What single additional cumulative reading would allow you to finish the other one?
