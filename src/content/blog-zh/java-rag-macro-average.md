---
title: "让小语种也进入评测平均数"
description: "大语种一嗓子，平均数就听不见旁边那桌了。一百道英文题和两道中文题混在一起时，总体分数几乎由英文决定。先算每种语言的命中比例，再计算组间平均，并同时报告组大小。"
pubDate: "2026-08-20"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-20，实际撰写并上线于 2026-12-12。

一组题全答对，另一组一道也没答对。只要第一组题量大，总分仍然可能很好看。把每组自己的分母写出来，就能分清我们是在描述一张随机工单，还是在描述一种语言的体验。

## 运行实验

将示例保存为 `RagMacroAverage.java`，用 JDK 17 执行 `java RagMacroAverage.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagMacroAverage {
  static double macro(List<List<Boolean>> groups) {
    return groups.stream()
        .filter(g -> !g.isEmpty())
        .mapToDouble(g -> (double) Collections.frequency(g, true) / g.size())
        .average()
        .orElseThrow();
  }

  public static void main(String[] args) {
    var actual1 = macro(List.of(List.of(true, true, true), List.of(false)));
    if (!Objects.equals(actual1, 0.5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = macro(List.of(List.of(true, false)));
    if (!Objects.equals(actual2, 0.5)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
0.5
0.5
```

三个命中与一个漏检直接合并会得到 75%。按两组先算则分别是 100% 和 0%，组平均为 50%。

## 参考资料

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

再加入只有一道题的语言组。宏平均给它同样权重，发布结果时应怎样展示其不确定性？

## 思考

哪种语言的样本量需要先扩大，才值得比较版本差异？
