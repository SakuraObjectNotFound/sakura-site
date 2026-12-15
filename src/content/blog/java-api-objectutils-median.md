---
title: "Testing ObjectUtils.median with contrasting Java inputs"
description: "One method, a revolving cast of arguments. In Apache Commons Lang 3.17.0, ObjectUtils.median(\"foo\") returns foo and ObjectUtils.median(\"foo\", \"bar\") returns bar."
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "方法只点一次名，参数轮流上场。用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.median(\"foo\") 得到 foo，ObjectUtils.median(\"foo\", \"bar\") 得到 bar。"
---

`ObjectUtils.median("foo")` yields `foo` and `ObjectUtils.median("foo", "bar")` yields `bar`. Run both calls again after upgrading the library and check the results against this pair.

## Run ObjectUtils.median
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
        show(ObjectUtils.median("foo"));
        show(ObjectUtils.median("foo", "bar"));
        show(ObjectUtils.median("foo", "bar", "baz"));
        show(ObjectUtils.median("foox"));
    }
}
```

## Read the return values line by line

```text
[foo]
[bar]
[baz]
[foox]
```

The final line is an additional experiment. Changing `ObjectUtils.median("foo")` to `ObjectUtils.median("foox")` gives `foox`.

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`ObjectUtils.median("foo", "bar")` returns `"bar"` of length 3. Compare `ObjectUtils.median("", "bar")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `ObjectUtils.median` on your own data, which input would need a different downstream action from the case returning `foo`?
