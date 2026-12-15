---
title: "Why a ninefold drop in p95 can hide two missing answers"
description: "Change a timeout and watch p95 improve while readers lose answers. Recalculate twenty requests, track retries and see why averaging two server percentiles fails."
pubDate: "2026-08-27"
updatedDate: "2026-12-15"
tags: ["Deep dives", "Java", "AI", "RAG Evaluation"]
summaryZh: "超时门槛改小，报表顿时快了九倍。拿二十次请求和两个超时重算 p95，再把两台机器的结果合并，看看消失的等待去了哪儿。"
---

> Series date 2026-08-27. Written and first posted on 12 December 2026.

Three requests finish quickly and the fourth takes much longer. Which observed time appears at p95? Sort the four measurements and apply the stated nearest-rank rule so someone else can reproduce the chart.

## Run the experiment

Save the example as `RagTailLatency.java` and run `java RagTailLatency.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagTailLatency {
  static int percentile(List<Integer> ms, int p) {
    if (ms.isEmpty() || p < 1 || p > 100) throw new IllegalArgumentException();
    var sorted = ms.stream().sorted().toList();
    return sorted.get((int) Math.ceil((double) p * sorted.size() / 100.0) - 1);
  }

  public static void main(String[] args) {
    var actual1 = percentile(List.of(40, 5, 15, 10), 50);
    if (!Objects.equals(actual1, 10)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = percentile(List.of(40, 5, 15, 10), 95);
    if (!Objects.equals(actual2, 40)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
10
40
```

Sort to 5, 10, 15 and 40. Rounding the rank upward selects the second item for p50 and fourth for p95.

## A one-line change that makes p95 beautiful

Prepare twenty synthetic requests for one service. The first eighteen take 100 milliseconds apiece, the nineteenth takes 900 and the last takes 1,200. Set the deadline at 1,500 milliseconds and all twenty succeed. Nearest-rank p95 selects the nineteenth observation, 900 milliseconds.

Tighten the deadline to 500 milliseconds. Assume the others are unaffected and the last two terminate exactly at the cutoff. Among successful requests the eighteenth of eighteen now gives a p95 of 100 milliseconds. The report shows a ninefold improvement. Readers received eighteen complete answers where they once received twenty.

| Measure | 1,500 ms cutoff | 500 ms cutoff |
|---|---:|---:|
| Started | 20 | 20 |
| Successful | 20 | 18 |
| Successful p95 | 900 ms | 100 ms |
| Time to terminal state p95 including timeouts | 900 ms | 500 ms |
| Successful within one second | 95% | 90% |

I would bring the last row to a product discussion. It requires an agreed time objective and counts unanswered requests in the denominator. The previous row asks how long someone waited for any final state. Failure logs alone cannot tell us when those last two requests would have completed. Treating them as 500-millisecond successes gives credit for answers that never appeared.

## The clocks inside one answer

A streaming interface can draw an empty bubble quickly. Imagine a click at zero, a searching message at 20 milliseconds, retrieval at 220, the first readable text at 620 and the final text at 2,400. The bubble, the first useful text and the full delivery each explain a different part of the experience.

When an SDK retries once, the provider sees two calls. The reader asked one question. I give the user action a correlation ID with individual attempts beneath it. The experience report runs from the first click to the final outcome. The provider report counts attempts. Mixing them into one column gives extra weight to the slow requests that needed retries.

Measure elapsed time within a process with a monotonic clock. Local clocks on different machines lack a common origin for this purpose. Correlate events with traces and use one client clock for the total. Some preparation can overlap retrieval, and the p95 values of distinct stages generally belong to different requests. Adding them can invent a reader who never visited the site.

## Why averaging percentiles across servers fails

Server A handles a hundred requests at 100 milliseconds each. B handles one at 2,000 milliseconds. Their respective p95 values are 100 and 2,000. Their arithmetic mean is 1,050. Combining all 101 observations, nearest rank selects observation 96, still 100.

Even a request-weighted mean cannot reconstruct the distribution in general. For a small experiment pool the raw observations. With compatible production histograms, aggregate bucket counts over the same interval before estimating the quantile. Buckets have width, so this is an estimate. A business objective of one second makes one second a useful explicit bucket boundary for counting eligible completions.

The original four samples also make a good check on the algorithm name. We use nearest rank here. Some spreadsheets interpolate between neighbouring values. Exchanging one raw column and the method can save an evening of dashboard archaeology.

[Prometheus histograms and summaries](https://prometheus.io/docs/practices/histograms/) · [Sample quantile definitions](https://www.rdocumentation.org/packages/stats/versions/3.6.2/topics/quantile) · [Time spent in the executor queue](/blog/java-bounded-queue/) · [End-to-end remote desktop latency](/blog/bandwidth-and-latency/)

## Dated sources

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Turn one slow completion into a timeout. Successful-request p95 may improve while service gets worse, which is why failure counts belong beside the percentile.

## A question to consider

How can latency reports stay comparable after a timeout change?
