---
title: "给回答里的引用编号做范围检查"
description: "资料库可能有一万份文档，本轮只给模型三份。引用校验要对照本轮的 ID 集合，否则一个真实存在但本轮没见过的文档也会蒙混过关。"
pubDate: "2026-06-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-27，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 2.0 支持模型输出到结构化类型的转换。下面从字段已被提取的位置开始，为入库前的业务规则写一个可重复的测试。

## 运行实验

将示例保存为 `CitationIds.java`，用 JDK 17 执行 `java CitationIds.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class CitationIds {
  static boolean cited(Set<String> context, List<String> refs) {
    return !refs.isEmpty() && context.containsAll(refs);
  }

  public static void main(String[] args) {
    var actual1 = cited(Set.of("p1", "p2"), List.of("p2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cited(Set.of("p1"), List.of("p9"));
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

p2 确实在本轮提供的集合里。第二个回答引用 p9，清晰的格式也无法让它通过集合检查。

## 参考资料

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

调换上下文中的两段资料，重复校验。稳定文档 ID 能经得起重排，按出现次序临时编号则必须与本轮提示一同保存。

## 思考

文档重新分段后，已发布回答的引用该指向哪个版本？
