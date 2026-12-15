---
title: "别让重叠切片重复占满上下文"
description: "同一句话戴着三个切片编号来排队了。滑窗索引可能重复返回同一个段落。按稳定段落 ID 保留最靠前的出现，再截取预算，观察多出来的位置能否装入另一份证据。"
pubDate: "2026-08-08"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-08，实际撰写并上线于 2026-12-12。

检索器找回五段文字，最靠前的两段恰好都出自同一份材料。先截取再去重，第二个来源可能永远到不了模型。用一份有重叠的候选列表，把两个操作的顺序验清楚。

## 运行实验

将示例保存为 `RagDuplicateChunks.java`，用 JDK 17 执行 `java RagDuplicateChunks.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagDuplicateChunks {
  static List<String> select(List<String> ranked, int k) {
    return ranked.stream().distinct().limit(k).toList();
  }

  public static void main(String[] args) {
    var actual1 = select(List.of("a", "a", "b"), 2);
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = select(List.of(), 2);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[a, b]
[]
```

先截两项会得到两个 a。去重在先时第二个位置才留给 b，因此处理顺序本身就是被测试的规则。

## 参考资料

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

把重复段落换成措辞相似但 ID 不同的段落。精确去重会保留它们，语义去重需要另设阈值并抽检误删。

## 思考

保留相邻段落何时比去重更有价值？
