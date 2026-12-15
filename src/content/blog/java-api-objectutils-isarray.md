---
title: "Testing ObjectUtils.isArray with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, ObjectUtils.isArray(\"\") returns false and ObjectUtils.isArray(new int[]{1, 2, 3}) returns true."
pubDate: 2026-09-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.isArray(\"\") 得到 false，ObjectUtils.isArray(new int[]{1, 2, 3}) 得到 true。"
---

`ObjectUtils.isArray("")` yields `false` and `ObjectUtils.isArray(new int[]{1, 2, 3})` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run ObjectUtils.isArray
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ObjectUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ObjectUtils.isArray(""));
        show(ObjectUtils.isArray(new int[]{1, 2, 3}));
        show(ObjectUtils.isArray("abg"));
        show(ObjectUtils.isArray("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[false]
```

The final line is an additional experiment. Changing `ObjectUtils.isArray("")` to `ObjectUtils.isArray("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ObjectUtils.toString with contrasting Java inputs](/blog/java-api-objectutils-tostring/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

As an `if` condition, `ObjectUtils.isArray(new int[]{1, 2, 3})` takes the branch and `ObjectUtils.isArray(" ")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `ObjectUtils.isArray` on your own data, which input would need a different downstream action from the case returning `false`?
