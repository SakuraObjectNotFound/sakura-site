---
title: "为同分检索结果指定稳定顺序"
description: "同分选手一刷新就换座，翻页的人可要眼花了。量化后相同分数并不少见。若只按分数排序，分页和回归测试可能摇摆。在分数相同时使用稳定文档编号作为第二排序键。"
pubDate: "2026-09-26"
updatedDate: 2026-12-15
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

## 同分页面翻到第二页，上一条又回来了

三篇文档都是九分，搜索每页只显示两条。第一页读完以后新增一篇编号更靠前的同分文章。排序规则一字未改，第二页却可能又见到老朋友。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var first = rank(Map.of("b",9, "c",9, "d",9));
var later = rank(Map.of("a",9, "b",9, "c",9, "d",9));
System.out.println(first.subList(0, 2));
System.out.println(later.subList(2, 4));
String cursor = first.get(1);
System.out.println(later.stream().filter(k -> k.compareTo(cursor) > 0).toList());
```

**新增输出**

```text
[b, c]
[c, d]
[d]
```

插入 a 把 c 从第二位推到第三位。跳过两条会重复读到 c。以 c 为界只往后取能读到 d，也意味着本轮不会展示新插入的 a。读者想看冻结结果还是最新动态，决定了这件事能否接受。

这里只因全员同分才能单独比较编号。跨分值时游标要同时记录分数和唯一编号，按分数降序、编号升序继续。若已有分数也会变，考虑绑定查询快照。

## 参考资料

- [给列表工具生成下一页游标](/zh/blog/java-tool-pagination/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

随机调换候选的插入顺序多次。稳定次序尤其适合对照两次回归报告，因为它消除了同分项制造的噪声。

## 思考

业务更新时间可以取代文档编号作为第二排序键吗？
