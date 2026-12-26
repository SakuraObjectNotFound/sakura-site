---
title: "Reading 42 returned and the display went back in time"
description: "Reorder four write attempts and decide where a late sample belongs in history and on the current display."
pubDate: "2026-12-27"
tags: ["Energy cloud", "RabbitMQ", "AMQP"]
featured: false
draft: false
summaryZh: "重排四次写入的先后，区分补历史、改当前值和重试冲突，给迟到的消息找个位置。"
---

Guess the number. The inlet measured 26 °C at nine, 27 a minute later and 28 at 09:02. All three records are in storage. Open the little window labelled “latest temperature” at 09:03 and it reads 27.

Before adjusting the probe clock, uncover two corners of each slip. The top left carries the sampling time. The bottom right bears the processing stamp. The slip for 27 has two stamps, one faint and one dark.

## Set the second slip aside

In this simulation one publisher uses one channel to submit three events to a RabbitMQ 4.2 queue without priorities. Two AMQP 0-9-1 consumers acknowledge manually after a successful write. The same cabinet and inlet probe assign increasing sequence numbers within one boot. All clocks agree.

|Event|Sampled|Temperature (°C)|Processing record|
|---|---|---|---|
|41|09:00:00|26|09:00:02 stored|
|42|09:01:00|27|09:01:03 first write failed, held for retry|
|43|09:02:00|28|09:02:02 stored|
|42|09:01:00|27|09:02:20 retry succeeded|

Assume the worker holding 42 waits through a temporary write problem. The other finishes 43 first. At twenty seconds past the minute 42 finally succeeds. The queue need never change delivery order for this to happen. Someone who starts first can finish last.

Alternatively a channel can close and unacknowledged messages can be requeued for another worker. RabbitMQ lists redelivery among the reasons observed order can change. A redelivery flag suggests an earlier delivery. Check business records to learn whether a write completed. If upstream publishes the same event again it can even arrive with fresh delivery metadata.

## One slip, two books

The first book records history by event time. At 09:02:10 we have 41 and 43, with a hole in the middle. Ten seconds later 42 fills it. Discard every number below the current one and the display looks fine while tomorrow’s chart loses a minute permanently.

The second book has a cover showing the current value. Try the old rule of copying every successful write onto it. You get 26, 28, 27. That explains the puzzle. The cover records the last job finished and readers expect the last sample taken.

Sequence follows sampling order strictly within this cabinet, probe and boot. Replace the cover only for a higher number. At twenty seconds, history gains one row and the cover keeps 43. Under concurrency the comparison and replacement need a single conditional update. Two writers could otherwise both read 41 first and let the slower writer overwrite the newer reading.

## What did the faint stamp mean?

Change one condition. The first write of 42 succeeded but its reply was lost. The most honest status is “unconfirmed”. Label it a failure and the next person will add a second row with every confidence.

Identify a historical event by cabinet, probe, boot and sequence. On retry, compare identical content under the same ID with the existing record and reuse it. If the same ID returns with 29 degrees, save both versions for investigation. It could be a correction or an ID collision. Count these outcomes separately so you can distinguish extra attempts from missing records actually restored.

A restart with numbering back at one breaks the simple comparison against 43 on the cover. A random boot ID cannot establish chronology alphabetically. We need a verified boot sequence, or trustworthy sampling times and a rule for ties. With insufficient evidence, keep both records and defer changing the cover.

## Let retries end

For a separate paper exercise, wait two seconds after a temporary write timeout and try again. If still uncertain, wait eight seconds for another try. Move unresolved events to a review list with the original event and last error. Waiting eight seconds cannot supply a missing probe name, so inspect malformed input first. These delays are independent of the original timeline. The protocol sets no two-retry business rule here.

## Sources

- [RabbitMQ 4.2 · Queues and message ordering](https://www.rabbitmq.com/docs/4.2/queues)
- [RabbitMQ 4.2 · Reliability Guide](https://www.rabbitmq.com/docs/4.2/reliability)

## Reflections

When 42 finally arrived the cover didn’t move. Ask the writer for a before-and-after picture of the cover and the trip looks wasted. Turn the page and a silent minute has its voice back.

## A question to consider

Change 43’s sample time to 09:01:00 as well and keep both sequence numbers. If storage identifies a row solely by probe and time, which reading might remain? Assuming both are genuine, what would you add to history and to the cover?
