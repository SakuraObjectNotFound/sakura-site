---
title: "Testing ArrayUtils.addAll with contrasting Java inputs"
description: "Trace ArrayUtils.addAll in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ArrayUtils.addAll 拼接两个数组。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-02-01. First published on 2026-12-12.

Start with two calls. `ArrayUtils.addAll(new int[] { 1, 1000 }, null)` yields `[1, 1000]` and `ArrayUtils.addAll(new long[] { 1L, -1L }, null)` yields `[1, -1]`. Keep the pair together when checking a library upgrade.

## Run ArrayUtils.addAll
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `ArrayUtils.addAll(new int[] { 1, 1000 }, null)` to `ArrayUtils.addAll(new int[] { 2, 1000 }, null)` gives `[2, 1000]`.

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsAddTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsAddTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `[1, 1000]`?
