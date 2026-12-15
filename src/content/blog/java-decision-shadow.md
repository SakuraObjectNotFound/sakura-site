---
title: "Measure disagreement in a shadow deployment"
description: "Two versions grade the work. Only one mails the results. Run a candidate alongside the live router without using its recommendation. Align ticket IDs, count disagreements on paired cases and review those cases blind."
pubDate: "2026-11-26"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
summaryZh: "让新旧版本一起判卷，只让一位真的发成绩单。新模型先在后台对同一工单给出建议，真实路由仍取现有结果。对齐工单 ID 后统计同一题的分歧，再盲审分歧样本。"
---

> Series date 2026-11-26. Written and first posted on 12 December 2026.

Run the candidate router beside the current one and let the current version dispatch the ticket. At the end of the shift, join their logs by ticket ID. Cases with only one recorded answer need their own count.

## Run the experiment

Save the example as `DecisionShadow.java` and run `java DecisionShadow.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionShadow {
  static long disagree(Map<String, String> live, Map<String, String> shadow) {
    return live.entrySet().stream()
        .filter(e -> shadow.containsKey(e.getKey()) && !e.getValue().equals(shadow.get(e.getKey())))
        .count();
  }

  public static void main(String[] args) {
    var actual1 = disagree(Map.of("q", "a"), Map.of("q", "b"));
    if (!Objects.equals(actual1, 1L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = disagree(Map.of("q", "a"), Map.of());
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
1
0
```

Two labels on the same q count as one disagreement. An absent candidate answer is unpaired and makes no comparison.

## The shadow agrees on everything it saw

Production handles three tickets. The shadow returns two, including one without a live counterpart. The report claims zero disagreements. Add coverage and a human label for the single ticket both systems handled.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var live = Map.of("a","send", "b","hold", "c","send");
var shadow = Map.of("a","send", "d","hold");
var common = new TreeSet<>(live.keySet());
common.retainAll(shadow.keySet());
System.out.println(disagree(live, shadow));
System.out.println(common.size() + "/" + live.size());
System.out.println(disagree(Map.of("a","hold"), shadow));
```

**Additional output**

```text
0
1/3
1
```

Only a is paired. Both versions choose send while the reviewer says hold. The shadow misses b and c, and d lacks a live partner. Zero disagreement conceals one-third coverage and a shared mistake on the only comparable case.

Report reasons for missing pairs, disagreement among pairs and audited accuracy separately. If the intersection is empty, mark the comparison unavailable and check identifiers and collection windows.

## Dated sources

- [Compare two retrieval runs question by question](/blog/java-rag-paired-delta/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## Reflection

Make the shadow model omit one response. This function counts only paired disagreements, so track missing coverage separately.

## A question to consider

Will disagreement analysis catch two versions making the same mistake?
