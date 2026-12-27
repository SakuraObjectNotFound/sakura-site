---
title: "Two MQTT messages and a 16 kW discrepancy"
description: "Trace a 16 kW discrepancy, check the sign on an AC reading and pick out cabinet A’s MQTT messages. Record the sampling time and sequence number together."
pubDate: "2026-12-27"
tags: ["Commercial energy storage", "MQTT", "Data collection"]
featured: false
draft: false
summaryZh: "从一张相差 16 kW 的抄表单找起，读懂交流功率的正负号，试着只收 A 柜的 MQTT 消息，把采样时刻和序号记到同一行。"
---

At 8:40 in the morning the printing press, the die cutter and everything else at a cardboard box factory draw 126 kW between them. Someone has pencilled in two figures for the battery cabinets alongside the loads. A gets an 8 and B gets a 26. Subtract both and the factory ought to be buying 92 kW from the grid. The main meter says 108.

Before going off in search of an unlisted machine, have a look at the original readings in this fictional example. A single stroke went missing on the way to the worksheet.

## Which way is power flowing?

| Simultaneous readings at 08:40 | Value | Positive direction |
| --- | ---: | --- |
| All loads apart from the two cabinets | 126 kW | Consumption |
| Cabinet A, AC side of the converter | −8 kW | From cabinet to factory |
| Cabinet B, AC side of the converter | +26 kW | From cabinet to factory |
| Main meter at the factory entrance | +108 kW | From grid to factory |

The converter sits between the battery and the factory’s alternating current (AC) supply. We want the power that actually crosses its AC terminals. Kilowatts (kW) tell us how fast energy is moving at that instant. Divide a reading in watts (W) by 1000 to get kilowatts. Assume there are no other sources of power, all auxiliary loads are accounted for and line losses between these points are negligible.

Write down the device, location, quantity, unit and direction for each reading. You now have a short list of measurement points. The entry for A is “instantaneous active power on the AC side”. The power schedule, DC power on the battery side and energy delivered over half an hour each get their own entries. Even the first two, which also carry a kW label, could throw our calculation off.

Read the signs in the table. A is taking 8 kW. Together the cabinets supply −8 + 26 = 18 kW. The main meter should show 126 − 18 = 108 kW of imports. Losing the minus sign turned an 8 we needed to add into an 8 we took away. There are our 16 missing kilowatts. This exercise uses one particular convention. Check which way counts as positive on each new point list.

There’s a time check to make too. Suppose the press was running when someone read A and had stopped by the time they got to the main meter. Keep the original 126 kW in the calculation and the figures won’t balance then either. The word “simultaneous” in the first column earns its place.

Someone has added a space for the energy drawn by A over this minute. If the cabinet drew 8 kW for the entire minute we could put down 8 × (1 ÷ 60), about 0.133 kilowatt-hours (kWh). Our sheet captures a single instant at 08:40. Did the reading hold for the next fifty-nine seconds? Leave that space blank for now.

## The display has room for A alone

A program collects the readings and passes them along using MQTT. A publisher sends a message with a topic name. A subscriber supplies a topic filter to say which messages it wants. A server called a broker matches the two. Try these three names, one per line, in the [MQTT topic matcher](/tool/energy/#topics). This exercise runs on paper and in a calculator without connecting to any equipment.

```text
box/A/pcs/ac_kw
box/B/pcs/ac_kw
box/A/pcs/plan_kw
```

At this factory the four levels identify the site, cabinet, power converter and quantity. The last line carries the schedule. Try the filter `box/+/pcs/ac_kw`. The plus sign stands for one level, so both of the first two names match. Imagine that the display puts every power reading it receives in the space marked A. Let B report second and the cabinet drawing power suddenly appears to be supplying it.

Change the filter to `box/A/pcs/ac_kw`. Only the first line matches. Change the capital A to a small a and all three miss. MQTT 5.0 treats case as significant. The matcher can check names. It has no way of telling whether someone labelled the cabinets correctly or saved the reading.

## What to leave for the next shift

The content carried in the message is called the payload. Our factory uses JSON, where each quoted field name below is followed by its value. Here is the simulated payload for the first topic.

```json
{
  "point": "A.ac_kw",
  "boot": "r7",
  "seq": 61,
  "sampled": "2026-12-26T00:40:00Z",
  "value": -8,
  "unit": "kW"
}
```

Look up the topic and `point` on the list. Both should identify the same measurement on A. Check that `unit` says kW and `value` still carries its minus sign. If the payload names B, set the original message aside and check how the fields were assigned. The protocol has no knowledge of the factory’s cabinets or units.

The program took the reading at `sampled`. The Z means the time is given in Coordinated Universal Time (UTC). Add eight hours for Beijing time in our exercise and you get 08:40:00 on December 26. The receiving program records 08:40:03 Beijing time separately. With the clocks aligned the reading took three seconds to get here. At 16:40 UTC the same addition would take us to 00:40 the following day in Beijing. Keep the date or you could be searching an entire day away.

The `boot` field identifies this run of the collection program. Each new run gets a fresh identifier. For each point the program takes a reading on the minute, advances `seq` by one per sample and reuses the original number on a retry. These are the factory’s own rules. When the program restarts, discarding the next 61 on sight could cost us a perfectly good reading.

On the handover sheet, write “box factory, A AC power, r7, 61”. Give the sampling time and the receipt time a column each. When a second slip marked 61 arrives, we’ll know which one to compare it with.

## Sources

- [OASIS, MQTT 5.0, sections 3.3 and 4.7 on publication and topic matching](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
- [PyPSA 1.4.0, an example of power signs for charging and discharging a storage unit](https://docs.pypsa.org/v1.4.0/api/components/types/storage-units/)
- [RFC 3339, Internet timestamps and offsets](https://www.rfc-editor.org/rfc/rfc3339.html)

## Reflections

Put that meter total next to the three pencilled figures and I’d probably go looking for a 16 on the machinery nameplates. A lot would then depend on whether the factory happened to own a sixteen-kilowatt machine. Finding one might make that minus sign very hard to spot.

## A question to consider

The next shift has a revised point list for A. Power drawn by the cabinet now counts as positive and the unit is W. A reports +5000 W while the other loads still draw 126 kW and B still reports +26 kW under the old convention. How would you enter A on the old sheet? What main meter reading would balance the figures?
