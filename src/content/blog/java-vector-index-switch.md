---
title: "Keeping indexes separate during an embedding model change"
description: "Keep queries on a consistent model, cache and shard generation and rehearse the rollback."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Embeddings"]
draft: false
summaryZh: "给每次查询钉住同一版模型、缓存和分片，留一条能走通的回退路径。"
---
A product’s return policy changed. Search twice and you might see the new terms once and the old terms the next time. We’ve just switched embedding models. Such a model turns text into a list of numbers called a vector. Both versions give us 768 numbers. Which one did each search use?

Suppose the catalogue is divided into shards, each holding a subset of products. A repeated query can reuse a cached vector and save the work of encoding the same words again. The product description comes from looking up that vector in the shards.

For a cutover rehearsal, pause one shard of the new index and look up the same product twice. Record model builds and text processing revisions for the query vector, any cache hit, the shards actually reached and the final ranking. That tells you where a request might have mixed coordinate systems. Give the returned description’s revision its own column. Every vector could come from the new model and that column could still show yesterday’s text.

The next exercise uses just three dimensions. Give both records the name `catalog-v2`, check what a name-and-width test accepts, then add build and preprocessing information to the same comparison.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-embedding-model-id`, run `java EmbeddingModelId.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-embedding-model-id"></span>

## The model name stayed the same after training

A retrained catalog model keeps its display name and three dimensions. Query serving switches before the documents are rebuilt. Check two extra fields on requests that already pass the name and width test.

```java
import java.util.*;

public class EmbeddingModelId {
  static boolean compatible(String model, int width) {
    return "catalog-v2".equals(model) && width == 3;
  }

  public static void main(String[] args) {
    var actual1 = compatible("catalog-v1", 3);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = compatible("catalog-v2", 3);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    record Space(String build, String prep) {}
    var stored = new Space("r17", "clean2");
    for (Space query : List.of(stored, new Space("r18","clean2"),
                               new Space("r17","clean3"))) {
        boolean basic = compatible("catalog-v2", 3);
        System.out.println(basic + " " + (basic && stored.equals(query)));
    }
  }
}
```

```text
false
true
true true
true false
true false
```

The opening `false` and `true` change only the model name. The next three rows pair a query with an index built using model `r17` and cleanup rules `clean2`. The first pairing matches. The second changes only the model to `r18` and the third only the rules to `clean3`. The left column checks name and width, so all three pass. The right requires both revisions to match and stops the last two. Test actual retrieval with mixed pairs before relaxing that rule.

Write immutable revisions into the index manifest. For separate query and document encoders, store a validated pair ID. Use the same pairing for deployment and rollback to avoid a half-updated system.

Complete example · `java-embedding-model-id/EmbeddingModelId.java`

<span id="case-java-embedding-cache-revision"></span>

## Does trimming whitespace retire a vector?

An editor removes spaces around a title and the publisher advances revision 7 to 8. The embedding service has always called `strip()` before inference. Compare the text, actual model input and cache decision.

```java
String oldText = "  Spring guide  ", newText = "Spring guide";
System.out.println(oldText.equals(newText));
System.out.println(oldText.strip().equals(newText.strip()));
System.out.println(reusable(8, "v1", 7, "v1"));
System.out.println(reusable(7, "v1/trim2", 7, "v1/trim1"));
```

**Lines 3–6 of the full output**

```text
false
true
false
false
```

The stored text changes but the model input stays identical. Invalidating by publication revision spends an extra computation for a simple audit trail. The last call changes the preprocessing identifier, retiring the entry even with the same article revision.

When recomputation is expensive, use a digest of actual input plus pipeline revision within the same access scope. Keep the publication revision separately. Check indentation-sensitive code before normalizing whitespace.

Complete example · `java-embedding-cache-revision/EmbeddingCacheRevision.java`

<span id="case-java-embedding-drift"></span>

## An axis swap that passes the length check

An import change swaps two columns. Every sampled length passes, yet a fixed query for east now finds the northern landmark. Recreate the failure using two points on the coordinate axes.

```java
double[][] landmarks = {{1,0}, {0,1}};
for (double[] v : landmarks) {
    double x = v[0], y = v[1];
    System.out.println(nearUnit(y, x, 0.001) + " " + x + " " + y);
}
System.out.println(nearUnit(0.8, 0.8, 0.001));
```

**Lines 3–5 of the full output**

```text
true 1.0 0.0
true 0.0 1.0
false
```

Swapping coordinates preserves the sum of squares. With a fixed query of (1, 0), dot products change from the original x to the original y. The last two columns reverse the order. A deliberately stretched control shows that the length check still works.

Keep fixed queries and expected first hits for every import. Replay query and document pipelines independently. Swapping both sides together preserves their dot products and can hide the change in an end-to-end comparison.

Complete example · `java-embedding-drift/EmbeddingDrift.java`

<span id="case-java-embedding-tie-order"></span>

## A tied result appears on both pages

Three documents score nine and a page holds two results. After page one, another tied document with an earlier ID arrives. An unchanged sorting rule can still leave a familiar face on page two.

```java
var first = rank(Map.of("b",9, "c",9, "d",9));
var later = rank(Map.of("a",9, "b",9, "c",9, "d",9));
System.out.println(first.subList(0, 2));
System.out.println(later.subList(2, 4));
String cursor = first.get(1);
System.out.println(later.stream().filter(k -> k.compareTo(cursor) > 0).toList());
```

**Lines 3–5 of the full output**

```text
[b, c]
[c, d]
[d]
```

Inserting a moves c from second to third. Skipping two entries repeats c. Continuing after c yields d and also leaves the newly inserted a out of this pass. Whether that is acceptable depends on the reader's expectation of a snapshot or a live feed.

An ID alone works here because all scores tie. Across score bands keep both score and unique ID in the cursor, advancing by descending score and ascending ID. Bind a snapshot when existing scores can change.

Complete example · `java-embedding-tie-order/EmbeddingTieOrder.java`

<span id="case-java-embedding-shard-merge"></span>

## Can two shard winners recover the global top two?

Shard A has scores of 99 and 98. Shard B's leader scores 70. Save bandwidth by taking one winner per shard, then restore A's runner-up and try a duplicate document on B.

```java
var top = Map.of("a",99);
var two = Map.of("a",99, "b",98);
var other = Map.of("c",70);
for (var pool : List.of(merge(top, other), merge(two, other),
                        merge(two, Map.of("a",95, "c",70)))) {
    var ids = pool.keySet().stream()
        .sorted(Comparator.<String>comparingInt(pool::get).reversed())
        .limit(2).toList();
    System.out.println(ids + " " + pool.get("a"));
}
```

**Lines 3–5 of the full output**

```text
[a, c] 99
[a, b] 99
[a, b] 99
```

In round one the merger never sees b and cannot reconstruct its score. Both winners come from A in round two. In round three a takes a single position with its higher score of 99. This exercise assumes scores are comparable across shards.

With exact ranking and unique IDs inside each shard, allow up to k candidates per shard under a common tie rule for a global top k. Support fetching more when access or revision filters follow the merge.

Complete example · `java-embedding-shard-merge/EmbeddingShardMerge.java`

<span id="case-java-embedding-index-cutover"></span>

## All keys present, one article out of date

The replacement index should contain A revision two and B revision one. It still carries revision one of A plus a withdrawn C. Run the original one-way comparison, then check the opposite direction and revisions.

```java
var plan = Map.of("A",2, "B",1);
var ready = Map.of("A",1, "B",1, "C",3);
System.out.println(absent(plan.keySet(), ready.keySet()));
System.out.println(absent(ready.keySet(), plan.keySet()));
for (String id : new TreeSet<>(plan.keySet())) {
    if (ready.containsKey(id) && !plan.get(id).equals(ready.get(id))) {
        System.out.println(id + " " + ready.get(id) + " -> " + plan.get(id));
    }
}
```

**Lines 3–5 of the full output**

```text
[]
[C]
A 1 -> 2
```

An empty first result means all intended keys exist. Reversing the arguments exposes C. A appears on both sides and needs a revision check. Missing, extra and stale entries call for insertion, cleanup and replacement respectively.

Freeze both manifests at the same cutoff and replay later changes separately. Where revision numbers can be reused, compare digests of the text actually embedded and retain the discrepancies.

Complete example · `java-embedding-index-cutover/EmbeddingIndexCutover.java`

## Sources

- [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Java 17 · Comparator](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Comparator.html)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)

## Reflection

I’d follow one freshly edited returns clause through the new route and the rollback route. Both find the item. Then I open both pages. I’m still within the return window on one and too late on the other. If “item found” passes the test, shoppers had better pick their entrance carefully.

## A question to consider

Suppose only query vectors are cached. Each lookup reads the description from a shard. The first lookup finds the new terms. The second, a vector cache hit, finds the old ones for the same item. Is the hit alone enough to blame the cache? Which versions and routing records should you compare across the two calls?
