---
title: "Deduplicate overlapping retrieval results"
description: "One sentence joins the queue wearing three different chunk IDs. Sliding windows may return the same passage more than once. Preserve its first rank, deduplicate by stable passage ID and only then apply the limit."
pubDate: "2026-08-08"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
summaryZh: "同一句话戴着三个切片编号来排队了。滑窗索引可能重复返回同一个段落。按稳定段落 ID 保留最靠前的出现，再截取预算，观察多出来的位置能否装入另一份证据。"
---

> Series date 2026-08-08. Written and first posted on 12 December 2026.

The first two search results cover the same material. Taking the top two and then removing duplicates can leave the model with just one source. A short list containing a deliberate overlap makes the order of operations observable.

## Run the experiment

Save the example as `RagDuplicateChunks.java` and run `java RagDuplicateChunks.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class RagDuplicateChunks {
  static List<String> select(List<String> ranked, int k) {
    return ranked.stream().distinct().limit(k).toList();
  }

  public static void main(String[] args) {
    var actual1 = select(List.of("a", "a", "b"), 2);
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = select(List.of(), 2);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[a, b]
[]
```

Taking two first would yield a twice. Deduplicating first releases the second slot for b.

## Distinct chunk IDs can share half their text

A manual page yields three spans and retrieval adds a copy of the first. Deduplication by ID still leaves half of the next span repeated. Use integer token positions to measure what each slot buys.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var spans = Map.of("a", List.of(0,1,2,3), "b", List.of(2,3,4,5),
                   "c", List.of(6,7,8,9));
var seen = new HashSet<Integer>();
for (String id : select(List.of("a","a","b","c"), 3)) {
    int before = seen.size();
    seen.addAll(spans.get(id));
    System.out.println(id + " " + (seen.size() - before) + " " + seen.size());
}
```

**Additional output**

```text
a 4 4
b 2 6
c 4 10
```

The second column counts fresh positions and the third tracks total coverage. Twelve tokens cover ten positions. With two slots, a and c cover eight positions, two more than a and b. The decisive condition might still be at positions 4 and 5.

Compare offsets within a single document revision. When adjacent chunks complete a sentence, merge their intervals, keep the original citation and spend any saved budget on other evidence.

## Dated sources

- [Computing the next chunk start with overlap](/blog/java-ai-workshop-overlap-stride/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## Reflection

Replace an exact duplicate with a paraphrase carrying a different ID. Semantic deduplication would need its own threshold and false-removal checks.

## A question to consider

When is keeping adjacent passages more valuable than deduplicating?
