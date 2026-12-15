---
title: "Plan auditable batches for embedding imports"
description: "If an import stops halfway, can you name the last batch? The final import batch is often short. Describe each batch by a half-open row range, check adjacent boundaries, and record how many rows actually succeeded."
pubDate: "2026-09-27"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
summaryZh: "导入跑到一半断了，最好能叫出最后一批的名字。最后一个批次常常比其他批次短。用半开区间描述每批覆盖的记录，检查相邻边界是否衔接，并给每批保存实际成功条数。"
---

> Series date 2026-09-27. Written and first posted on 12 December 2026.

Five documents imported two at a time should leave three entries in the batch log. The last covers one document. Recording each interval makes it possible to identify the unfinished input when a job stops midway.

## Run the experiment

Save the example as `EmbeddingBatches.java` and run `java EmbeddingBatches.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class EmbeddingBatches {
  static List<String> batches(int rows, int size) {
    if (rows < 0 || size < 1) throw new IllegalArgumentException();
    var out = new ArrayList<String>();
    for (long i = 0; i < rows; i += size) out.add(i + ".." + Math.min(i + size, rows));
    return out;
  }

  public static void main(String[] args) {
    var actual1 = batches(5, 2);
    if (!Objects.equals(actual1, List.of("0..2", "2..4", "4..5")))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = batches(0, 2);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
[0..2, 2..4, 4..5]
[]
```

Ranges exclude their end. The last range contains only index four, and zero rows require no import request.

## Resuming a partly committed batch

Ten rows go in groups of four. The second group commits rows 4 and 6 before the connection drops while 5 is pending. The last ID in the log is 6. What happens if the next run starts at 7?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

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

**Additional output**

```text
[0..4, 4..8, 8..10]
[5, 7, 8, 9]
[0..3, 3..4]
```

The original intervals exclude their upper ends. The retry list starts with the very ID a high-water mark would skip. The last line indexes the new list, so its first three positions refer to original rows 5, 7 and 8. Confusing positions with IDs misdirects the write.

Freeze the source revision and save acknowledgments against stable keys. If storage acknowledges only whole batches, verify what repeated writes do to an existing key before replaying the batch.

## Dated sources

- [Check document coverage before switching vector indexes](/blog/java-embedding-index-cutover/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## Reflection

Simulate failure in batch three and replay only that range. Stable row numbers depend on immutable input, so record a file revision with the retry.

## A question to consider

How would you resume after a partly committed batch?
