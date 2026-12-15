---
title: "检查摘录是否真的出现在原材料里"
description: "引号很容易打，原文里真有这句话吗？摘要里的“免费退换”可能比原文多一个字。把引文按原样与当前文档版本匹配；这个检查只能证明文字出现过，语境还要另审。"
pubDate: "2026-06-24"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-24，实际撰写并上线于 2026-12-12。

退款说明里多了一个 free，客服看到的承诺就变了。核对模型摘录时，可以先做一项便宜的检查：连同这个词一起，整段话在原材料的哪个位置出现过？

## 运行实验

将示例保存为 `EvidenceSpan.java`，用 JDK 17 执行 `java EvidenceSpan.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EvidenceSpan {
  static boolean quoted(String doc, String quote) {
    return !quote.isBlank() && doc.contains(quote);
  }

  public static void main(String[] args) {
    var actual1 = quoted("Returns within 30 days", "30 days");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = quoted("Returns within 30 days", "free returns");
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

第一条引用在材料中连续出现。第二条新增了 free，逐字匹配会在这里拦下多出来的承诺。

## 参考资料

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

找一段含“此前不支持免费退换”的说明，再用“免费退换”作引文。这个反例能显示子串匹配在否定句里的局限。

## 思考

怎样证明一条准确引文确实支持回答中的结论？
