---
title: "Invalidate an embedding cache after a text revision"
description: "The text got a rewrite. Its cached vector missed the memo. A document ID can survive many edits. Reuse an embedding only when both text revision and model revision match. Track misses separately after either changes."
pubDate: "2026-09-28"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "文字改版了，缓存里的向量还活在昨天。同一文档 ID 经常发生修订。缓存命中必须同时满足文本修订号和模型修订号，否则检索到的邻居可能仍对应旧内容。"
---

> Series date 2026-09-28. Written and first posted on 12 December 2026.

An editor revises the returns policy. The page changes immediately, while search still retrieves the old meaning. For the cached vector, look up both the text revision that went into it and the model revision that encoded it.

## Run the experiment

Save the example as `EmbeddingCacheRevision.java` and run `java EmbeddingCacheRevision.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingCacheRevision {
  static boolean reusable(long textRev, String model, long cachedRev, String cachedModel) {
    return textRev == cachedRev && model.equals(cachedModel);
  }

  public static void main(String[] args) {
    var actual1 = reusable(2, "v1", 1, "v1");
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reusable(2, "v1", 2, "v1");
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
false
true
```

A text-only revision change forces recomputation. Matching both revisions permits reuse in the second case.

## Does trimming whitespace retire a vector?

An editor removes spaces around a title and the publisher advances revision 7 to 8. The embedding service has always called `strip()` before inference. Compare the text, actual model input and cache decision.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
String oldText = "  Spring guide  ", newText = "Spring guide";
System.out.println(oldText.equals(newText));
System.out.println(oldText.strip().equals(newText.strip()));
System.out.println(reusable(8, "v1", 7, "v1"));
System.out.println(reusable(7, "v1/trim2", 7, "v1/trim1"));
```

**Additional output**

```text
false
true
false
false
```

The stored text changes but the model input stays identical. Invalidating by publication revision spends an extra computation for a simple audit trail. The last call changes the preprocessing identifier, retiring the entry even with the same article revision.

When recomputation is expensive, use a digest of actual input plus pipeline revision within the same access scope. Keep the publication revision separately. Check indentation-sensitive code before normalizing whitespace.

## Dated sources

- [Keep same-width embeddings from different models apart](/blog/java-embedding-model-id/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

The same string can produce different vectors after preprocessing changes. Incorporating that revision in the model key makes a cache hit explainable.

## A question to consider

Should a whitespace edit invalidate the cache?
