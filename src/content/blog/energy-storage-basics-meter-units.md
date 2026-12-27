---
title: "Can 48 V, 12 A and 0.28 kWh all be right?"
description: "Read a half-hour log from a mobile cinema. Follow volts, amps, ampere-hours, watts and kilowatt-hours down two branches to find eight missing watt-hours."
pubDate: "2026-12-27"
tags: ["Energy storage", "Energy", "Meters"]
featured: false
draft: false
summaryZh: "借一辆巡展车的半小时记录，读懂伏、安、安时、瓦和千瓦时，再沿着两条用电支路找回八瓦时。"
---

A mobile cinema has parked in the square to show a half-hour film. The credits roll and the meter by the screen presents a small puzzle. According to the battery log the show took 288 watt-hours. The meter will admit to only 280. Can we blame the meter for those missing eight watt-hours?

Here is the fictional log, with the units copied exactly as they appeared. Cover the letters beside the numbers for a moment. Which pair of numbers would you feel comfortable subtracting?

| Record | 14:00 | 14:30 |
| --- | ---: | ---: |
| Battery terminal voltage | 48 V | 48 V |
| Battery discharge current | 12 A | 12 A |
| Screen branch energy counter | 31.460 kWh | 31.740 kWh |

A note says that battery voltage and current stayed constant throughout the half hour. That note earns its place. Two photographs of someone in the same seat tell us very little about whether they slipped out between shots.

## Which row remembers yesterday?

Start at the bottom. The meter reading is the running total up to the time someone copied it down. Yesterday's three screenings are already in the 31.460. To find the increase during this half hour, subtract 31.460 from the closing reading of 31.740. That gives 0.280. Writing 0.28 leaves its value unchanged.

We have the same meter and direction of flow throughout, with no reset, replacement or rollover. The figures already reflect the actual energy delivered to the screen. The letters kWh stand for kilowatt-hour. Divide one kilowatt-hour into a thousand equal parts and each part is a watt-hour, written Wh. So 0.28 kWh equals 280 Wh.

Now look at the second row. The ampere, or amp, has the symbol A. Current tells us how fast charge is flowing. Think of the frame rate of the film. The projection can run at the same speed at both ends of the show while the frames keep coming. Subtracting 12 from 12 tells us only that the two observed rates were equal.

For the charge that passed during this half hour, multiply the current by the elapsed time. The h stands for hours. Thirty minutes is 30 ÷ 60 = 0.5 h. At 12 A for 0.5 h we get 6 Ah, or six ampere-hours. Our page now has 6 Ah and 280 Wh. The h matches. The letters before it still disagree.

## How much energy travels with six ampere-hours?

Read the top row. Voltage is measured in volts, written V. To see what it does here, ask how much energy a small amount of charge can transfer. At a higher voltage, the same amount of charge transfers more energy.

Our simulated cinema uses direct current. During the screening the current flows in one direction and the voltage stays at 48 V. Each 1 Ah carries 48 Wh from the battery. For 6 Ah, we get 48 × 6 = 288 Wh. Imagine another screening at a steady 24 V. The same 6 Ah would carry only 144 Wh. Given just the ampere-hours we would have missed the entire difference.

A second route starts with power, the rate of energy transfer. Its unit is the watt, written W. Multiply the voltage at the battery terminals by the current there to get 48 × 12 = 576 W. Divide by a thousand to get 0.576 kilowatts (kW), then multiply by half an hour to get 0.288 kWh. That agrees with the 288 Wh we found using ampere-hours.

To decide where to write 0.576 and 0.288 on the form, cut the film in two. What power did the first fifteen minutes require? The battery worked at the same rate throughout, so power was still 0.576 kW. The first half ran for only a quarter of an hour, delivering 0.144 kWh. At the end of the second half we can add the two energies. Adding the two powers as well would give 1.152 kW, as if we had two vans showing films at once.

Larger sites often use megawatts. One MW equals 1,000 kW, and 1 MWh equals 1,000 kWh. Voltage and current in a real battery can change. If all you have are two photographs, ask for the average power in the intervening intervals or a cumulative energy reading at the battery itself.

## Move the meter on paper

Draw a line from the battery on the left to the screen on the right. Put the meter beside the screen. Now turn the page of the equipment list. A sign at the back of the van shows the screening times. It takes its own branch between the battery and the screen meter, drawing a steady 16 W. These are the only two loads in the exercise. Ignore wiring and conversion losses.

The meter's position on the drawing is the measurement point. When a report says only “energy used,” ask someone to circle that point. Which part of the battery output passes through it? Which takes a different path?

The sign stayed on for half an hour, taking 16 × 0.5 = 8 Wh. Add the two branches and 280 plus 8 gives 288. Move the meter upstream of the split on your drawing and you would expect 0.288 kWh. Put it back beside the screen and it should show an increase of 0.280 kWh. The meter moved an inch on paper and the film ran for exactly the same length of time.

Check the power too. The screen gets 576 minus 16, or 560 W. Over half an hour it uses 280 Wh, just as the first reading suggested. That accounts for the difference. Judging the accuracy of each instrument would take more evidence.

## Sources

- [US Energy Information Administration, watts, kilowatt-hours and meters](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php)
- [College Physics §20.4, charge, voltage, power and energy](https://pressbooks-dev.oer.hawaii.edu/collegephysics/chapter/20-4-electric-power-and-energy/)
- [NIST, metric prefixes including kilo and mega](https://www.nist.gov/pml/owm/metric-si-prefixes)

## Reflections

Nearly everyone in the square will have looked at the back of the van to find out when the next film starts. I spent so long studying the meter log that I missed the one sign everyone else had seen.

## A question to consider

The next film also lasts half an hour. The screen meter advances by 0.280 kWh again. The sign draws 16 W for just the first fifteen minutes and stays off for the rest. All other loads and loss assumptions stay the same. How many watt-hours did the battery deliver this time? At a steady 48 V, could we still copy 12 A from the previous screening as the average current?
