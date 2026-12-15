---
title: "Testing NumberUtils.createLong with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, NumberUtils.createLong(\"12345\") returns 12345 and NumberUtils.createLong(\"+0xFFFFFFFF\") returns 4294967295. Can two examples upend your first impression of a method name?"
pubDate: 2026-04-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createLong(\"12345\") 得到 12345，NumberUtils.createLong(\"+0xFFFFFFFF\") 得到 4294967295。两条样例，够不够戳破对方法名的第一印象？"
---

`NumberUtils.createLong("12345")` yields `12345` and `NumberUtils.createLong("+0xFFFFFFFF")` yields `4294967295`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.createLong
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
        show(NumberUtils.createLong("12345"));
        show(NumberUtils.createLong("+0xFFFFFFFF"));
        show(NumberUtils.createLong("12346"));
    }
}
```

## Read the return values line by line

```text
[12345]
[4294967295]
[12346]
```

The final line is an additional experiment. Changing `NumberUtils.createLong("12345")` to `NumberUtils.createLong("12346")` gives `12346`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.toFloat with contrasting Java inputs](/blog/java-api-numberutils-tofloat/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`NumberUtils.createLong("12345")` returned `12345`. When I tried `NumberUtils.createLong("")`, it threw `NumberFormatException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `NumberUtils.createLong` on your own data, which input would need a different downstream action from the case returning `12345`?
