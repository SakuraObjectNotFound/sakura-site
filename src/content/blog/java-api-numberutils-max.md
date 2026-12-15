---
title: "Testing NumberUtils.max with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, NumberUtils.max(5) returns 5 and NumberUtils.max(5.1f) returns 5.1. Save these two calls and spare your future self a puzzled afternoon."
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.max(5) 得到 5，NumberUtils.max(5.1f) 得到 5.1。把这两行塞进测试，给未来的自己省一次挠头。"
---

`NumberUtils.max(5)` yields `5` and `NumberUtils.max(5.1f)` yields `5.1`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.max
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.max(5));
        show(NumberUtils.max(5.1f));
        show(NumberUtils.max(6, 9));
        show(NumberUtils.max(6));
    }
}
```

## Read the return values line by line

```text
[5]
[5.1]
[9]
[6]
```

The final line is an additional experiment. Changing `NumberUtils.max(5)` to `NumberUtils.max(6)` gives `6`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.toByte with contrasting Java inputs](/blog/java-api-numberutils-tobyte/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

From `9` alone I cannot tell whether the caller ran `NumberUtils.max(6, 9)` or `NumberUtils.max(0, 9)`. To trace where the distinction disappears, I would start with separate test cases just before the call to `NumberUtils.max`.

## A question to consider

When you use `NumberUtils.max` on your own data, which input would need a different downstream action from the case returning `5`?
