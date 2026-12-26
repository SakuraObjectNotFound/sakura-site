---
title: "Before the first vector batch reaches the index"
description: "Size the batch, validate shape and finite values, then test similarity with vectors small enough to check by hand."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering", "AI", "Embeddings"]
draft: false
summaryZh: "给嵌入流水线算内存、查形状、查非有限值，再用几个手算得出的向量核对相似度。"
---

Represent three short sentences by (1,0), (0,1) and (−1,0). A query with the first should yield cosine scores of 1, 0 and −1. Replace the middle vector with zero and its direction becomes undefined. Drop the last coordinate of the third and the failure should come even earlier. Change one thing per run to locate the failing check.

Keep IDs 1, 2 and 3 on the inputs. Once you drop the second row, the survivors are 1 and 3. Pairing the two results with the first two original documents attaches vector 3 to document 2. Even a strict dimension check would let that mix-up through.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). For the cosine scores in the introduction, start with section five on vector directions. For the row ID mix-up, try the five-row example in section three. To work through the labs in order, open `java-ai-workshop-embedding-bytes`, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-ai-workshop-embedding-bytes"></span>

## The replacement fits until the cutover

I am migrating a million 768-dimensional vectors from four bytes per component to two. A rollback window requires both versions to coexist. Which number should I circle on the capacity sheet?

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"128","768","1536"}) {
            System.out.println(4L*Integer.parseInt(s));
        }

        long elements = 1_000_000L * 768;
        long oldBytes = elements * 4, newBytes = elements * 2;
        for (long bytes : new long[]{oldBytes, newBytes, oldBytes + newBytes})
            System.out.printf(java.util.Locale.ROOT, "%d %.3f GiB%n",
                bytes, bytes / 1073741824.0);
        System.out.println(1_000_000 * 768 * 4);
    }
}
```

```text
512
3072
6144
3072000000 2.861 GiB
1536000000 1.431 GiB
4608000000 4.292 GiB
-1222967296
```

The replacement saves 1,536,000,000 bytes once the old index is gone. During cutover the raw vectors alone require 4.292 GiB. The last line omits the long literal. Assigning that already-overflowed product to a long cannot recover lost bits.

I measure IDs, index structures and temporary build files separately on a representative shard. A paired retrieval test then checks whether the smaller representation changes which documents come back.

Complete example · `java-ai-workshop-embedding-bytes/Demo.java`

<span id="case-java-embedding-batches"></span>

## Resuming a partly committed batch

Ten rows go in groups of four. The second group commits rows 4 and 6 before the connection drops while 5 is pending. The last ID in the log is 6. What happens if the next run starts at 7?

```java
var committed = Set.of(0,1,2,3,4,6);
System.out.println(batches(10, 4));
var retry = new ArrayList<Integer>();
for (int row = 0; row < 10; row++) {
    if (!committed.contains(row)) retry.add(row);
}
System.out.println(retry);
System.out.println(batches(retry.size(), 3));
```

**Lines 3–5 of the full output**

```text
[0..4, 4..8, 8..10]
[5, 7, 8, 9]
[0..3, 3..4]
```

The original intervals exclude their upper ends. The retry list starts with the very ID a high-water mark would skip. The last line indexes the new list, so its first three positions refer to original rows 5, 7 and 8. Confusing positions with IDs misdirects the write.

Freeze the source revision and save acknowledgments against stable keys. If storage acknowledges only whole batches, verify what repeated writes do to an existing key before replaying the batch.

Complete example · `java-embedding-batches/EmbeddingBatches.java`

<span id="case-java-embedding-shape"></span>

## Keep row IDs when quarantining malformed input

An import mixes an empty row, an old two-dimensional vector and a correctly sized row with an invalid value. Width should be three. Renumbering after filtering would point the repair team to the wrong source lines.

```java
double[][] file = {{1,2,3}, {}, {4,5}, {6,7,Double.NaN}, {8,9,0}};
for (int j = 0; j < file.length; j++) {
    double[] row = file[j];
    String status = !shape(row, 3) ? "width=" + row.length
        : Arrays.stream(row).allMatch(Double::isFinite) ? "ok" : "value";
    System.out.println((j + 1) + " " + status);
}
```

**Lines 3–7 of the full output**

```text
1 ok
2 width=0
3 width=2
4 value
5 ok
```

Rows two and three stop at shape validation. Row four has the right width and needs a value check. The explicit zero at the end of row five is legitimate. Padding row three with zero would erase the distinction between absent and observed coordinates.

For independent documents, load valid rows and keep a quarantine manifest. For an all-or-nothing snapshot, build a staging index and switch only after repairing the rows and checking coverage.

Complete example · `java-embedding-shape/EmbeddingShape.java`

<span id="case-java-embedding-finite"></span>

## The first bad coordinate hides the next

Three of four vectors contain errors. The importer logs only the first bad index per row. Before using log frequency to pick a column to investigate, compare those counts with a complete scan.

```java
double inf = Double.POSITIVE_INFINITY, nan = Double.NaN;
double[][] rows = {{nan,1,inf}, {nan,2,nan}, {0,3,-inf}, {1,2,3}};
int[] first = new int[3], every = new int[3];
for (double[] row : rows) {
    int bad = badCoordinate(row);
    if (bad >= 0) first[bad]++;
    for (int j = 0; j < row.length; j++) {
        if (!Double.isFinite(row[j])) every[j]++;
    }
}
System.out.println(Arrays.toString(first));
System.out.println(Arrays.toString(every));
```

**Lines 3–4 of the full output**

```text
[2, 0, 1]
[2, 0, 3]
```

First failures make column zero look dominant. A full scan reveals that column two fails in every bad row, twice hidden behind earlier failures. The counters measure where validation stopped and which coordinates were affected respectively.

Reject a bad row early in the live path. Run a full scan on quarantined samples and compare values around column mapping, division and normalization to locate the first invalid transformation.

Complete example · `java-embedding-finite/EmbeddingFinite.java`

<span id="case-java-embedding-cosine"></span>

## Perpendicular, opposite and directionless

The query points right. Document A points up, B points left and C arrived with both coordinates zero. If missing scores are filled with zero, which real direction can C outrank?

```java
for (double[] point : new double[][]{{0,3}, {-2,0}, {0,0}, {6,8}}) {
    var score = cosine(point[0], point[1]);
    String label = score.isPresent() ? Double.toString(score.getAsDouble()) : "missing";
    System.out.println(label + " " + score.orElse(0.0));
}
```

**Lines 3–6 of the full output**

```text
0.0 0.0
-1.0 -1.0
missing 0.0
0.6 0.6
```

Up is perpendicular to right, so zero is meaningful. Left scores minus one. A zero vector has no angle. Filling its score with zero ties it with A and ranks it ahead of B. The length-ten vector illustrates why the horizontal component alone appears in the numerator.

Separate directionless candidates before ranking and trace their document IDs back to empty text or preprocessing. A zero query makes the entire comparison undefined regardless of the candidates.

Complete example · `java-embedding-cosine/EmbeddingCosine.java`

<span id="case-java-embedding-centroid"></span>

## A center far from every example

Two recurring ways of asking for help cluster near minus nine and plus nine on a line. A new question lands at zero. How convincing is its proximity to the average of the whole queue?

```java
var points = List.of(-10.0, -8.0, 8.0, 10.0);
double all = centre(points);
double left = centre(points.subList(0, 2));
double right = centre(points.subList(2, 4));
for (double q : new double[]{0, 9}) {
    double nearest = Math.min(Math.abs(q - left), Math.abs(q - right));
    System.out.println(Math.abs(q - all) + " " + nearest);
}
```

**Lines 3–4 of the full output**

```text
0.0 9.0
9.0 0.0
```

The first column measures distance to the global center and the second to the nearer group center. Zero hits the global mean exactly while remaining eight units from any observation. Nine sits between two real examples yet looks remote to the single-center rule.

The groups were supplied in advance. Inspect true examples missed by one center for recurring clusters, then compare false accepts and misses on held-out queries before adding more centers.

Complete example · `java-embedding-centroid/EmbeddingCentroid.java`

## Sources

- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)
- [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)

## Reflection

Take out row 2 and I’m left with 1 and 3. Renumber them 1 and 2. Much tidier. Then I use the new numbers to post the results back to the original list, and the absent student gets row 3’s grade.

## A question to consider

One row in a hundred is quarantined. One colleague needs a preview tomorrow morning, another needs to reconcile the entire batch. Who can use the 99 rows now? What must the receipt preserve so the repaired row goes back in the right place?
