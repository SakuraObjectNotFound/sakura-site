---
title: "At ten the display slipped from 27 °C to 26 °C"
description: "Bring in a late subscriber and compare the first temperature it sees after ordinary and retained publications."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "EMQX"]
featured: false
draft: false
summaryZh: "晚来一位订阅者，看看普通发布和保留发布怎样影响他读到的第一条温度。"
---

Two screens sit side by side. The left has been on all morning. The right starts at ten. The left shows 27 °C and the right immediately shows 26 °C. Same simulated cabinet, same inlet probe, same topic. Before anyone can check the clocks, the next sample arrives and both screens show 28 °C.

A photograph at 10:01 leaves us very little to investigate. Both screens look fine. Slow the clock down and cover each display with a blank sheet. We’ll pencil in the numbers one at a time.

## Leave a box for late arrivals

Use MQTT 5.0 with a broker that supports and enables retained messages. Draw a box in the margin labelled `demo/A/inlet/temperature`. Every nonempty publication on that topic with RETAIN set goes into the box, replacing the previous one. An ordinary publication reaches current matching subscribers and leaves the writing in the box alone.

Each exact topic name has its own retained value. Give the outlet another box if it has its own topic, even if one program publishes both. Conversely, two programs publishing retained values to the same topic share a box. The broker updates it in arrival order without inspecting sampling times in the payloads.

Use QoS 1 throughout. Assume each delivery succeeds once, messages have no expiry and the broker stays up. Each screen uses its own fresh session, with an ordinary subscription to the same exact topic and Retain Handling set to 0 to receive existing retained data on subscription. Each shows the last message it received.

## Play ten o’clock in slow motion

|Time|Simulated action|Box|Left|Right|
|---|---|---|---|---|
|09:50|Left subscribes with no retained value|Empty|Blank|Off|
|09:52|Publish 26 °C retained|26|26|Off|
|09:58|Publish 27 °C normally|26|27|Off|
|10:00|Right subscribes|26|27|26|
|10:01|Publish 28 °C normally|26|28|28|

At 09:58 change the left display to 27 and leave the box alone. At ten the right receives a copy from the box. At 10:01 both get 28. Now bring in a third screen. Without any further publication, what will it see on subscribing? Look at column three.

Make every temperature publication retained and the right screen gets 27 at ten. That’s friendlier to newcomers. Yet if the last reading at 09:58 is still there tomorrow, a screen can produce a number just as quickly. Fast retrieval makes stale readings look fresh.

## Add a line of small print

Include the probe and sampling time in every payload. At ten the right screen can put “Sampled at 09:52, eight minutes ago” next to 26. Assume aligned clocks. Our exercise labels anything over five minutes old “awaiting an update”. The screen can show a value and give the reader a reason to wait. Five minutes is a classroom rule. A probe reporting hourly needs a different one.

To stop delivering old values to late subscribers after a while, specify a Message Expiry Interval on the MQTT 5.0 publication. Set 300 seconds on the 09:52 message and otherwise follow the table. It has expired by ten. The right screen waits for the next publication. The broker cannot erase text already drawn on the left display. The display program still needs its own age check.

To remove a retained value the protocol uses a retained publication with a zero-length payload. A digit zero and a pair of braces both have content. Existing matching subscribers can receive the empty payload too, so the parser needs to recognise it. Clear only the paper box in this exercise, leaving real topics alone.

Run the ten o’clock scene again with Retain Handling set to 2 on the right. It declines retained data on subscription, so the screen stays blank for a minute until 28 appears. The box still holds 26. If someone brings in the right screen for repair, ask what they selected on subscription before counting how often they hit refresh.

## What are old readings worth?

To redraw the morning curve we need both 09:52 and 09:58. The box can supply only the last reading designated for retention. History takes a separate record of individual samples. A display can tell us what it last saw. A table can tell us how we got there.

## Sources

- [OASIS · MQTT 5.0 sections 3.3 and 3.8, retention and expiry](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
- [EMQX · Retained Messages](https://docs.emqx.com/en/emqx/latest/guides/dashboard/retained.html)

## Reflections

A blank invites questions. An old number can be wonderfully reassuring. I’d give “eight minutes ago” as much space as the temperature. What the incoming reader lacks at ten is precisely those eight minutes the left display watched for them.

## A question to consider

Make the 27 °C publication at 09:58 retained too. At 09:59 another program submits a retained reading of 25 °C sampled at 09:40. What will the right display receive at ten? If the left only accepts later sampling times, how should the two screens explain the discrepancy?
