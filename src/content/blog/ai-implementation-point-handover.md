---
title: "Two columns called power. How do you hand over a device point list?"
description: "Reconcile location, direction, scaling and quality across two fictional point lists. Record what a reviewer can accept and what remains open."
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "Implementation", "Energy"]
featured: false
draft: false
summaryZh: "用两份虚构点表核对测量位置、方向、倍率和质量标记。把暂时签不了字的那一格留给下一位。"
---

Give two people a sheet of paper each. One gets the equipment export on the left. The other gets the dashboard requirements on the right. Ask each to choose the field for “Today's power” on the home page. Put the sheets together when they've chosen.

| Mock equipment list | Mock dashboard requirements |
| --- | --- |
| P01, power, integer, kW | Home, today's power, one decimal place |
| P02, power, integer, kW | Detail, equipment power, one decimal place |
| E01, cumulative energy, integer, kWh | Monthly report, cumulative energy, two decimal places |

Those sheets are enough to start an implementation consultant's portfolio piece. A point list maps each identifier to the quantity being measured and tells the platform how to read it. We'll use invented offline records throughout. No equipment connections or control commands are involved.

## Circle “today's”

Two details are missing. Where is the power measured? Does “today's” mean the latest reading, today's peak or an average over some interval? Suppose the requester explains that the home page is for the site manager, who wants to know how much power the site is drawing from the grid right now. Equipment staff need power on the AC side of the storage converter. Rename the first tile “Latest active power at grid connection” and include a reading time. Leave cumulative energy for the monthly report. A similar field name is a poor reason to put kilowatt-hours on this tile.

Ask the mock supplier for the second page of notes. These conventions belong to this exercise alone. Other equipment can use different ones.

| ID | Location and positive direction | Raw integer conversion | Same instant |
| --- | --- | --- | --- |
| P01 | Converter AC side, positive into the site | Multiply by 0.1 kW | 125 |
| P02 | Grid connection, positive for site imports | Multiply by 0.1 kW | 80 |

Pencil in the results. The two readings are 12.5 kW and 8 kW. Can both be positive? Imagine a simple site with just those two sources feeding its loads. Ignore losses and assume no other generation. Storage supplies 12.5 kW and the grid adds 8 kW, meeting a load of 20.5 kW. If someone wants to reject the two rows because the readings disagree, have them draw both measurement points on one diagram first.

## Add a column for who did the conversion

Feed 80 into the mock adapter. Out comes 8.0 kW. The dashboard applies the factor again and the tile reads 0.8. There's a decimal point, the unit is correct and the colors are lovely. To find the missing 7.2 kW, line up the raw sample, converted message and screen.

Specify a signed integer at the input. The adapter applies the scale once, the platform receives a value in engineering units and the display handles decimal places only. Add a sample in the opposite direction. At the grid connection a raw value of −30 should display as −3.0 kW under this convention. Any accompanying direction label must describe export from the site. With positive samples alone, a program that took the absolute value of every reading would sail through the test.

Now mark the last reading invalid and leave the raw number at −30. Ask the requester how it should appear. The mock-up shows “No valid reading” in the main tile. If retained, the previous good value gets a separate timestamp and a historical label. Substitute zero and a reader may conclude that no power crossed the connection at that instant. The value, quality status and source time each have a different question to answer.

## What stays unsigned?

Put the source list version, requirements version, sample time and time zone on the first page of the portfolio. On the second, show positive, negative and invalid samples. For each keep the raw value, conversion, expected display, actual screenshot ID and reviewer. Label simulated screenshots clearly. Ask an AI assistant to draft a mapping from the field names. Whenever it merges P01 and P02, ask it to cite the measurement location from the source. Leave the mapping open if it can't.

Take one last look at E01. The first sheet says cumulative but gives no starting date, measurement location or rule for a counter reset. That's too little to sign off on “this month's consumption verified.” List the questions and missing samples beside the row. For example, ask for readings from both ends of the month. If the counter reset in the middle, request readings and times immediately before and after the reset as well. Whoever opens the file on handover day can go straight to the parts the supplier needs to explain.

## Sources

- [OPC Foundation on engineering units for analog items](https://reference.opcfoundation.org/specs/OPC-10000-8/5.3.2)
- [OPC Foundation on values, status codes and source timestamps](https://reference.opcfoundation.org/specs/OPC-10000-4/7.11)

## Reflections

Of all the tools on this table I'd keep the pencil that circled a word. It took one circle around “today's” to discover that the people on opposite sides of the table were watching different clocks.

## A question to consider

A new message format carries the converted value 8.0. The old one still carries the raw integer 80. Both will be in use for a week. Can a single zero reading tell you which format produced it? What would you add to the handover table and the acceptance samples?
