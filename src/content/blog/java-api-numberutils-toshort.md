---
title: "Testing NumberUtils.toShort with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, NumberUtils.toShort(\"\") returns 0 and NumberUtils.toShort(\"12345\") returns 12345. Nothing between the quotes. Plenty to test."
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toShort(\"\") 得到 0，NumberUtils.toShort(\"12345\") 得到 12345。引号里空空如也，测试倒是有了看头。"
---

`NumberUtils.toShort("")` yields `0` and `NumberUtils.toShort("12345")` yields `12345`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toShort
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
        show(NumberUtils.toShort(""));
        show(NumberUtils.toShort("12345"));
        show(NumberUtils.toShort("", (short) 5));
        show(NumberUtils.toShort("x"));
    }
}
```

## Read the return values line by line

```text
[0]
[12345]
[5]
[0]
```

The final line is an additional experiment. Changing `NumberUtils.toShort("")` to `NumberUtils.toShort("x")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.min with contrasting Java inputs](/blog/java-api-numberutils-min/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.toShort("12345")` supplied `12345` (`Short`) and `NumberUtils.toShort("é")` supplied `0` (`Short`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.toShort` on your own data, which input would need a different downstream action from the case returning `0`?
