---
title: "Give a ticket classifier a closed vocabulary"
description: "The filing cabinet has other ideas. A support dashboard counts tickets by label. Normalise case before aggregation, but send an unfamiliar label to review so a new line of business remains visible."
pubDate: "2026-06-13"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "客服看板按标签聚合工单。模型写出 Shipping 和 shipping 会制造两列，未知标签却可能代表新业务。先做大小写归一，再把词表外的值送人工队列。"
firstPublished: 2026-12-12
---

A label with a little whitespace and a completely new queue name pose different dispatch questions. Normalise the spelling your contract accepts and give an unfamiliar label an explicit review destination.

## Java 17 · `java TicketLabel.java`

```java
import java.util.*;

public class TicketLabel {
  static String label(String raw) {
    String s = raw.strip().toLowerCase(Locale.ROOT);
    return Set.of("shipping", "billing").contains(s) ? s : "review";
  }

  public static void main(String[] args) {
    var actual1 = label(" Shipping ");
    if (!Objects.equals(actual1, "shipping")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = label("refund");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**Output**

```text
shipping
review
```

Whitespace and case are resolved before membership is checked. Even a perfectly spelt refund label goes to review.

## Replay old labels before adding a refund queue

A classifier will move refunds out of general review. Older records contain mixed-case refund labels, an ambiguous return and a blank response. Replay the original labels before changing any assignments.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
for (String raw : List.of(" Refund ", "refund", "return", "", "billing")) {
    String normalized = raw.strip().toLowerCase(Locale.ROOT);
    String old = label(raw);
    String proposed = normalized.equals("refund") ? "refund" : old;
    if (!old.equals(proposed)) System.out.println("[" + raw + "] " + old + " -> " + proposed);
}
```

**Additional output**

```text
[ Refund ] review -> refund
[refund] review -> refund
```

Only two rows move. Both match refund after case and whitespace normalization. A return could request an exchange, and a blank conveys no intent. Keeping only the old review outcome would make these two candidates impossible to reconstruct.

Measure transitions on an authorized historical sample and manually inspect mistakes in the new queue. Preserve the decision and rule version for closed tickets and display replay results separately.

## Dated sources

- [Map a model routing decision to a domain enum](/blog/java-decision-enum/)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- Release context · 2026-06-12 · [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)

## Reflection

Try a full-width label. The team maintaining the vocabulary should decide whether it is an alias. Keep the raw value so changes in queue counts remain explainable.

## A question to consider

When refunds become a first-class queue, how should earlier unknown labels be reviewed?
