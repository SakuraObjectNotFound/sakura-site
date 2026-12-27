---
title: "The pottery bought 8 kWh less. Why did it also earn six yuan less?"
description: "Keep the rooftop panels in both versions of the bill and check power purchases and sales separately. What happens when the battery misses the last kiln run of the month?"
pubDate: "2026-12-27"
tags: ["Commercial and industrial storage", "Solar exports", "Monthly bills"]
featured: false
draft: false
summaryZh: "把屋顶光伏留在两张月账里，分开核对买电和卖电。最后一窑保温时，电池停了半小时，这笔账又该怎么算？"
---

A pottery has a little stamp shaped like the sun. If the shop uses any solar power to hold the kiln at temperature for the final half hour, the boxes of cups from that firing get the stamp. The shop tries a battery for the last two days of the month. On the first evening, the kiln gets some of the midday sun. The next day the battery charges again at noon, then goes out of service during the final half hour of the last firing.

Look at the receipts for electricity sold by this fictional shop. Both days brought in exactly the same amount at noon. Can the shop recover the income it gave up on the second day when it never got to use the stored energy that evening?

## What went out through the meter at noon?

The solar panels were already there. To see what the battery adds, price the same month twice. Keep the kiln schedule and the sun on the roof exactly alike. Remove just the battery in one version. Take the panels off as well and the battery gets credit for the electricity the roof fed straight to the workshop at noon.

Each interval starts on the hour or half hour and lasts 30 minutes. The meter records two directions. Electricity bought from the grid goes in the imports column. Electricity sold back goes in exports. Each figure below is the energy for that interval in kilowatt-hours (kWh). Assume the flow never reverses within an interval. The battery sits idle outside these four intervals.

| Start | Shop use | Solar output | Battery | Imports | Exports |
| --- | ---: | ---: | --- | ---: | ---: |
| Day 1, 12:00 | 6 | 18 | Charge 10 | 0 | 2 |
| Day 1, 17:30 | 22 | 0 | Deliver 8 | 14 | 0 |
| Day 2, 12:00 | 6 | 18 | Charge 10 | 0 | 2 |
| Day 2, 19:00 | 25 | 0 | Out of service | 25 | 0 |

Cover the last two columns with your hand. At noon on day one, the shop takes 6 of the 18 kWh from the roof and the battery takes 10. That leaves 2 to go out. Uncover the meter readings and check for zero imports and 2 kWh of exports. At 17:30, subtract 8 from 22. The shop buys 14 kWh. Check each direction against the time on the meter. If someone copied the noon exports as 1 kWh and 3 kWh, a check on the combined 4 kWh would miss the error.

The battery starts with nothing available to deliver. We keep track of what the kiln can actually draw, up to 8 kWh. A 10 kWh charge delivers 8 kWh after all losses on the way in and out. The first firing uses it all. The next day the battery fills again. Only the battery is down in the last row. The grid supplies all 25 kWh.

## Put the right price beside each reading

All prices and contract terms in this example are invented. The shop earns 0.30 yuan per kWh exported at noon. With solar alone it can sell 12 kWh each day. With the battery it sells just 2. The drop in income over two days is (12 − 2) × 2 × 0.30 = 6 yuan.

Electricity costs 1.50 yuan per kWh at 17:30 on day one and 1.20 at 19:00 on day two. With solar alone the shop pays 22 × 1.50 + 25 × 1.20 = 63 yuan for the two evening intervals. It actually pays 14 × 1.50 + 25 × 1.20 = 51 yuan. It saves 12 on purchases and gives up 6 in sales, leaving 6 yuan in savings so far. If you cancelled a midday kWh against an evening kWh before looking up the prices, which price would you put on it?

## How much of the monthly bill rides on the last firing?

We've checked the rest of the month interval by interval. Both versions show 1,000 kWh bought for 600 yuan and 40 kWh sold for 12 yuan. Hold on to one more number. The largest purchase in any of those half hours was 18 kWh.

The contract includes a demand charge. Divide each interval's imports by 0.5 hours to get the average power drawn from the grid in kilowatts (kW). Take the highest value for the whole month and charge 18 yuan per kW just once. The 18 kWh we set aside gives 36 kW. The last firing draws 25 kWh in half an hour, or 50 kW. The demand charge is 900 yuan on both bills.

Now suppose the battery is available throughout. Keep the original plan of using the stored energy to hold the kiln at temperature. The final purchase falls to 17 kWh, or 34 kW. The first evening came in at 28 kW. That puts the earlier 36 kW in first place and brings the demand charge down to 648 yuan.

| Monthly totals | Solar alone | Actual trial | Always available |
| --- | ---: | ---: | ---: |
| Imports (kWh) | 1047 | 1039 | 1031 |
| Exports (kWh) | 64 | 44 | 44 |
| Import charges (yuan) | 663.00 | 651.00 | 641.40 |
| Export income (yuan) | 19.20 | 13.20 | 13.20 |
| Demand charge (yuan) | 900.00 | 900.00 | 648.00 |
| Imports less sales plus demand (yuan) | 1543.80 | 1537.80 | 1276.20 |

## One more thing to hand over at month-end

The battery service costs 9 yuan for the month plus 0.10 yuan for each kWh delivered to the shop. To get net operating savings, subtract the trial bill from the solar-only bill, then deduct both service charges. Keep full precision until the last step and round to two decimal places.

The trial gives 1543.80 − 1537.80 − 9 − 8 × 0.10 = −3.80 yuan. The shop spent an extra 3.80 yuan. With the battery always available it would deliver 16 kWh, saving 1543.80 − 1276.20 − 9 − 16 × 0.10 = 257.00 yuan. Of the 260.80 yuan gap, 252 comes from the demand charge. We can trace the remaining 8.80 too. Delivering 8 kWh to the last firing cuts purchases by 8 × 1.20 = 9.60 yuan and adds 0.80 to the service fee. The battery charged at noon in both versions, so the lost export income is the same.

The actual trial leaves 8 kWh available for the kiln. Carry it forward as next month's opening balance. We've already counted the 3 yuan in sales the shop gave up to store it. When the shop uses that energy, record the purchase it avoids at the price then in effect and the fee for delivery. The always-available case ends with nothing left. The two scenarios leave different amounts for next month. One month's cash savings alone can't tell us how long it would take to recover the cost of buying the equipment.

## Sources

- [SAM, tracking electricity from and to the grid at each time step](https://samrepo.nlr.gov/help/mtp_annual_energy.html)
- [SAM, buy and sell rates, time-of-use prices and net billing](https://samrepo.nlr.gov/help/electricity_rates.html)
- [US Department of Energy, time-of-use prices and monthly demand charges](https://www.energy.gov/cmei/femp/evaluating-your-utility-rate-options)

## Reflections

There are still 8 kWh in the battery, but the cups are out of the kiln. If I had custody of that little sun stamp, I'd leave the last batch of boxes blank. Whoever takes over tomorrow morning can come and collect the stamp. While they're here, they can take the handover sheet too.

## A question to consider

The last half hour of next month's first firing would require buying 10 kWh at 0.80 yuan per kWh. The battery can deliver all 8 kWh carried over, still for 0.10 yuan per kWh. Demand and fixed charges stay the same. How much less would this firing cost than if the shop left the battery untouched? How much energy would each choice leave for the next firing?
