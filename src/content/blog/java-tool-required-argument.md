---
title: "Validate an order key before dispatch"
description: "Give the order number a quick inspection before dispatching a lookup. The lookup contract takes a capital O and six ASCII digits. Exact matching prevents an incomplete identifier from turning into an ambiguous search."
pubDate: "2026-07-05"
updatedDate: 2026-12-15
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

## Following an order ID through validation

Feed five inputs into a small in-memory catalog containing only `O000123`, beginning with uppercase O. Preserve leading zeros, letter case, fullwidth digits and whitespace to see which inputs reach the lookup.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var catalog = Set.of("O000123");
int calls = 0;
for (String id : List.of("O000123","O000124","o000123","O０００１２３"," O000123 ")) {
    if (!validOrder(id)) {
        System.out.println("format");
        continue;
    }
    calls++;
    System.out.println(catalog.contains(id) ? "found" : "missing");
}
System.out.println(calls);
```

**Additional output**

```text
found
missing
format
format
format
2
```

The six digits may start with zeros. The second input is well formed but absent from the catalog. The others fail the uppercase prefix, ASCII digit and whole-string requirements respectively. Only two lookups take place, leaving format feedback available immediately.

Keep IDs as strings throughout. If surrounding whitespace from pasted text is allowed, trim explicitly at entry and show the normalized value. Scope real lookups to orders visible to the current user.

## Dated sources

- [Distinguish a missing item from a timed-out lookup](/blog/java-tool-outcomes/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Add leading zeroes, full-width digits and a lowercase prefix. Which should the UI normalise before dispatch?

## A question to consider

Which layer should explain a well-formed order key that does not exist?
