---
title: "Rebuild the document set visible on an evaluation date"
description: "Testing yesterday’s search with today’s documents lets the future slip in. Today's manual may reveal a future policy. Apply the evaluation cutoff to snapshots first. For a versioned corpus, then take the latest eligible revision per document."
pubDate: "2026-08-29"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "拿今天的资料考昨天的检索器，考卷里就藏了答案。用今天的手册回答去年的问题会泄露未来信息。固定评测截止日，筛选已发布的快照；多版本文档还应按文档 ID 取当时最新版本。"
---

> Series date 2026-08-29. Written and first posted on 12 December 2026.

Replaying a July question against an August manual gives the system a source its original reader could not have used. Freeze the versions available on the question date before ranking the passages.

## Run the experiment

Save the example as `RagFreshness.java` and run `java RagFreshness.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.time.*;
import java.util.*;

public class RagFreshness {
  static boolean eligible(String issued, String cutoff) {
    return !LocalDate.parse(issued).isAfter(LocalDate.parse(cutoff));
  }

  public static void main(String[] args) {
    var actual1 = eligible("2026-07-01", "2026-07-01");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = eligible("2026-07-02", "2026-07-01");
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

The cutoff includes its calendar day. A revision issued the next day is removed before constructing the candidate set.

## The day a policy disappears

A notice appears on March 1 and is withdrawn effective March 10. Its replacement arrives on March 12. A reader asks on March 11. Which version can a replay use as evidence that was available then?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
String issued = "2025-03-01", removed = "2025-03-10";
for (String day : List.of("2025-03-09","2025-03-10","2025-03-11","2025-03-12")) {
    boolean old = eligible(issued, day) && !eligible(removed, day);
    boolean fresh = eligible("2025-03-12", day);
    System.out.println(day + " " + old + " " + fresh);
}
```

**Additional output**

```text
2025-03-09 true false
2025-03-10 false false
2025-03-11 false false
2025-03-12 false true
```

The original includes its release date and excludes its withdrawal date. Neither notice is visible on the tenth or eleventh. Choosing only the most recently published item before the question would resurrect the withdrawn notice on the eleventh.

Record publication and search visibility separately when indexing lags. Pin the time zone for hourly replay. Count only evidence that was accessible to the user at the time of the question.

## Dated sources

- [Validate answer citations against the retrieved set](/blog/java-citation-ids/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## Reflection

Add a revision on the cutoff date. This policy includes the whole day. Multiple same-day releases need timestamps with a time zone.

## A question to consider

When should a withdrawn policy disappear from a historical replay?
