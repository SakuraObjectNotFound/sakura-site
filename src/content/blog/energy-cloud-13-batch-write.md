---
title: "Wait for three readings. How long does the sixth wait?"
description: "Use six arrivals to work out batch waiting times, then reconcile a partial write and a missing response."
pubDate: "2026-12-27"
tags: ["Energy cloud", "InfluxDB", "HTTP"]
featured: false
draft: false
summaryZh: "用六次到达演算批量写入的等待，再拆开一次部分写入和一次回执丢失。"
---

Let’s save a simulated cabinet a few trips. A writer used to submit a database request for every reading. Today it has an envelope for three. Three readings arrive in the first two seconds and the first envelope leaves. Four and five follow. Six arrives late and faces an awkward fact. There will be no seventh reading today.

Surely six should leave with four and five? It will if we only count slips. Now add a timer and check whether four and five are still there when six arrives.

## Set an alarm for the first slip

Lay out six arrivals, timed in seconds since the simulator started. Each slip holds one complete line of InfluxDB line protocol with a probe, sample time and temperature. Arrival time measures waiting here. The database still gets the individual sampling times.

```text
Event      A   B   C   D   E   F
Arrival    0   1   2   7   8  14
```

With only a count rule, the first three leave at second two. The next three leave at second fourteen. D waits longest at seven seconds. If F never comes, D could wait indefinitely.

Run it again. Start a five-second timer when the first slip enters an empty envelope. Seal it at three slips or when the timer rings, whichever comes first. Cancel that timer. Start the next one only when a new slip arrives. Assume sealing and changing envelopes take no time.

|Envelope|Contents|Sealed at second|Individual waits (s)|
|---|---|---|---|
|One|A, B, C|2|2, 1, 0|
|Two|D, E|12|5, 4|
|Three|F|19|5|

F misses the previous envelope by two seconds and waits five seconds alone. A planned shutdown at second fifteen should flush the remaining envelope and account for the outcome before exiting. On a crash a timer cannot save a slip held only in memory.

A different program might ring every five seconds from startup. D arrives at seven and leaves at the bell at ten after only three seconds. Both settings might read “five-second batching” and yield different waits or groupings. Specify when the clock starts for the next shift.

## One slip from envelope two comes back

Use the InfluxDB OSS 2.x `/api/v2/write` endpoint. Separate lines with newlines and batch them to reduce requests. The official optimisation guide recommends batches of 5,000 lines. Three lets us trace every wait. A practical size depends on bytes per line, how long filling takes and when each point must become queryable.

Suppose the test bucket retains one day. D is a late report sampled two days ago. E is fresh. Both lines are well formed. Following the write troubleshooting guide, suppose this envelope gets HTTP 422 and the response reports one point outside retention. A lookup by each probe and timestamp finds E and misses D.

Neither marking both complete nor resending the entire envelope forever will do. Record E as written and keep D for review with its original time and rejection reason. If historical backfill matters, establish a destination for old samples. Changing the date to today would invent a temperature nobody measured today.

Descriptions of partial write errors vary across API references and versions. Keep the actual version, status, error category from the body and point-level evidence. Guess from a status alone and D and E could trade receipts.

## No reply to the third envelope

Assume the first gets 204. Under this OSS endpoint’s documented behaviour all three are written. The third request times out without a response. Four confirmed writes, one rejection and one unknown account for six slips. A form with only success and failure has no seat for F.

Retrieve F’s original measurement, full tag set and timestamp. Check its fields. If the record is clearly F, mark it complete. If a retry is warranted, keep the sampling time and content unchanged and log the attempt. Omitting the timestamp lets the server supply a receipt time and a retry could create another point. Check for intervening corrections too. Replaying an old value could overwrite a newer one.

Three envelopes save three requests in this example. We can count the waits, rejections and items needing review. Six paper slips cannot measure a throughput gain.

## Sources

- [InfluxDB OSS 2.x · Optimise writes](https://docs.influxdata.com/influxdb/v2/write-data/best-practices/optimize-writes/)
- [InfluxDB OSS 2.x · Troubleshoot writes and rejected points](https://docs.influxdata.com/influxdb/v2/write-data/troubleshoot/)
- [InfluxDB OSS 2.x · Write API responses](https://docs.influxdata.com/influxdb/v2/api/write/)

## Reflections

I thought capacity was the most interesting question about an envelope. Looking at the lonely slip waiting until second nineteen, I’d put closing time on the acceptance checklist. People know nobody else is coming today. The envelope doesn’t.

## A question to consider

Move F to second eleven and add G at second thirteen. Keep the three-slip or five-second rule. Rebuild the envelopes and mark the longest wait. Which envelope needs attention for a planned shutdown at second sixteen?
