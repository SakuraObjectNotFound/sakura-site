---
title: "Stop a structured-output repair loop"
description: "Allow one repair after validation fails. If the same field and error code return, hand the case to review. Keep that signature small enough to compare across attempts."
pubDate: "2026-06-28"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "第一次校验失败后给模型一次修复机会。若错误签名原样回来，应交人工；记录路径和错误类型能让日志反映是否真的取得进展。"
firstPublished: 2026-12-12
---

A model sends an amount as text. The validator points to the field, the model tries again, and the same error comes back. Keeping the field path alongside the error type gives the repair loop a concrete reason to hand the record to a person.

## Java 17 · `java BoundedRepair.java`

```java
import java.util.*;

public class BoundedRepair {
  static String next(int repairs, String before, String after) {
    if (after.isEmpty()) return "accept";
    return repairs < 1 && !after.equals(before) ? "repair" : "review";
  }

  public static void main(String[] args) {
    var actual1 = next(0, "", "amount:type");
    if (!Objects.equals(actual1, "repair")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = next(1, "amount:type", "amount:type");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**Output**

```text
repair
review
```

The first amount-type error gets a repair. Repeating it with the allowance spent sends the case to review; an empty current signature accepts it.

## When two errors trade places

A validator reports a missing date and a missing currency. On the next run it reports them in reverse order. Compare a raw error string with a stable fingerprint before spending the last retry.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
String before = "date,currency", after = "currency,date";
String[] codes = before.split(",");
java.util.Arrays.sort(codes);
System.out.println(next(0, before, after));
System.out.println(next(0, String.join(",", codes), after));
System.out.println(next(1, after, "date"));
System.out.println(next(1, "date", ""));
```

**Additional output**

```text
repair
review
review
accept
```

The second call compares both lists in alphabetical order and detects the stall. The third has one fewer error but has spent the retry. The last passes validation. A retry limit governs another attempt, so a valid result still gets accepted.

Build fingerprints from field paths and error codes and sort both sides. If only the user knows the missing date, ask for it. More retries cannot supply that fact.

## Dated sources

- [Apply an explicit rubric to an answer](/blog/java-decision-rubric/)
- Release context · 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Feed the validator errors on two different fields. A changed signature may show progress, but a spent repair budget still ends the turn.

## A question to consider

Which failures justify another model call and which merit immediate review?
