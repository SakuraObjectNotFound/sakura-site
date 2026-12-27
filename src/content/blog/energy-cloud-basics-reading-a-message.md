---
title: "Who put 24 °C on the screen?"
description: "Start with a simulated cabinet message. Identify the probe, read a topic and payload, and work out which of three times will find the sample again."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "Timestamps", "Basics"]
featured: false
draft: false
summaryZh: "从零读一条储能柜的模拟消息。认出测点、主题和正文，分开采样、收到和查到的时间，给下一位读者留一张查数单。"
---

“How warm is the air coming in?”

“Twenty-four degrees.”

“Which cabinet?”

Please don’t send that photo again. On the second viewing I can make out a speck of dust beside the decimal point. I still have only half the screen.

Take a sheet of paper and draw in the missing half. Every reading here comes from a fictional shift sheet. A pencil will do. We can leave the equipment and the software alone.

## Give the photograph its first column back

An energy storage cabinet can have several temperature probes. Where a probe sits determines what question its reading can answer. On our sheet, a cabinet ID and a position together identify one measurement location.

Find the last reading from the inlet of cabinet C before nine. The table uses local time, eight hours ahead of UTC. All three rows belong to the same day and the table contains every reading before nine.

|Cabinet|Position|Sample time|Temperature (°C)|
|---|---|---|---|
|C|outlet|08:59:56|24|
|C|inlet|08:59:58|24|
|C|inlet|09:00:20|25|

Cover the last column. Row one is in the wrong place. Row three came too late. Uncover row two and there’s our 24. If I sent only that final column, someone could give the right temperature while pointing to the wrong probe.

Hand a single row to the next reader. What name would you put on it?

## A name on the outside and a reading inside

The program collecting readings is ready to send one. We’ll use MQTT 5.0, a protocol that sets the rules for exchanging messages between programs. Here is our paper representation. The first line gives the topic. The second is the content, also called the payload.

```text
class/C/inlet/temperature
{"seq":8,"at":"2025-07-01T00:59:58Z","celsius":24}
```

Read the four parts between slashes as classroom exercise, cabinet C, inlet and temperature. Replace the third part with `outlet` and the other 24 has somewhere to go. We chose those names for the exercise. At another site, ask for its naming guide.

The second line uses JSON. Inside the braces, draw a line from each of the three names to its value. The 8 after `seq` is a sample number assigned by this probe since its last start. Another probe may have its own sample 8. The name `at` introduces the sampling time. The value of `celsius` gives the temperature in degrees Celsius. To prepare the third row for sending, change the number to 25 and give that reading its own sampling time and sequence.

But it’s nearly nine on the shift sheet. How can it still be before one on the slip?

## Move just one clock forward eight hours

Split `2025-07-01T00:59:58Z` at the T. The date comes first, followed by the time. The Z at the end tells us the offset from Coordinated Universal Time (UTC) is zero. The shift sheet uses UTC+8. Add eight hours to 00:59:58 to get 08:59:58, exactly the time on row two. The shift sheet already includes that adjustment. Apply it again and we’ll be in the afternoon.

Give the recording program a blank sheet. Write the exact topic it wants to receive. The recorder registers this interest with a program called a broker. That step is called subscribing. Once the subscription succeeds, the collector sends a message to the broker, an action called publishing. The broker checks the topic and forwards the message to a matching subscriber.

For this round both programs stay connected and each matching message arrives once. Try walking the outlet slip through the same steps. Our recorder subscribed only to the inlet. The outlet reading goes elsewhere.

## At what point in those seven seconds was the row saved?

The recorder also arranges incoming readings in rows and saves them in a database for later retrieval. Select a period for one probe and sort its readings by sampling time to get a temperature series.

Here are the records for sample 8. All clocks agree and we’re back in UTC on the same day.

|Source|Time|Evidence|
|---|---|---|
|Collector|00:59:58|Cabinet C, inlet, sample 8, 24 °C|
|Recorder|01:00:02|The message arrived|
|Person doing the lookup|01:00:05|The row was already in the query result|

Two seconds before the hour to two seconds after it gives four seconds. Three seconds later someone had already found the row. Leave the box marked “write completed at” open. We know the write had succeeded by the time of the lookup. The seven seconds include any waiting, forwarding and querying. These records can’t divide the time among them.

Now put both inlet readings on a dashboard. The horizontal axis uses sampling time. For the query we’ll use the Flux range rule, including the start and excluding the stop. Look at C’s inlet from 01:00 to 01:01. Even with sample 8 safely stored, the only point in view should be 25 °C. Move the start back one minute to 00:59 and 24 °C comes into view too.

Try a caption for that half-screen photo. “1 July 2025, cabinet C inlet, sampled at 08:59:58 UTC+8, number 8, 24 °C.” That gives the next reader enough to go and find the row independently.

## Sources

- [EMQX · MQTT topics, publishers and subscribers](https://docs.emqx.com/en/emqx/latest/get-started/messaging/mqtt-concepts.html)
- [IETF · RFC 8259 section 4, JSON objects](https://datatracker.ietf.org/doc/html/rfc8259#section-4)
- [IETF · RFC 3339, timestamps and local offsets](https://datatracker.ietf.org/doc/html/rfc3339)
- [InfluxData · Flux range boundaries](https://docs.influxdata.com/flux/v0/stdlib/universe/range/)

## Reflections

I like to zoom in on the important number when I photograph a screen. Come the second lookup, I find myself trying to drag the picture past its edges. Everyone remembers the time while the photo is being taken. By tomorrow my phone can vouch only for the instant I pressed the shutter.

## A question to consider

Another slip from C’s outlet bears the sampling time `2025-07-01T16:00:04Z`. What date and time belong on the local shift sheet? To retrieve it alongside an inlet sample taken in the same second, what is missing from the recorder that subscribed only to the inlet?
