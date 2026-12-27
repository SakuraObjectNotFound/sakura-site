---
title: "The queue shrank by 2,000. How many jobs are done?"
description: "Separate ready, unacknowledged and finished readings to work out when a backlog drains and where waiting moves."
pubDate: "2026-12-27"
tags: ["Energy cloud", "RabbitMQ", "AMQP"]
featured: false
draft: false
summaryZh: "把待投递、待确认和已经处理的读数分开计数，算一算积压何时消退，等待又去了哪里。"
---

At 10:10 the dashboard shows 12,000 temperature records waiting for delivery to a worker. You fetch water and come back to 10,000. Five more glasses and we can go home?

Put the glass down. There’s another line on the same chart. It was zero and now says 2,000. These records went to workers and await acknowledgement. Add the two lines and you still have 12,000. The number that matters may never have moved.

## Move a record between piles

Use one RabbitMQ 4.2 queue on paper. Workers speak AMQP 0-9-1 with manual acknowledgements. Each acknowledges a temperature after successfully writing it to a test database. Leave out retries, discards, expiry and duplicate writes. Simulated records are equally sized and we’ll count items, leaving memory estimates aside.

One pile holds messages ready for delivery, often labelled Ready. The other holds delivered messages awaiting acknowledgement, often called Unacked. Move 2,000 sheets from the first to the second, briefly pausing arrivals and acknowledgements. One pile shrinks and the other grows. Only when an acknowledgement removes a sheet from the second pile does outstanding work fall.

A real write can finish a little before the acknowledgement arrives. The second pile may include records already stored. To count new database entries, check event IDs there. We’re counting receipts outstanding at the queue.

## Where did 12,000 come from?

Go back to ten. Start empty and admit 80 records a second for ten minutes. Workers process and acknowledge 60 a second. At constant rates the difference is 20 each second, giving 12,000 after 600 seconds. Equivalently 48,000 came in and 36,000 were acknowledged.

After 10:10 the simulated cabinets finish uploading old readings. New arrivals fall to 30 per second and workers keep up 60. Dividing 12,000 by 60 suggests 200 seconds, but another 6,000 arrive during those seconds. The two piles together shrink by only 30 per second.

|Simulated time|Total admitted|Total acknowledged|Outstanding|
|---|---|---|---|
|10:10:00|48000|36000|12000|
|10:13:20|54000|48000|6000|
|10:16:40|60000|60000|0|

The table uses continuous input. The opening paper shuffle is a separate demonstration taking no time out of this run. Catch-up takes 400 seconds. If arrivals stayed at 60 a second, workers could stay busy all day without reducing the total. When the oldest item finishes depends on delivery and processing order. The table can’t tell us that.

## How big are the desks?

Give each of two consumers a prefetch limit of 1,000, using RabbitMQ 4.2’s per-consumer limit, manual acknowledgement and no shared cap. Together they can hold up to 2,000 unacknowledged records, one possible explanation for the opening move. Reduce each limit to 100 and the combined ceiling becomes 200. The rest may wait in the queue.

A lower limit may free space at the workers and leave them idle while the next delivery travels. A higher limit can leave more work sitting with a slow worker, out of reach of others. Replay the same input twice. Record acknowledgement rates, both pile sizes and the arrival time of a particularly old sheet. Award a prize for the smallest first pile and the biggest desk could win.

Agree when to read the gauges. Read Ready at 10:10 and Unacked a few seconds later, and 100 sheets moving between piles in the meantime might get counted twice. Our table uses simultaneous snapshots. Keep collection times for real gauges sampled separately before chasing a small discrepancy.

## When the sender waits

If a broker receives messages faster than its internal components can handle them, RabbitMQ flow control can propagate back to publishing connections. Management may show `flow` and sends may feel slow. Applications can also bound the number of sends awaiting confirmation. Moving the limit changes where space for pending work is needed.

If the source still produces 80 per second and the entrance admits 60, one minute leaves 1,200 records at the source. Keeping every record means deciding where they wait, for how long and who will replay them. None has entered the queue yet, so the broker chart cannot show them.

## Sources

- [RabbitMQ 4.2 · Consumer Prefetch](https://www.rabbitmq.com/docs/4.2/consumer-prefetch)
- [RabbitMQ 4.2 · Flow Control](https://www.rabbitmq.com/docs/4.2/flow-control)
- [RabbitMQ 4.2 · Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/4.2/confirms)

## Reflections

A glass of water and 2,000 fewer sheets in the first pile. What a picture. If my job were to photograph only that pile, I’d have little incentive to move the camera sideways. Seeing both desks together tells me how long we’ll be sitting here.

## A question to consider

After 10:10 keep admitting 30 per second but acknowledge only 20 per second for two minutes before recovering to 60. Add a row for 10:12 and work out the new empty time. In a separate trial the source still produces 30 records per second for those two minutes but only 20 per second enter the queue. How many extra records must the source hold?
