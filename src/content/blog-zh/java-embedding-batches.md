---
title: "将离线向量导入拆成可复查的小批次"
description: "最后一个批次常常比其他批次短。用半开区间描述每批覆盖的记录，检查相邻边界是否衔接，并给每批保存实际成功条数。"
pubDate: "2026-09-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-27，实际撰写并上线于 2026-12-12。

## 背景与做法

在向量检索流水线中，导入侧的错误往往要到查询时才暴露。下面将一项验收条件放到 Java 侧，使用很小的数据把原因定位到具体输入。

## 运行实验

将示例保存为 `EmbeddingBatches.java`，用 JDK 17 执行 `java EmbeddingBatches.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingBatches {
  static List<String> batches(int rows, int size) {
    if (rows < 0 || size < 1) throw new IllegalArgumentException();
    var out = new ArrayList<String>();
    for (long i = 0; i < rows; i += size) out.add(i + ".." + Math.min(i + size, rows));
    return out;
  }

  public static void main(String[] args) {
    var actual1 = batches(5, 2);
    if (!Objects.equals(actual1, List.of("0..2", "2..4", "4..5")))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = batches(0, 2);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[0..2, 2..4, 4..5]
[]
```

区间左闭右开，最后一个 4..5 只含下标 4。空输入没有批次，因此也无需发一个空的导入请求。

## 参考资料

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

假设第三批失败，只重放第三批。行号稳定依赖不可变输入文件，所以重试记录还需要文件版本。

## 思考

批次中间部分提交后，如何准确续传？
