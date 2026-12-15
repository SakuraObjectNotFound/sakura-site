---
title: "在切换向量索引前核对主键覆盖"
description: "文档总数刚好相等，也可能一份重复、一份走失。两份索引条数相同也可能漏了不同的文档。以冻结的清单为参照，比较主键集合；覆盖检查通过后才继续评估近邻和延迟。"
pubDate: "2026-09-30"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-30，实际撰写并上线于 2026-12-12。

旧索引有两篇，新索引也有两篇。要是新索引多收了一篇旧草稿，又恰好漏掉一篇已发布的文章，条数会完全对得上。切流量之前，拿发布清单逐项核对。

## 运行实验

将示例保存为 `EmbeddingIndexCutover.java`，用 JDK 17 执行 `java EmbeddingIndexCutover.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingIndexCutover {
  static Set<String> absent(Set<String> manifest, Set<String> loaded) {
    var missing = new TreeSet<>(manifest);
    missing.removeAll(loaded);
    return missing;
  }

  public static void main(String[] args) {
    var actual1 = absent(Set.of("a", "b"), Set.of("a", "c"));
    if (!Objects.equals(actual1, Set.of("b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = absent(Set.of("a"), Set.of("a"));
    if (!Objects.equals(actual2, Set.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[b]
[]
```

用候选集从清单做差，额外的 c 不能抵消缺失的 b。要报告额外项，可以把比较方向调换。

## 主键一个没少，为什么旧文章又出现了

待切换的索引应该有 A 的第二版和 B 的第一版。新索引里 A 仍是第一版，还多出一篇已经撤下的 C。先用原来的单向差集验收，再从反方向和版本维度各查一遍。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var plan = Map.of("A",2, "B",1);
var ready = Map.of("A",1, "B",1, "C",3);
System.out.println(absent(plan.keySet(), ready.keySet()));
System.out.println(absent(ready.keySet(), plan.keySet()));
for (String id : new TreeSet<>(plan.keySet())) {
    if (ready.containsKey(id) && !plan.get(id).equals(ready.get(id))) {
        System.out.println(id + " " + ready.get(id) + " -> " + plan.get(id));
    }
}
```

**新增输出**

```text
[]
[C]
A 1 -> 2
```

第一行空集合只证明计划中的主键在场。交换实参后，多余的 C 现了形。两侧共有的 A 需要再比一次修订号。三种差异分别对应补写、清理和更新，混成一个总数就很难安排重试。

验收时给两份清单固定同一截止点，再单独回放截止点后的增量。若版本号可能被复用，就比较实际参与向量化的文本摘要，并保留差异明细。

## 参考资料

- [在文本改版后失效向量缓存](/zh/blog/java-embedding-cache-revision/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

在候选索引中用一个额外主键替换一个必需主键。总数仍然一致，缺失清单却直接指出应重导哪一项。

## 思考

主键都齐全时，如何排查版本内容不一致？
