---
title: "Bind tool approval to the proposed arguments"
description: "You approved one cup. The tool had better leave the crate behind. Approval covers one proposed refund. Compare the stored order and amount just before execution. The surrounding service must also verify identity, expiry and one-time use."
pubDate: "2026-10-24"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "你点头买一杯，工具可不能端来一箱。用户确认的是某一张订单的一次退款金额。执行前重新对照保存的订单与金额；身份、失效时间与防重放需要由外围服务另行校验。"
---

> Series date 2026-10-24. Written and first posted on 12 December 2026.

The confirmation screen shows a particular order and amount. If the amount changes before execution, the earlier approval belongs to the original proposal. Capture both fields at the point the reader confirms.

## Run the experiment

Save the example as `SessionApproval.java` and run `java SessionApproval.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionApproval {
  static boolean matches(String order, int cents) {
    record Refund(String order, int cents) {}
    return new Refund("O17", 500).equals(new Refund(order, cents));
  }

  public static void main(String[] args) {
    var actual1 = matches("O17", 500);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = matches("O17", 5000);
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

Amounts enter equality in cents. A matching order ID cannot mask the tenfold amount change.

## What happens on the second click?

A preview shows order O17 and 500 cents. The interface hesitates after confirmation and the user clicks again. The arguments match on both attempts. Simulate the confirmation state without calling an external tool.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
long deadline = 30;
var used = new HashSet<String>();
for (long now : new long[]{29,29,30}) {
    boolean same = matches("O17", 500);
    boolean fresh = now < deadline;
    boolean first = same && fresh && used.add("preview-7");
    System.out.println(same + " " + fresh + " " + first);
}
```

**Additional output**

```text
true true true
true true false
true false false
```

The arguments match throughout. The second click is still timely but the preview ID has been recorded, so the third column flips. The final click hits the exclusive deadline. Argument equality, freshness and prior use answer separate questions.

The set models sequential execution in one process. A service must verify actor and operation and record state atomically. If a timeout leaves the outcome unknown, check the original request before responding.

## Dated sources

- [Test the exact expiry boundary of session memory](/blog/java-session-expiry/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Change the amount after approval. Generate the confirmation text and executable arguments from the same proposal so an edit invalidates the approval.

## A question to consider

When should an unused approval expire?
