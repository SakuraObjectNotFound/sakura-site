---
title: "Four hours without the grid. Which museum lights belong on the backup list?"
description: "Line up critical loads, solar output and stored energy to find an hour that a sufficient energy total can still miss."
pubDate: "2026-12-27"
tags: ["Energy storage", "Microgrid", "备电"]
featured: false
draft: false
summaryZh: "按小时核对关键负荷、光伏出力和电池余量，试着找出总电量足够却仍有缺口的一小时。"
---

A fictional museum is considering a grid outage from three to seven in the afternoon. It has rooftop solar and a battery in the yard. Will they last four hours?

Two sheets arrive. One gives last month’s electricity use across the entire museum. The thinner one lists just four hours of equipment that will still need power. Set the monthly bill aside.

## Define what “enough” covers

A microgrid groups local electricity sources and loads within a boundary so they can be managed together. Some microgrids can operate independently from the wider grid. Rooftop solar and a battery alone give no assurance of power during an outage. Assume a professionally verified system capable of independent operation. We will examine supply and demand on paper only.

The museum’s hypothetical critical loads include selected lighting, monitoring, communications and environmental controls for exhibits. Here “critical” means the loads this exercise undertakes to serve continuously. Qualified people must determine the actual list for a venue and its requirements. These figures cannot decide which real lights may go out.

A base load of 2 kW persists throughout. Another set of needs takes 3, 4, 2 and 1 kW in successive hours. Together they require 5, 6, 4 and 3 kW, totaling 18 kWh. The monthly bill covering every gallery, shop and office is little help at this stage.

## What will be left at sunset?

At three the battery can deliver 13 kWh and sustain up to 4 kW. Solar, battery and loads all refer to one AC supply point inside the museum, with relevant losses already allowed for. Assume constant power within each hour. Solar serves concurrent loads first and the battery covers the gap.

| Time | Critical load | Solar | Battery needed | Energy remaining |
| --- | --- | --- | --- | --- |
| 15:00–16:00 | 5 kW | 3 kW | 2 kW | 11 kWh |
| 16:00–17:00 | 6 kW | 2 kW | 4 kW | 7 kWh |
| 17:00–18:00 | 4 kW | 0 | 4 kW | 3 kWh |
| 18:00–19:00 | 3 kW | 0 | 3 kW | 0 |

Start at thirteen and subtract each hour’s contribution. The second and third hours reach the 4 kW power ceiling. The last uses up the energy. The sunny scenario works for four hours, with no energy margin and no spare power for two of those hours.

Dividing 13 kWh by four hours gives 3.25 kW. Comparing that figure directly with the 6 kW peak would overlook afternoon sunshine. Matching 18 kWh of demand to 13 from storage plus five from solar would overlook those busy hours at full power.

End the requirement an hour earlier and the energy need falls by 3 kWh. Both 4 kW peaks remain. Reducing the assumed power capability along with the duration would leave gaps at four and five.

Mark those two hours beside the load column so you can find the tightest periods again when the solar record changes.

## A cloud for just one hour

Keep the loads and opening energy unchanged. Raise first-hour solar to 4 kW and lower the second to 1 kW. The total is still 5 kWh. The extra kilowatt in the first hour saves the battery one kilowatt-hour.

At four, a 6 kW load meets just 1 kW of solar. The battery would need to deliver 5 kW. Its sustained maximum of 4 kW leaves a 1 kW gap throughout that hour, even with 12 kWh still in store. Continue the ledger with only the power available and one kilowatt-hour remains at seven, after one kilowatt-hour went unserved earlier.

Total solar and demand stayed the same. Aligning the curves reveals that some sunlight came too early. For a backup assessment, vary outage start times, actual starting battery energy, weather and higher-resolution loads. Hourly figures can reveal obvious gaps. Brief starting demands and transition behavior need separate assessment.

## Sources

- [US DOE, Microgrid systems and independent operation](https://www.energy.gov/oe/microgrid-systems)
- [REopt tutorial, critical loads and outage inputs](https://www.nlr.gov/reopt/curriculum/videos/reopt-lite-tutorial-module-4-text)

## Reflections

That last kilowatt-hour at seven looks like a tidy saving on its own. The four o’clock row tells us it missed the hour when it was needed most.

## A question to consider

Under the second weather pattern, suppose a flexible record-processing job using 1 kW for an hour is already included in the second row. Move the whole job to the first hour on paper, with everything else unchanged. What battery power is required each hour? Is any energy left?
