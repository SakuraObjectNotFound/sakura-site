---
title: "合并多个分片的候选文档"
description: "每个分片都选出了冠军，总榜还得再排一次。各分片可能同时返回同一篇文档。在使用相同打分规则的前提下，按 ID 取最高分，再交给统一排序；不同分数尺度需要先校准。"
pubDate: "2026-09-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-29，实际撰写并上线于 2026-12-12。

两个分片各自列出最像的文档，合在一起时，同一篇可能占两个位置。先按文档 ID 汇合，并明确重名时保留哪一个分数，再交给后续排序。

## 运行实验

将示例保存为 `EmbeddingShardMerge.java`，用 JDK 17 执行 `java EmbeddingShardMerge.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingShardMerge {
  static Map<String, Integer> merge(Map<String, Integer> a, Map<String, Integer> b) {
    var out = new HashMap<>(a);
    b.forEach((id, s) -> out.merge(id, s, Math::max));
    return out;
  }

  public static void main(String[] args) {
    var actual1 = merge(Map.of("x", 2), Map.of("x", 4));
    if (!Objects.equals(actual1, Map.of("x", 4))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = merge(Map.of(), Map.of("y", 1));
    if (!Objects.equals(actual2, Map.of("y", 1))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
{x=4}
{y=1}
```

两个分片同时返回 x 时保存 4。遇到一个全新 ID 时直接写入，所以同一逻辑覆盖重复与首次出现。

## 参考资料

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

把一个分片的分数从余弦相似度换成距离。此时取最大值会选错方向，数据契约必须写清“越大越好”还是“越小越好”。

## 思考

分片返回的候选过少会漏掉哪些全局结果？
