---
title: "Stop a structured-output repair loop"
description: "Set a closing time for the JSON repair shop. Allow one repair after validation fails. If the same field and error code return, hand the case to review. Keep that signature small enough to compare across attempts."
pubDate: "2026-06-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
summaryZh: "修 JSON 修到天亮之前，先规定第几次该收工。第一次校验失败后给模型一次修复机会。若错误签名原样回来，应交人工；记录路径和错误类型能让日志反映是否真的取得进展。"
---

> Series date 2026-06-28. Written and first posted on 12 December 2026.

A model sends an amount as text. The validator points to the field, the model tries again, and the same error comes back. Keeping the field path alongside the error type gives the repair loop a concrete reason to hand the record to a person.

## Run the experiment

Save the example as `BoundedRepair.java` and run `java BoundedRepair.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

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

## Interpret the results

```text
repair
review
```

The first amount-type error gets a repair. Repeating it with the allowance spent sends the case to review; an empty current signature accepts it.

## Dated sources

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## Reflection

Feed the validator errors on two different fields. A changed signature may show progress, but a spent repair budget still ends the turn.

## A question to consider

Which failures justify another model call and which merit immediate review?
