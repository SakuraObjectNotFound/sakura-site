---
title: "拦截会污染相似度排序的非有限数"
description: "NaN 一来，排行榜连冠军都不好意思宣布。一个 NaN 就能让后续的点积失去意义。反序列化后立即检查每个坐标，在日志里记录行号和坐标位置，便于追踪生成批次。"
pubDate: "2026-09-07"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-07，实际撰写并上线于 2026-12-12。

一批向量读到一半，某行第二个坐标成了 NaN。把坏行隔离在导入阶段，日志还能指出原始行和下标；等到排序出现奇怪结果，再往回找就要穿过整条管线。

## 运行实验

将示例保存为 `EmbeddingFinite.java`，用 JDK 17 执行 `java EmbeddingFinite.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingFinite {
  static int badCoordinate(double[] v) {
    for (int i = 0; i < v.length; i++) if (!Double.isFinite(v[i])) return i;
    return -1;
  }

  public static void main(String[] args) {
    var actual1 = badCoordinate(new double[] {0, Double.NaN});
    if (!Objects.equals(actual1, 1)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = badCoordinate(new double[] {0, -1});
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
1
-1
```

从左到右扫描，遇到 NaN 返回下标 1。正常行返回 -1，调用方可以把首个坏位置记入批次报告。

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

再注入正无穷。把坏坐标替换为零会改变近邻关系，我倾向保留原行编号，回到计算环节排查。

## 思考

如果非有限数总出现在同一个坐标，应回查哪一步？
