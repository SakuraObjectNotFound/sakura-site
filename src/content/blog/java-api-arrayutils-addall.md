---
title: "Testing ArrayUtils.addAll with contrasting Java inputs"
description: "Spot the null. Is it coming or going? In Apache Commons Lang 3.17.0, ArrayUtils.addAll(new int[] { 1, 1000 }, null) returns [1, 1000] and ArrayUtils.addAll(new long[] { 1L, -1L }, null) returns [1, -1]."
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.addAll(new int[] { 1, 1000 }, null) 得到 [1, 1000]，ArrayUtils.addAll(new long[] { 1L, -1L }, null) 得到 [1, -1]。"
---

`ArrayUtils.addAll(new int[] { 1, 1000 }, null)` yields `[1, 1000]` and `ArrayUtils.addAll(new long[] { 1L, -1L }, null)` yields `[1, -1]`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArrayUtils.addAll
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ArrayUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ArrayUtils.addAll(new int[] { 1, 1000 }, null));
        show(ArrayUtils.addAll(new long[] { 1L, -1L }, null));
        show(ArrayUtils.addAll(new char[] { 'a', 'b' }, null));
        show(ArrayUtils.addAll(new int[] { 2, 1000 }, null));
    }
}
```

## Read the return values line by line

```text
[[1, 1000]]
[[1, -1]]
[[a, b]]
[[2, 1000]]
```

The final line is an additional experiment. Changing `ArrayUtils.addAll(new int[] { 1, 1000 }, null)` to `ArrayUtils.addAll(new int[] { 2, 1000 }, null)` gives `[2, 1000]`.

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsAddTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsAddTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Remove the outer brackets added by the printer. `ArrayUtils.addAll(new int[] { 1, 1000 }, null)` returns `[1, 1000]` and `ArrayUtils.addAll(new int[] { 0, 1000 }, null)` returns `[0, 1000]`. I would use `assertArrayEquals` to check the elements and their order.

## A question to consider

When you use `ArrayUtils.addAll` on your own data, which input would need a different downstream action from the case returning `[1, 1000]`?
