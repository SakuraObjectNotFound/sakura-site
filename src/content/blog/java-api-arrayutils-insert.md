---
title: "Testing ArrayUtils.insert with contrasting Java inputs"
description: "Trace ArrayUtils.insert in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ArrayUtils.insert 按下标插入一段元素。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

`ArrayUtils.insert(0, new int[0], null)` yields `[]` and `ArrayUtils.insert(42, (int[]) null, null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArrayUtils.insert
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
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
        show(ArrayUtils.insert(0, new int[0], null));
        show(ArrayUtils.insert(42, (int[]) null, null));
        show(ArrayUtils.insert(42, (short[]) null, null));
    }
}
```

## Read the return values line by line

```text
[[]]
[null]
[null]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsInsertTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsInsertTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArrayUtils.addAll with contrasting Java inputs](/blog/java-api-arrayutils-addall/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `[]`?
