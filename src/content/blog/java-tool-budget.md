---
title: "Budget tool invocations per user turn"
description: "How many knocks on the tool’s door should one order lookup get? A search tool suggesting another query can keep a loop alive. Keep a per-turn allowance and reserve a call immediately before dispatch."
pubDate: "2026-07-20"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "查一次订单，助手到底可以敲几次门？搜索工具如果一直返回“换个词试试”，模型可能不断重问。把预算绑在用户轮次上，扣费点选在真正发出调用之前。"
---

> Series date 2026-07-20. Written and first posted on 12 December 2026.

Two tool calls arrive together with one place left in the request budget. If each caller reads the balance before either decrements it, both can see one. Make taking that last place a single atomic update.

## Run the experiment

Save the example as `ToolBudget.java` and run `java ToolBudget.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ToolBudget {
  static boolean reserve(AtomicInteger remaining) {
    return remaining.getAndUpdate(n -> n > 0 ? n - 1 : 0) > 0;
  }

  public static void main(String[] args) {
    var actual1 = reserve(new AtomicInteger(1));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reserve(new AtomicInteger(0));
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

The atomic operation returns the previous value. One caller obtains the last permit and later callers observe zero.

## Does a timeout spend a tool slot?

One answer allows two external attempts. The model supplies malformed input, fixes it, hits a timeout, retries successfully and asks for details. The point at which a slot is reserved determines the outcome.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var left = new AtomicInteger(2);
for (String step : List.of("invalid","timeout","retry","details")) {
    if (step.equals("invalid")) {
        System.out.println("local " + left.get());
        continue;
    }
    boolean allowed = reserve(left);
    System.out.println(step + " " + allowed + " " + left.get());
}
```

**Additional output**

```text
local 2
timeout true 1
retry true 0
details false 0
```

Local validation leaves both slots intact. A timed-out request might still run upstream, so its reservation stands. The retry spends the last slot and the detail request stays local. Refunding every timeout could let a persistent failure run indefinitely.

This budget counts outbound attempts. Limit local correction steps and total elapsed time separately. Concurrent calls should share one request budget while recording their own outcomes.

## Dated sources

- [Distinguish a missing item from a timed-out lookup](/blog/java-tool-outcomes/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Make two calls compete for the last allowance. They must share the counter. Constructing one in every callback resets the budget.

## A question to consider

Should a failed dispatch consume the turn's allowance?
