---
title: "Testing ArrayUtils.isSameType with contrasting Java inputs"
description: "Trace ArrayUtils.isSameType in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ArrayUtils.isSameType 判断两个数组的运行时类型。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

`ArrayUtils.isSameType(new Object[0], new Object[0])` yields `true` and `ArrayUtils.isSameType(new String[0], new Object[0])` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArrayUtils.isSameType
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
        show(ArrayUtils.isSameType(new Object[0], new Object[0]));
        show(ArrayUtils.isSameType(new String[0], new Object[0]));
        show(ArrayUtils.isSameType(new String[0][0], new String[0][0]));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
```

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArrayUtils.insert with contrasting Java inputs](/blog/java-api-arrayutils-insert/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

As an `if` condition, `ArrayUtils.isSameType(new Object[0], new Object[0])` takes the branch and `ArrayUtils.isSameType(new String[1], new Object[0])` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `ArrayUtils.isSameType` on your own data, which input would need a different downstream action from the case returning `true`?
