---
title: "按模型结论分层抽取审查样本"
description: "稀有标签不常露面，抽查时得给它留个座。随机抽十张工单可能全是多数类。对已经洗牌的序列按类别限额抽取；如果用这些样本估算整体指标，还要恢复各类的真实权重。"
pubDate: "2026-11-25"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-25，实际撰写并上线于 2026-12-12。

一个队列里大多是账单问题，随手抽十张，很可能一张物流单也见不到。先给每类留审查名额，再从打乱的工单中取样。保留各类原来的数量，后面算总指标时还用得上。

## 运行实验

将示例保存为 `DecisionStratify.java`，用 JDK 17 执行 `java DecisionStratify.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionStratify {
  static List<String> sample(List<String> stream, int perClass) {
    var counts = new HashMap<String, Integer>();
    return stream.stream().filter(k -> counts.merge(k, 1, Integer::sum) <= perClass).toList();
  }

  public static void main(String[] args) {
    var actual1 = sample(List.of("A", "A", "B"), 1);
    if (!Objects.equals(actual1, List.of("A", "B"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = sample(List.of("A", "B"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[A, B]
[]
```

A 第二次出现时已经超过配额，B 的独立配额尚未使用。配额为零时不选取任何样本。

## 参考资料

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

若某一类不足配额，应保留实际抽到的数量。通过复制少数类样本补齐报表会扭曲审计证据。

## 思考

抽样比例不同的两周，结果应该如何比较？
