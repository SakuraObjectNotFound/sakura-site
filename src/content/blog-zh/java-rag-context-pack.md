---
title: "把证据放进固定上下文预算"
description: "上下文只剩一个行李箱，哪几段证据先装？为问题和输出预留空间后，只剩少量 token。例子接收已经分词的长度，跳过装不下的段落，保留原始优先级。"
pubDate: "2026-08-11"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-11，实际撰写并上线于 2026-12-12。

一段较长的证据放不进剩余上下文，排在它后面的两段短文却刚好放得下。遇到第一段超长时是停下还是继续看，会决定模型最后读到了谁的材料。

## 运行实验

将示例保存为 `RagContextPack.java`，用 JDK 17 执行 `java RagContextPack.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagContextPack {
  static List<Integer> pack(List<Integer> lengths, int budget) {
    var selected = new ArrayList<Integer>();
    for (int i = 0; i < lengths.size(); i++) {
      int n = lengths.get(i);
      if (n > 0 && n <= budget) {
        selected.add(i);
        budget -= n;
      }
    }
    return selected;
  }

  public static void main(String[] args) {
    var actual1 = pack(List.of(8, 3, 2), 5);
    if (!Objects.equals(actual1, List.of(1, 2))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = pack(List.of(5, 1), 5);
    if (!Objects.equals(actual2, List.of(0))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[1, 2]
[0]
```

长度 8 超预算后继续看下一段，3 加 2 恰好填满。返回的是段落索引，方便再取原文。

## 参考资料

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

交换一个长段落和两个短段落的顺序。贪心装箱保留排名偏好，但答案需要两段联合证据时应检查证据是否齐全。

## 思考

证据必须成对进入时，你会怎样调整装箱规则？
