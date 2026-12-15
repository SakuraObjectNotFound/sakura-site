---
title: "Give small language groups a voice in evaluation"
description: "A loud majority can drown out an entire language in the average. One hundred English cases can swamp two Chinese cases. Compute the rate within each language before averaging across languages, and publish group sizes beside it."
pubDate: "2026-08-20"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "大语种一嗓子，平均数就听不见旁边那桌了。一百道英文题和两道中文题混在一起时，总体分数几乎由英文决定。先算每种语言的命中比例，再计算组间平均，并同时报告组大小。"
---

> Series date 2026-08-20. Written and first posted on 12 December 2026.

One language group gets every answer right and another misses every question. The overall percentage can still look healthy when the first group is larger. Write down each denominator before deciding whose experience the average describes.

## Run the experiment

Save the example as `RagMacroAverage.java` and run `java RagMacroAverage.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagMacroAverage {
  static double macro(List<List<Boolean>> groups) {
    return groups.stream()
        .filter(g -> !g.isEmpty())
        .mapToDouble(g -> (double) Collections.frequency(g, true) / g.size())
        .average()
        .orElseThrow();
  }

  public static void main(String[] args) {
    var actual1 = macro(List.of(List.of(true, true, true), List.of(false)));
    if (!Objects.equals(actual1, 0.5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = macro(List.of(List.of(true, false)));
    if (!Objects.equals(actual2, 0.5)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
0.5
0.5
```

Pooling three hits and one miss gives 75 percent. Averaging the two group rates gives 50 percent.

## One changed answer moves the macro average by 25 points

Language A hits eighty of a hundred queries. Language B has just two. Change one hit in B into two, then simulate a missing sample file. Do these three reports belong on a single trend line?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var large = new ArrayList<>(Collections.nCopies(80, true));
large.addAll(Collections.nCopies(20, false));
for (var small : List.of(List.of(true,false), List.of(true,true), List.<Boolean>of())) {
    int correct = 80 + Collections.frequency(small, true);
    double pooled = (double) correct / (100 + small.size());
    System.out.printf(Locale.ROOT, "%d %.3f %.3f%n",
        small.size(), macro(List.of(large, small)), pooled);
}
```

**Additional output**

```text
2 0.650 0.794
2 0.900 0.804
0 0.800 0.800
```

With equal language weights a single B example carries a quarter of the total. Pooling queries moves the score by about one percentage point. The ordinary-looking 0.800 on the last line covers A alone. B's outcome is unknown.

Show per-language sample counts and the included languages beside the trend. Add independent questions for B and rerun the old ones separately to distinguish changes in difficulty from changes in the system.

## Dated sources

- [Sample decision audits by outcome](/blog/java-decision-stratify/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Add a language represented by a single question. Its macro weight is unchanged. How should the report convey that uncertainty?

## A question to consider

Which language needs more examples before a version comparison is meaningful?
