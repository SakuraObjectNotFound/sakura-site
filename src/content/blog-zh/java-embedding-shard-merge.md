---
title: "合并多个分片的候选文档"
description: "每个分片都选出了冠军，总榜还得再排一次。各分片可能同时返回同一篇文档。在使用相同打分规则的前提下，按 ID 取最高分，再交给统一排序；不同分数尺度需要先校准。"
pubDate: "2026-09-29"
updatedDate: 2026-12-15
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

## 两个分片各取冠军，能拼出全局前二吗

甲分片的前两名得 99、98 分，乙分片的冠军得 70 分。为了省传输，每个分片先只发冠军。再让甲多发一条，同时模拟乙也有甲的同名副本，看看结果如何变化。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var top = Map.of("a",99);
var two = Map.of("a",99, "b",98);
var other = Map.of("c",70);
for (var pool : List.of(merge(top, other), merge(two, other),
                        merge(two, Map.of("a",95, "c",70)))) {
    var ids = pool.keySet().stream()
        .sorted(Comparator.<String>comparingInt(pool::get).reversed())
        .limit(2).toList();
    System.out.println(ids + " " + pool.get("a"));
}
```

**新增输出**

```text
[a, c] 99
[a, b] 99
[a, b] 99
```

第一轮合并器压根没见到 b，再聪明的排序也恢复不了 98 分。第二轮全局前二都来自甲。第三轮 a 的副本只保留较高的 99 分，免去同一篇文档占两个位置的问题。实验假定两个分片分数可直接比较。

精确排序且分片内主键唯一时，取全局前 k 通常要允许每片提供前 k，并统一打平规则。合并后还有权限或版本过滤时，预留补取下一页的能力。

## 参考资料

- [为同分检索结果指定稳定顺序](/zh/blog/java-embedding-tie-order/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

把一个分片的分数从余弦相似度换成距离。此时取最大值会选错方向，数据契约必须写清“越大越好”还是“越小越好”。

## 思考

分片返回的候选过少会漏掉哪些全局结果？
