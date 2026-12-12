---
title: "在导入预计算向量时检查维度"
description: "新导入的数据混用了两套向量模型。检查每行长度，把错误行带上来源行号退回；零维也属于配置错误。"
pubDate: "2026-09-03"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-03，实际撰写并上线于 2026-12-12。

## 背景与做法

在向量检索流水线中，导入侧的错误往往要到查询时才暴露。下面将一项验收条件放到 Java 侧，使用很小的数据把原因定位到具体输入。

## 运行实验

将示例保存为 `EmbeddingShape.java`，用 JDK 17 执行 `java EmbeddingShape.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingShape {
  static boolean shape(double[] row, int expected) {
    return expected > 0 && row.length == expected;
  }

  public static void main(String[] args) {
    var actual1 = shape(new double[] {1, 2}, 2);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = shape(new double[] {1}, 2);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

宽度为二的行与清单匹配；单个坐标不能靠补零伪装成同一空间中的完整观测。

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

在同一批第三行混入错误长度。逐行隔离能够保住前两行，也要求提交日志准确标明哪些行已写入。

## 思考

批次混用维度时应整批拒绝还是隔离坏行？
