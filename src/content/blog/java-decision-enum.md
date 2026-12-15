---
title: "Map a model routing decision to a domain enum"
description: "The model invented a fourth option. Nobody told the enum. Only billing and delivery have automatic queues. Map a model choice to a local enum with a review path, retaining the raw choice for vocabulary analysis."
pubDate: "2026-11-10"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
summaryZh: "模型发明了第四个选项，业务枚举可没收到通知。客服路由只开放账单与物流两条自动队列。把模型结果映射到本地枚举，第三种结果交人工；记录原始值以跟进词表演变。"
---

> Series date 2026-11-10. Written and first posted on 12 December 2026.

The model returns D. Dispatch needs a queue with a business name. A small mapping table gives D a destination and gives an unfamiliar answer somewhere to go without silently creating a new queue.

## Run the experiment

Save the example as `DecisionEnum.java` and run `java DecisionEnum.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionEnum {
  static String route(String answer) {
    enum Queue {
      BILLING,
      DELIVERY,
      REVIEW
    }
    return switch (answer) {
      case "B" -> Queue.BILLING.name();
      case "D" -> Queue.DELIVERY.name();
      default -> Queue.REVIEW.name();
    };
  }

  public static void main(String[] args) {
    var actual1 = route("D");
    if (!Objects.equals(actual1, "DELIVERY")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = route("other");
    if (!Objects.equals(actual2, "REVIEW")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
DELIVERY
REVIEW
```

D maps to the delivery enum. An unknown token reaches review without exposing provider-specific labels downstream.

## Dated sources

- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## Reflection

Track the unknown-label rate across model upgrades. A spike can reveal a contract change even if routing raised no exceptions.

## A question to consider

How would you distinguish an emerging category from a spelling error?
