---
title: "用最近秩法读端到端延迟"
description: "排好队，看看最慢那几位把延迟拖到了哪儿。用户等到最后一个字的时间包含检索和生成。固定口径后，对完成请求计算最近秩分位数，超时请求另报；小样本的 p95 常常就是最大值。"
pubDate: "2026-08-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-27，实际撰写并上线于 2026-12-12。

四个请求里，前三个很快，最后一个等了很久。报表上的 p95 应该落在哪一个请求上？先排出四次原始耗时，再按最近秩的约定取值，同事就能从记录重算你的图。

## 运行实验

将示例保存为 `RagTailLatency.java`，用 JDK 17 执行 `java RagTailLatency.java`。两个样例在本地运行，断言失败时程序会报出实际值。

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

## 检查结果

```text
10
40
```

先把四个样本排成 5、10、15、40。最近秩法取向上取整后的位置，p50 取第二项而 p95 取第四项。

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

只把一个慢请求改成超时，再计算成功请求的 p95。数值可能改善，用户体验却变差，这正是同时报告失败数的原因。

## 思考

超时阈值一改，如何保持两份延迟报告可比？
