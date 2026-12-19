---
title: "统一商品尺寸的计量单位"
description: "目录一侧用毫米，供应商一侧混用厘米。让单位和值一起进入转换函数，未知单位单独处理，避免把英寸当毫米入库。"
pubDate: "2026-06-26"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
firstPublished: 2026-12-12
---

仓库要的是统一单位，商品页却可能把长度写成厘米或毫米。先看数值身旁的单位，再决定乘数；遇到陌生单位时，把原值和原文一起留给复核。

## Java 17 · `java QuantityUnits.java`

```java
import java.util.*;

public class QuantityUnits {
  static String mm(int n, String unit) {
    if (n < 0) return "review";
    return switch (unit) {
      case "mm" -> String.valueOf(n);
      case "cm" -> String.valueOf(10L * n);
      default -> "review";
    };
  }

  public static void main(String[] args) {
    var actual1 = mm(12, "cm");
    if (!Objects.equals(actual1, "120")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = mm(12, "inch");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
120
review
```

整数厘米乘十后得到毫米。遇到 inch 时没有对应的换算分支，调用者收到明确的复核标记。

## 参考资料

- [Java 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- 版本背景 · 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

给输入加上一行 1.5 厘米。要支持它，先决定毫米字段是否允许小数，再选舍入策略；单改参数类型不能决定业务精度。

## 思考

产品规格是一段范围时，应存一个数还是两个带单位的端点？
