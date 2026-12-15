---
title: "Combine repeated classification votes"
description: "Three votes, three different answers. Who calls the meeting? Three prompt variants vote on the same case. Require a strict majority and retain each prompt version so disagreement can be inspected later."
pubDate: "2026-11-15"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
summaryZh: "三个模型投出了三个答案，谁来宣布散会？三个提示模板给同一问题打标签。只有超过半数才通过；平票或各投一类时进入复核，同时保留每票的模板版本。"
---

> Series date 2026-11-15. Written and first posted on 12 December 2026.

Two votes for A out of three are easy to interpret. A two-way tie deserves its own test: a dispatcher that picks whichever entry it encounters first may change its answer when the votes are reordered.

## Run the experiment

Save the example as `DecisionVotes.java` and run `java DecisionVotes.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class DecisionVotes {
  static String majority(List<String> votes) {
    for (String v : votes) if (Collections.frequency(votes, v) > votes.size() / 2) return v;
    return "review";
  }

  public static void main(String[] args) {
    var actual1 = majority(List.of("A", "A", "B"));
    if (!Objects.equals(actual1, "A")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = majority(List.of("A", "B"));
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
A
review
```

Two of three is a majority. One each out of two is not, regardless of encounter order.

## When one source casts three votes

Three runs consult the same old manual. Two others use a revised guide and a change log. Compare the five votes with an experiment that keeps the first vote from each source. Will the winner change?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var votes = List.of("allow","allow","allow","hold","hold");
var sources = List.of("old","old","old","guide","log");
var first = new LinkedHashMap<String, String>();
for (int j = 0; j < votes.size(); j++) {
    first.putIfAbsent(sources.get(j), votes.get(j));
}
System.out.println(majority(votes));
System.out.println(majority(new ArrayList<>(first.values())));
System.out.println(majority(List.of("allow","hold")));
```

**Additional output**

```text
allow
hold
review
```

Counting runs gives the old manual three of five votes. Grouping by source gives hold two of three. A tie has no strict majority. The reversal reveals sensitivity to duplication. Even the guide and change log could share one author.

Send reversals to a reviewer with revisions, effective dates and supporting lines. Surface contradictions within a source. Keeping its first vote is useful for this sensitivity test alone.

## Dated sources

- [Use a score margin to identify ambiguous cases](/blog/java-decision-margin/)
- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## Reflection

Try three nearly identical prompt variants. Correlated errors make unanimity a poor standalone estimate of accuracy.

## A question to consider

How would you review a case when model votes have correlated errors?
