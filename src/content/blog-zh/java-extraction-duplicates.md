---
title: "按行号发现重复提取的发票明细"
description: "同一商品可合法地出现在两行。用页内唯一行号检查重复，给跨页资料再加页号；用商品名去重会吞掉真实购买记录。"
pubDate: "2026-06-28"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
firstPublished: 2026-12-12
---

第二页也有第 2 行，这和第一页第 2 行被抄两次是两件事。把页号写进行标识，一份提取结果里究竟多出哪一行，就有了可回查的依据。

## Java 17 · `java ExtractionDuplicates.java`

```java
import java.util.*;

public class ExtractionDuplicates {
  static boolean unique(List<String> positions) {
    return new HashSet<>(positions).size() == positions.size();
  }

  public static void main(String[] args) {
    var actual1 = unique(List.of("p1:2", "p2:2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = unique(List.of("p1:2", "p1:2"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
true
false
```

页号不同的第二行有两个来源。两个 p1:2 却只对应一个来源，集合大小因此小于输入列表。

## 参考资料

- [Java 17 · HashSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashSet.html)
- 版本背景 · 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

试着让同一页有两条描述和价格完全相同的记录。行号仍能区分它们；这正是我愿意在入库时保留来源坐标的原因。

## 思考

行号因 OCR 重排而变化时，还有什么来源坐标可用于复核？
