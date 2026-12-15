---
title: "逐题比较两个检索版本"
description: "总分打平，两版检索器却可能各错一半。平均分相同的两个版本可能答对了完全不同的题。按题号对齐，列出从命中变成漏检的样本，先复核这些回退。"
pubDate: "2026-08-31"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-31，实际撰写并上线于 2026-12-12。

两个检索版本都答对两道题，这个总数看不出有人失去了昨天还找得到的答案。把题号放在分数旁边，逐题配对，才能把消失的命中交给同事复查。

## 运行实验

将示例保存为 `RagPairedDelta.java`，用 JDK 17 执行 `java RagPairedDelta.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagPairedDelta {
  static List<String> losses(Set<String> oldHits, Set<String> newHits) {
    return oldHits.stream().filter(id -> !newHits.contains(id)).sorted().toList();
  }

  public static void main(String[] args) {
    var actual1 = losses(Set.of("q1", "q2"), Set.of("q2", "q3"));
    if (!Objects.equals(actual1, List.of("q1"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = losses(Set.of(), Set.of("q1"));
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[q1]
[]
```

旧版本命中 q1、q2，新版本命中 q2、q3。集合差只留下丢失的 q1，新增的 q3 可用反向比较得到。

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

同时列出新增命中和丢失命中，抽取各一条读原文。相同净增量可能掩盖不同业务类别的大幅退步。

## 思考

哪个业务类别最可能被总体净增益掩盖？
