---
title: "Normalise units in extracted dimensions"
description: "Ten and a hundred might agree once you introduce their units. A catalogue stores millimetres while suppliers also use centimetres. Carry the unit alongside the number and route unsupported units to a reviewer."
pubDate: "2026-06-26"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "商品尺寸里的 10 和 100，换完单位可能刚好握手。目录一侧用毫米，供应商一侧混用厘米。让单位和值一起进入转换函数，未知单位单独处理，避免把英寸当毫米入库。"
---

> Series date 2026-06-26. Written and first posted on 12 December 2026.

The warehouse wants one unit of length. Product pages may use centimetres or millimetres. Read the unit beside the number before choosing a multiplier, and keep the raw measurement available for review.

## Run the experiment

Save the example as `QuantityUnits.java` and run `java QuantityUnits.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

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

## Interpret the results

```text
120
review
```

Whole centimetres scale by ten. Inches have no supported conversion here and produce a review marker.

## Dated sources

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Add 1.5 centimetres. Decide whether the millimetre field accepts fractions and choose a rounding policy before widening the argument type.

## A question to consider

How would you represent a range of dimensions rather than one measurement?
