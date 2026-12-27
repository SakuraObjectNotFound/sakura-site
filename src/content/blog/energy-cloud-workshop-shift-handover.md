---
title: "Five temperature messages and three dots at handover"
description: "Turn five simulated arrivals into a shift report. Check repeats and late readings, redraw the query window and document the peak, latest sample and notification."
pubDate: "2026-12-27"
tags: ["Energy cloud", "Data checks", "Grafana", "Workshop"]
featured: false
draft: false
summaryZh: "把五次模拟到达整理成一张交班单。核验重复和迟到，重画查询窗口，再给峰值、当前值和交班通知各留一份凭据。"
---

Someone has already written “Two missing. Please recover” on the shift sheet. Underneath it are two attachments, a receipt log with five rows and a chart with three dots. Your signature goes at the bottom.

Fold the signature line out of sight. Take ten minutes and five slips of paper. Can you name the two missing readings? You can turn in the sheet without finding them if you leave the next shift a way to repeat your checks.

## Attachment one, in order of receipt

Every record is simulated. The date is 1 July 2025, all times are UTC and the clocks agree. We’re looking at cabinet D’s inlet on the topic `class/D/inlet/temperature`. The probe is on boot 6 throughout. Each new sample gets the next consecutive number. The collector’s roster calls for one reading on each minute from 14:00 through 14:03, including both ends, starting with number 71.

|Received|Sampled|Sequence|Temperature (°C)|
|---|---|---|---|
|14:00:02|14:00:00|71|23|
|14:02:02|14:02:00|73|26|
|14:02:06|14:02:00|73|26|
|14:03:02|14:03:00|74|24|
|14:03:15|14:01:00|72|35|

Write cabinet, probe, boot and sequence on the front of each slip. Put sampling time and temperature on the back. Pencil the receipt time into a corner. Stack slips with identical fronts, then turn them over to compare the backs. If the times in the corners differ, should you break up the stack?

## Attachment two, in order along the chart

At 14:04 someone returns with an independent database lookup. For the same cabinet, probe and boot, the raw rows sorted by sampling time show the following sequence and temperature pairs in degrees Celsius, `71/23, 72/35, 73/26, 74/24`. Their sampling times agree with attachment one. Tick them off individually. We now have evidence in storage for what we worked out from the receipts.

At that moment a Grafana panel uses Flux to plot raw samples from 14:00 up to 14:03 by sample time. Include the start and exclude the stop. There is no further filtering, grouping or gap filling. Move just the stop to 14:04. List the sequences, sum and average temperatures in both views. Would you sign the handover?

<details class="energy-solution"><summary>Check your own work against the full walkthrough</summary>

## Make room for the slip that arrived at 14:03:15

Both 73s read `D/inlet/6/73` on the front and their backs agree. The four seconds separate two receipts. Keep both rows in the receipt log and give the sample one place in history. Had the temperatures differed, we’d flag a conflict and keep both versions for review. Arrival order alone can’t settle that dispute.

Stop the clock at 14:03:10. The distinct numbers on the desk are 71, 73 and 74. Checking against the roster really does show a gap at 72. Move ahead five seconds and in comes the last slip. From 14:01:00 to 14:03:15 is two minutes and fifteen seconds, or 135 seconds. Enter “135 seconds from sampling to receipt”. Assigning the entire delay to the network would take more evidence.

Slide 72 between 71 and 73. We now expect four rows in history. On a separate slip for the current value, write the sequence, temperature and time of the most recent sample. For comparison, copy the last slip received. How warm would the next reader think it was?

## The two views

|Start|Stop|Sequences in view|Sum of temperatures (°C)|
|---|---|---|---|
|14:00|14:03|71, 72, 73|84|
|14:00|14:04|71, 72, 73, 74|108|

Flux `range` includes its start and excludes its stop. On the original chart, 74 is just outside. Move only the stop one minute later and a fourth dot should appear. If you still have three, count the rows in the query response and then the rows after panel transformations. Hold off on sending the same readings through the system again.

The three original points have an arithmetic mean of 84 ÷ 3, or 28 °C. With all four the mean becomes 108 ÷ 4, or 27 °C. Hand over a mean on its own and the next reader has to guess whether that one degree came from a change in the temperature or in the range.

## Unfold the shift sheet

Here is one possible report to exchange with a partner for checking.

|Entry|Record as of 14:04|
|---|---|
|Receipts and history|Five receipts, one repeat of 73, four raw records found in storage|
|Point outside the original chart|74 was sampled at 14:03, exactly at the query stop. Repeat with a stop of 14:04|
|Highest sample|35 °C, number 72 at 14:01, received at 14:03:15|
|Latest value by sampling time|24 °C, number 74 at 14:03|
|Still unknown|What delayed 72 and how long the 35 °C reading lasted|

Before signing, account for the subtraction on the original sheet. Two of the five receipts refer to the same sample. One of the four samples lies outside the original chart. Lay the other three slips beside the dots and read out the times and temperatures in pairs. Each dot should have exactly one partner.

One detail remains. Our simulated handover system saved version one of the sheet and notification H9 together. The first attempt to send it timed out. Someone suggests generating a fresh sheet. Add “Notification outcome unknown” to the existing one and keep the original attempt ID. If the service allows a lookup by notification ID, check H9 first. Even a record of acceptance leaves open whether the next shift read it. This is a paper exercise. Leave the email program closed.

</details>

## Sources

- [InfluxData · Flux range boundaries](https://docs.influxdata.com/flux/v0/stdlib/universe/range/)
- [Grafana · Showing points on a time series panel](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/visualizations/time-series/)
- [AWS · Transactional outbox and duplicate delivery](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)

## Reflections

While the sheet was folded, I found myself wanting to put in a word for the previous shift. Had someone written “Still missing 72” at 14:03:10, they would have been perfectly right. Leave enough room to pencil the time beside it and the entry can stand even five seconds later.

## A question to consider

Delay 72 until 14:05:15 and store it immediately on arrival. Query once at 14:04 and again at 14:06, both times from 14:00 to 14:04 with the stop excluded. List each result’s sequences, arithmetic mean and current value by sample time. If the first report has gone out, what should the second preserve about the change so the next shift can see which minute was added?
