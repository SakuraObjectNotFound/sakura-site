---
title: "为同分检索结果指定稳定顺序"
description: "同分选手一刷新就换座，翻页的人可要眼花了。量化后相同分数并不少见。若只按分数排序，分页和回归测试可能摇摆。在分数相同时使用稳定文档编号作为第二排序键。"
pubDate: "2026-09-26"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-26，实际撰写并上线于 2026-12-12。

昨天和今天的检索得分一模一样，两篇文章却交换了顺序。复查时先找并列分数；如果没有第二个排序条件，回放也就没有一个固定结果可以核对。

## 运行实验

将示例保存为 `EmbeddingTieOrder.java`，用 JDK 17 执行 `java EmbeddingTieOrder.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingTieOrder {
  static List<String> rank(Map<String, Integer> scores) {
    return scores.keySet().stream()
        .sorted(
            Comparator.<String>comparingInt(scores::get)
                .reversed()
                .thenComparing(Comparator.naturalOrder()))
        .toList();
  }

  public static void main(String[] args) {
    var actual1 = rank(Map.of("b", 4, "a", 4));
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = rank(Map.of("a", 1, "b", 3));
    if (!Objects.equals(actual2, List.of("b", "a"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[a, b]
[b, a]
```

分数高的先出，只有分数相同才按 ID 比较。排序使用原始整型分数，没有在比较器中作减法。

## 参考资料

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

随机调换候选的插入顺序多次。稳定次序尤其适合对照两次回归报告，因为它消除了同分项制造的噪声。

## 思考

业务更新时间可以取代文档编号作为第二排序键吗？
