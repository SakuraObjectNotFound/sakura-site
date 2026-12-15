---
title: "Distinguish a missing item from a timed-out lookup"
description: "“Nobody by that name” and a ringing phone tell different stories. An absent order calls for checking the identifier. A timeout leaves the order's existence unresolved. Carry that distinction into the next model turn."
pubDate: "2026-07-14"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "查无此人和电话没接通，回话可差远了。订单查无记录可以告诉用户核对编号；超时只说明这次查询没完成。保留上游状态，防止助手把临时故障写成业务结论。"
---

> Series date 2026-07-14. Written and first posted on 12 December 2026.

“No such order” and “we do not know yet” lead support to give different advice. Give an empty lookup and a timed-out lookup distinct outcomes in the order tool’s contract.

## Run the experiment

Save the example as `ToolOutcomes.java` and run `java ToolOutcomes.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolOutcomes {
  static String outcome(int http) {
    return switch (http) {
      case 200 -> "found";
      case 404 -> "missing";
      case 504 -> "unavailable";
      default -> "unclassified";
    };
  }

  public static void main(String[] args) {
    var actual1 = outcome(404);
    if (!Objects.equals(actual1, "missing")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = outcome(504);
    if (!Objects.equals(actual2, "unavailable")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
missing
unavailable
```

In this lookup contract, 404 means missing. A 504 gateway timeout leaves existence unresolved.

## Dated sources

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Add a case for 403. Which facts can the user-facing response state, and which need a human to confirm?

## A question to consider

Which lookup failures should a model explain, and which need direct escalation?
