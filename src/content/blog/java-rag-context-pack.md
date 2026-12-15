---
title: "Pack passages into a fixed context budget"
description: "You have one suitcase of context. Which passages get packed? After reserving space for the question and answer, pack pre-tokenised passage lengths in rank order. Skip an oversized passage so a later short one still fits."
pubDate: "2026-08-11"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "上下文只剩一个行李箱，哪几段证据先装？为问题和输出预留空间后，只剩少量 token。例子接收已经分词的长度，跳过装不下的段落，保留原始优先级。"
---

> Series date 2026-08-11. Written and first posted on 12 December 2026.

A long passage will not fit in the space left. Two shorter passages farther down the ranking will fit together. The decision to stop or keep looking determines which evidence the model actually receives.

## Run the experiment

Save the example as `RagContextPack.java` and run `java RagContextPack.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagContextPack {
  static List<Integer> pack(List<Integer> lengths, int budget) {
    var selected = new ArrayList<Integer>();
    for (int i = 0; i < lengths.size(); i++) {
      int n = lengths.get(i);
      if (n > 0 && n <= budget) {
        selected.add(i);
        budget -= n;
      }
    }
    return selected;
  }

  public static void main(String[] args) {
    var actual1 = pack(List.of(8, 3, 2), 5);
    if (!Objects.equals(actual1, List.of(1, 2))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = pack(List.of(5, 1), 5);
    if (!Objects.equals(actual2, List.of(0))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[1, 2]
[0]
```

Skip eight, then three and two exactly fill the allowance. Returning indexes keeps passage text available by reference.

## Keeping an exception beside its rule

The first passage gives a return period, the second lists exceptions and the third explains shipping. The first two form a single piece of evidence. With a budget of ten, which packing rule might imply universal eligibility?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var costs = List.of(6, 5, 4);
var groups = List.of(List.of(0,1), List.of(2));
var totals = groups.stream()
    .map(g -> g.stream().mapToInt(costs::get).sum()).toList();
for (int budget : new int[]{10, 11}) {
    var together = pack(totals, budget).stream()
        .flatMap(j -> groups.get(j).stream()).toList();
    System.out.println(pack(costs, budget) + " " + together);
}
```

**Additional output**

```text
[0, 2] [2]
[0, 1] [0, 1]
```

At ten units the individual scan keeps the rule and shipping while losing the exception. Grouping preserves shipping alone, leaving eligibility unresolved. One extra unit admits the whole pair. That small increase crosses a threshold for complete evidence.

Mark mandatory evidence groups before budgeting optional background. If a group is too large, look for a passage stating both rule and exception and link to that exact location.

## Dated sources

- [Measuring prompt occupancy against a context window](/blog/java-ai-workshop-token-occupancy/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Swap one long passage with two short ones. Greedy packing respects rank order, but a multi-hop answer needs a separate completeness check.

## A question to consider

How would you pack evidence that must travel in pairs?
