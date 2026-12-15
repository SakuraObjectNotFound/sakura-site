---
title: "Return a continuation cursor from a listing tool"
description: "Slip a bookmark behind the last result before turning the page. Give the model a small first page. An offset works for this immutable fixture. For a changing collection, tie the cursor to a snapshot and a stable sort key."
pubDate: "2026-07-17"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "翻到下一页前，给最后一条记录夹张书签。让模型先读一小页。数据集在查询期间固定时，可以用偏移量演示续页；真实的变化列表应改用排序键和快照。"
---

> Series date 2026-07-17. Written and first posted on 12 December 2026.

With five records and a page size of three, the first result needs a continuation. The second page needs a clear end condition so a diligent assistant does not keep requesting empty pages.

## Run the experiment

Save the example as `ToolPagination.java` and run `java ToolPagination.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class ToolPagination {
  static int nextOffset(int start, int page, int total) {
    if (start < 0 || page < 1 || total < 0) throw new IllegalArgumentException();
    long end = (long) start + page;
    return end < total ? (int) end : -1;
  }

  public static void main(String[] args) {
    var actual1 = nextOffset(0, 3, 5);
    if (!Objects.equals(actual1, 3)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = nextOffset(3, 3, 5);
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
3
-1
```

Five records read three at a time leave offset three for the second page. That page returns the stop marker.

## A row disappears between pages

A list is ordered by ID with two rows per page. After reading A and B, row A disappears. The next request still starts at offset two. Compare that page with a continuation after the last seen ID.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var original = List.of("A","B","C","D","E");
int offset = nextOffset(0, 2, original.size());
var changed = List.of("B","C","D","E");
String last = original.get(offset - 1);
System.out.println(changed.stream().skip(offset).limit(2).toList());
System.out.println(changed.stream().filter(id -> id.compareTo(last) > 0).limit(2).toList());
System.out.println(nextOffset(offset, 2, changed.size()));
```

**Additional output**

```text
[D, E]
[C, D]
-1
```

Removing A moves C from third to second. Skipping two now skips B and C, and the offset calculation even signals completion. Continuing after B still finds C. This depends on a unique, consistently ordered ID.

Offsets work for a frozen export. Bind a live continuation to the original filters and ordering. Restart at page one when the reader changes a filter.

## Dated sources

- [Break similarity ties deterministically](/blog/java-embedding-tie-order/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## Reflection

Try a total exactly equal to the page size. An extra continuation would waste a tool call and could start a pointless retry loop.

## A question to consider

How does an insertion between pages affect an offset cursor?
