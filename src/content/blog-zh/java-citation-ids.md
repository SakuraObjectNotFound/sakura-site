---
title: "给回答里的引用编号做范围检查"
description: "答案引用了第六条，资料一共只有五条。资料库可能有一万份文档，本轮只给模型三份。引用校验要对照本轮的 ID 集合，否则一个真实存在但本轮没见过的文档也会蒙混过关。"
pubDate: "2026-06-27"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-27，实际撰写并上线于 2026-12-12。

回答在句尾标了 p9，看起来像一条正经引用。这次请求实际只附了三段材料。核对引用时，先把这次交给模型的编号摆出来，再逐个看它引用了谁。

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
