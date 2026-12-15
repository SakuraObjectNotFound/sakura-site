---
title: "Testing NumberUtils.toLong with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, NumberUtils.toLong(\"\") returns 0 and NumberUtils.toLong(\"\", 5L) returns 5."
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toLong(\"\") 得到 0，NumberUtils.toLong(\"\", 5L) 得到 5。"
---

`NumberUtils.toLong("")` yields `0` and `NumberUtils.toLong("", 5L)` yields `5`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toLong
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
        show(NumberUtils.toLong(""));
        show(NumberUtils.toLong("", 5L));
        show(NumberUtils.toLong("12345"));
        show(NumberUtils.toLong("x"));
    }
}
```

## Read the return values line by line

```text
[0]
[5]
[12345]
[0]
```

The final line is an additional experiment. Changing `NumberUtils.toLong("")` to `NumberUtils.toLong("x")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.max with contrasting Java inputs](/blog/java-api-numberutils-max/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.toLong("")` supplied `0` (`Long`) and `NumberUtils.toLong("é", 5L)` supplied `5` (`Long`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.toLong` on your own data, which input would need a different downstream action from the case returning `0`?
