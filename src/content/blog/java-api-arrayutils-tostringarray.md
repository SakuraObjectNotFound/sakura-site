---
title: "Testing ArrayUtils.toStringArray with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, ArrayUtils.toStringArray(null) returns null and ArrayUtils.toStringArray(new Object[0]) returns []. Today’s special guest goes by the name of null."
pubDate: 2026-05-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.toStringArray(null) 得到 null，ArrayUtils.toStringArray(new Object[0]) 得到 []。这组调用有位特殊嘉宾，名字就叫 null。"
---

`ArrayUtils.toStringArray(null)` yields `null` and `ArrayUtils.toStringArray(new Object[0])` yields `[]`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArrayUtils.toStringArray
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
        show(ArrayUtils.toStringArray(null));
        show(ArrayUtils.toStringArray(new Object[0]));
        show(ArrayUtils.toStringArray(new Object[0], ""));
        show(ArrayUtils.toStringArray(new Object[0], "x"));
    }
}
```

## Read the return values line by line

```text
[null]
[[]]
[[]]
[[]]
```

The final line is an additional experiment. Changing `ArrayUtils.toStringArray(new Object[0], "")` to `ArrayUtils.toStringArray(new Object[0], "x")` gives `[]`.

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArrayUtils.isSameType with contrasting Java inputs](/blog/java-api-arrayutils-issametype/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`ArrayUtils.toStringArray(new Object[0])` returned `[]`. When I tried `ArrayUtils.toStringArray(new Object[1])`, it threw `NullPointerException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `ArrayUtils.toStringArray` on your own data, which input would need a different downstream action from the case returning `null`?
