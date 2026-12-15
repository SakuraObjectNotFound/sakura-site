---
title: "计算一次检索是否命中证据"
description: "检索带回十份材料，里面有一份能作证吗？工单有多份等价手册。只要前 k 条里出现一份就能回答时，用命中标记来评估；保存没命中的问题以便检查索引覆盖率。"
pubDate: "2026-08-03"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-03，实际撰写并上线于 2026-12-12。

证据排在第二位时，取一段和取两段会给同一道题记出不同结果。发布评测数字时写清取了几段，也保留这道题的证据编号，才能把命中还原出来。

## 运行实验

将示例保存为 `RagUniqueHit.java`，用 JDK 17 执行 `java RagUniqueHit.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagUniqueHit {
  static boolean hit(List<String> ranked, Set<String> gold, int k) {
    return ranked.stream().limit(k).anyMatch(gold::contains);
  }

  public static void main(String[] args) {
    var actual1 = hit(List.of("a", "b"), Set.of("b"), 1);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = hit(List.of("a", "b"), Set.of("b"), 2);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
false
true
```

同一个 b 在第一名之外、第二名之内。只改 k 就改变命中结果，比较报告必须注明检索深度。

## 参考资料

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

将同一份正确资料从第一名移到第三名，分别取 k=1 和 k=3。两种结果对应不同的提示预算，因此也该有不同的验收门槛。

## 思考

一题需要两份不同证据时，命中一份算成功吗？
