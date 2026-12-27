---
title: "The chart says ten gigabytes. Why is the bill still so large?"
description: "Give two time-series stores a fair trial. Account for indexes, logs, replicas, retention and backups, then check whether an old curve can still be recovered."
pubDate: "2026-12-27"
tags: ["Energy cloud", "Database", "TSDB", "Retention"]
featured: false
draft: false
summaryZh: "给两套模拟时序存储做一次公平复测。分清数据、索引、日志、副本、保留期和备份，再查一条旧曲线能不能找回来。"
---

An email arrives with two screenshots. The left reads 100 GB. The right reads 10 GB. Beneath them is a blank waiting for the percentage reduction in cost.

I would leave it empty. Scroll one line further. The left measures a whole machine. The right measures one table compressed yesterday. I can do the percentage exercise. If I renew the servers on that basis next month, finance may send me back to primary school.

## Give both candidates the same paper

Cover the product names and call them A and B. Every size and price below is invented. A GB means a billion bytes. Take seven days, a hundred devices and one report per device every ten seconds. Each report holds twenty measurements. Assume no loss or retries. There are 8,640 reporting instants per day, 6,048,000 messages in a week and 120,960,000 scalar readings.

A message could become twenty rows or twenty columns in one row. Bytes per row can hand the prize to the wrong system. Give both candidates the same timestamp resolution, quality flags, device IDs, numeric precision and query requirements. Both must recover the raw points for a brief excursion on day six. Put savings from dropping quality flags on a separate line naming exactly what disappeared.

## Wait a little longer after the last write

Replay the same messages in the same order. Measure once after ingestion and again after background compaction and compression settle. Record versions, elapsed time and peak disk occupancy during that work. A write-ahead log, often called a WAL, can help recover writes that have yet to reach stable storage when a process fails. Someone pays for that space too.

| Stable use for one online copy | A | B |
| --- | --- | --- |
| Data | 30 GB | 10 GB |
| Indexes | 8 GB | 9 GB |
| Logs and recent writes | 2 GB | 5 GB |
| Total | 40 GB | 24 GB |

These categories are disjoint in the exercise. A real product may store indexes inside data blocks. If a directory total already includes the index, adding the index metric again counts it twice. The Prometheus storage documentation illustrates how persistent blocks, recent data and logs have different lifecycles and how size retention has limits on what it can delete. Change products and you need a different manual.

Looking only at data, B saves two thirds. On total online use it saves 16 GB, a reduction of forty percent. The tidy ninety percent has shrunk twice already.

## Count the copies that would survive a loss

On paper, the service requires two online copies. Each has the sizes shown above. An independent backup occupies 14 GB for A and 12 GB for B. Assume steady use all month and fictional rates of one yuan per GB-month online and 0.2 for backups. A costs 80 plus 2.8. B costs 48 plus 2.4. The difference is 32.4 yuan, about 39.1 percent of A.

Change the purchasing unit to a minimum 50 GB disk per online copy. Both pay 100 yuan online. The backup difference is all of forty cents. What if B briefly reaches 56 GB during compaction? The stable figure of 24 cannot tell us whether the disk is large enough. A real bill can also include compute, operations, transfer and maintenance. If the old machines stay on rent, the saving may merely postpone expansion.

Leave one calculation for the next trial. Take one stable online copy and convert GB to bytes. Count twenty scalar readings per message. For A, 40,000,000,000 ÷ 120,960,000 gives about 331 bytes per reading. Use 24,000,000,000 in the numerator for B and get about 198. Both include the allocated index and recent-write costs in this run. Neither value is an intrinsic property of the engine. Replace a hundred devices with ten thousand reporting less frequently. Even if the scalar count stays fixed, series and index costs can change. Give device count and frequency separate fields on the next input sheet.

## Invite an old curve back

On day eight, simulate a review. Sort one sensor’s results over the same interval by measurement time. Compare counts, gaps, maximum values and quality flags. Restore a backup separately into an isolated environment and measure time to the first usable result. A live replica can faithfully replicate an accidental deletion. A restore drill tells you what the backup can actually do.

Now extend retention from seven days to thirty. Resist multiplying every line by thirty over seven. Log volume may track recent writes while older data compresses differently. Give a range, disclose that the test ran for less than a month and set a date to repeat it. That sentence is worth more than a promise to two decimal places.

## Sources

- [Prometheus documentation · Local storage, WAL and retention](https://prometheus.io/docs/prometheus/latest/storage/)

## Reflections

I like those forty cents. They drag a database selection meeting straight back to the purchasing page. The engineer wants to save disk space. The invoice sells disk tiers. Both people told the truth about different things.

## A question to consider

Historical curves get two visits per month. One is during an incident. How long could you wait for recovery? Once you include that constraint, which costs still need a quote?
