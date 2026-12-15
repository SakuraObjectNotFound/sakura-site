---
title: "按文档分组划分检索评测集"
description: "同一份文档的兄弟切片，别让它们分坐考场内外。同一手册的相邻切片落在训练和测试两边会使结果虚高。用稳定的文档族标识选分组，让重新切片也不会改变归属。"
pubDate: "2026-08-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-28，实际撰写并上线于 2026-12-12。

一份手册被切成十段，若九段进训练、一段进测试，模型很容易碰到见过的措辞。先给整份文档分组，再让它的切片跟着走，评测双方的边界才清楚。

## 运行实验

将示例保存为 `RagSplitByDoc.java`，用 JDK 17 执行 `java RagSplitByDoc.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagSplitByDoc {
  static int fold(String family, int count) {
    return Math.floorMod(family.hashCode(), count);
  }

  public static void main(String[] args) {
    var actual1 = fold("A", 5);
    if (!Objects.equals(actual1, 0)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = fold("B", 5);
    if (!Objects.equals(actual2, 1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
0
1
```

同一字符串的 Java 哈希值固定，再取非负余数。折数改变会重新分组，因此实验记录还需要保存折数。

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

给同一文档追加第二个切片，验证它仍属于同一个折。文档族的改名和合并要留映射，否则下次切分会漂移。

## 思考

跨语言翻译件应不应该共享一个文档族？
