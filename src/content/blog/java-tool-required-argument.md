---
title: "Validate an order key before dispatch"
description: "Give the order number a quick inspection before dispatching a lookup. The lookup contract takes a capital O and six ASCII digits. Exact matching prevents an incomplete identifier from turning into an ambiguous search."
pubDate: "2026-07-05"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "订单号多了个尾巴，先别让查询服务白跑一趟。查询工具约定编号是大写 O 加六位 ASCII 数字。把缺位、空格和随手补的前缀挡在执行端，避免模糊查询命中另一张订单。"
---

> Series date 2026-07-05. Written and first posted on 12 December 2026.

An order number can end in 17; a quantity can also be 17. Require the complete identifier your order system recognises, keeping its leading zeros and giving ambiguous input a chance to be clarified.

## Run the experiment

Save the example as `ToolRequiredArgument.java` and run `java ToolRequiredArgument.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolRequiredArgument {
  static boolean validOrder(String id) {
    return id != null && id.matches("O[0-9]{6}");
  }

  public static void main(String[] args) {
    var actual1 = validOrder("O000017");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = validOrder("17");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
true
false
```

The full identifier retains its leading zeroes. A bare 17 could mean an identifier, a quantity or a page.

## Dated sources

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Add leading zeroes, full-width digits and a lowercase prefix. Which should the UI normalise before dispatch?

## A question to consider

Which layer should explain a well-formed order key that does not exist?
