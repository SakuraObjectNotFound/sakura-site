---
title: "Testing NumberUtils.isParsable with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, NumberUtils.isParsable(\"\") returns false and NumberUtils.isParsable(\"64\") returns true."
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.isParsable(\"\") 得到 false，NumberUtils.isParsable(\"64\") 得到 true。"
---

`NumberUtils.isParsable("")` yields `false` and `NumberUtils.isParsable("64")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.isParsable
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
        show(NumberUtils.isParsable(""));
        show(NumberUtils.isParsable("64"));
        show(NumberUtils.isParsable("-.236"));
        show(NumberUtils.isParsable("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[false]
```

The final line is an additional experiment. Changing `NumberUtils.isParsable("")` to `NumberUtils.isParsable("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.toShort with contrasting Java inputs](/blog/java-api-numberutils-toshort/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

As an `if` condition, `NumberUtils.isParsable("0")` takes the branch and `NumberUtils.isParsable("")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `NumberUtils.isParsable` on your own data, which input would need a different downstream action from the case returning `false`?
