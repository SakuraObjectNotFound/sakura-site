---
title: "Calculate nearest-rank tail latency"
description: "Line up the requests and meet the ones holding up the tail. Measure through the final token, then take a nearest-rank percentile of completed requests. Report timeouts separately. Small samples often put p95 at the maximum."
pubDate: "2026-08-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "排好队，看看最慢那几位把延迟拖到了哪儿。用户等到最后一个字的时间包含检索和生成。固定口径后，对完成请求计算最近秩分位数，超时请求另报；小样本的 p95 常常就是最大值。"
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
    return sorted.get((int) Math.ceil(p * sorted.size() / 100.0) - 1);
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

## Dated sources

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Turn one slow completion into a timeout. Successful-request p95 may improve while service gets worse, which is why failure counts belong beside the percentile.

## A question to consider

How can latency reports stay comparable after a timeout change?
