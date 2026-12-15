---
title: "Distinguish a missing item from a timed-out lookup"
description: "“Nobody by that name” and a ringing phone tell different stories. An absent order calls for checking the identifier. A timeout leaves the order's existence unresolved. Carry that distinction into the next model turn."
pubDate: "2026-07-14"
updatedDate: 2026-12-15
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

## An empty lookup and a timeout need different answers

A reader asks about deliveries today. The list endpoint returns an empty array, another request times out and an item lookup references a missing ID. Combine the response code and row count before drafting a reply.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
record Response(int http, int rows) {}
for (var response : List.of(new Response(200,0), new Response(200,2),
                            new Response(404,0), new Response(504,0))) {
    String state = outcome(response.http());
    if (response.http() == 200 && response.rows() == 0) state = "empty-list";
    System.out.println(state);
}
```

**Additional output**

```text
empty-list
found
missing
unavailable
```

The first row supports an empty result within the requested scope. Under this detail endpoint's contract the third indicates a missing ID. The fourth gives no basis for claiming there are no deliveries. A row count of zero takes its meaning from the outcome.

Validate the payload against each endpoint's contract before producing a public state and next step. A missing required list is a parsing failure. Retry only repeatable requests within budget.

## Dated sources

- [Budget tool invocations per user turn](/blog/java-tool-budget/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Add a case for 403. Which facts can the user-facing response state, and which need a human to confirm?

## A question to consider

Which lookup failures should a model explain, and which need direct escalation?
