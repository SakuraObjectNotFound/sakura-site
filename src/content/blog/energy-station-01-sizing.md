---
title: "How did the biggest battery drop out of the running at the print shop?"
description: "Trace a half hour of work from the factory meter through a battery cabinet to the cells. Which of three cabinets can cover the shift?"
pubDate: "2026-12-27"
tags: ["Commercial and industrial storage", "Battery sizing", "SOC"]
featured: false
draft: false
summaryZh: "给印刷厂挑一台储能柜。沿着厂门总表、柜子的交流端和电池，查清半小时要用的电从哪儿来。"
---

At three in the afternoon a print shop starts a run of book covers on two lines. The first line finishes fifteen minutes later. Starting one line a quarter of an hour later would spread out the demand for power. There is just one snag. At half past three the bindery will be at the door for the last stack.

For this exercise, keep the fictional shop on schedule and put a battery cabinet on the factory side of the electricity meter. Three sample nameplates lie on the desk. The numbers to the left of the slash are 85, 110 and 110. Those to the right are 140, 60 and 80. Which would you pick up first?

## How much less power must the factory buy?

Take the cabinet out of the picture for a moment. The factory has no other source of electricity. The power the presses, offices and other equipment need is called the load. The grid supplies all of it. Here are four fifteen-minute intervals. Assume a steady load within each one. The cabinet will sit idle the rest of the day.

| Start | 05:30 | 05:45 | 15:00 | 15:15 |
| --- | ---: | ---: | ---: | ---: |
| Factory load (kW) | 216 | 185 | 390 | 346.8 |

The plan caps average power drawn from the grid at 300 kilowatts (kW) in each interval and allows no exports. The cabinet may charge at one steady rate across the two early intervals and deliver just enough power to meet the target in the afternoon. Charging adds to the power the meter sees. Every kilowatt the cabinet supplies to the factory reduces the draw from the grid by one kilowatt.

At three the factory still needs 390 kW. To bring the meter down to 300 kW, the cabinet must supply 90 kW. In the next interval it must supply 46.8 kW. Now look at the number on the left. On these particular labels it gives the continuous power limit in kW at the alternating current (AC) connection, the same for charging and discharging. Even full, the first cabinet can only get the meter down to 390 − 85 = 305 kW.

Average the two requests and you get (90 + 46.8) ÷ 2 = 68.4 kW, comfortably within 85. Take that plan back to the meter. At three, a contribution of 68.4 kW leaves 321.6 kW to buy. Drawing less in the next quarter hour cannot change the first reading. Keep that average, though. Multiply it by half an hour and it will come in handy for the next calculation.

## Follow the energy back to the cells

Power tells you how fast you use energy. Drawing 1 kW for one hour uses one kilowatt-hour (kWh). Fifteen minutes is 0.25 hours. The cabinet needs to deliver 90 × 0.25 + 46.8 × 0.25 = 34.2 kWh at its AC connection.

The figure on the right of each nameplate also carries the unit kWh. The second cabinet offers 60. That looks like plenty for a job requiring 34.2. This is where I'd stop and ask where each figure was measured.

The presses use AC. We keep track of the energy stored in the battery on the direct current (DC) side. Some energy is lost along the way as a converter takes electricity from one side to the other. In this example, for every 10 kWh that leave the battery, the factory receives 9 kWh. At that 90% discharge efficiency, delivering 34.2 kWh draws 34.2 ÷ 0.90 = 38 kWh from storage.

Charging has its own efficiency. For every 10 kWh drawn at the AC connection, the battery gains 9.5 kWh. To finish the day where it started, it must first take in 38 ÷ 0.95 = 40 kWh from the grid. The two efficiencies already account for losses including the cabinet's own consumption. Spread the purchase evenly over half an hour and charging takes 40 ÷ 0.5 = 80 kW. Even the higher early reading is only 216 + 80 = 296 kW.

Follow the trip forwards as a check. Multiply 40 kWh by 0.95 and then by 0.90 to get 34.2 kWh back. Divide what came back by what went in and you have a round-trip efficiency of 85.5%. If someone hands you a slip saying “34.2 kWh received by the factory,” multiplying by discharge efficiency again leaves only 30.78 kWh on paper. We charged the same loss twice.

## How much room is there in a 60 kWh cabinet?

For today's exercise, state of charge (SOC) is stored DC energy divided by the full capacity on the right of the nameplate. Assume no capacity loss with age. SOC may range from 15% to 80%. The early shift starts with 20%, and the afternoon shift must leave 20% for the next crew. Those five percentage points above the lower limit have a job to do.

| Cabinet | AC power limit | Full DC capacity | Room from 20% to 80% |
| --- | ---: | ---: | ---: |
| A | 85 kW | 140 kWh | 84 kWh |
| B | 110 kW | 60 kWh | 36 kWh |
| C | 110 kW | 80 kWh | 48 kWh |

B starts with 12 kWh and may hold up to 48 kWh. The last 2 kWh of the required 38 have nowhere to go. Could the presses still finish if the battery gained just 36 kWh that morning? Yes, by dipping into the opening balance. The shift would end with 10 kWh instead of the promised 12.

Suppose B's label had said “60 kWh deliverable on the AC side.” Turn it over and check the starting and ending SOC for that claim. You'd also need the full DC capacity to work out how much energy the morning crew inherits.

C goes from 16 to 54 kWh, with room for another 10 kWh below its upper limit of 64. The busiest quarter hour calls for 90 kW, leaving 20 kW of spare discharge capacity. Of the three, C passes this first check on paper.

Before writing “margin to spare” beside C, look back at the early shift. The meter has just 4 kW to spare against the target. Assessing a real margin would require evidence of load variations, available capacity and continuous power limits under the conditions on site. Our sample labels can only settle the paper exercise.

## Sources

- [US EIA, Duration of utility-scale batteries depends on how they’re used](https://www.eia.gov/todayinenergy/detail.php?id=51798)
- [SAM, Battery Storage Behind the Meter, capacity, power and conversion efficiency](https://samrepo.nlr.gov/help/battery_storage_btm.html)
- [SAM, Battery Dispatch Behind the Meter, initial state of charge and limits](https://samrepo.nlr.gov/help/battery_dispatch_btm.html)

## Reflections

What nearly makes me pass B is that the bindery would get its covers on time. End the handover sheet with “Collected by the bindery” and tomorrow's crew inherits a 2 kWh shortfall with nowhere on the form to say why.

## A question to consider

Suppose B starts every day at 15% and only needs to return to 15% at closing time. Everything else stays the same. Can it handle this order? Write down the stored DC energy after the morning charge and compare it with B's upper limit.
