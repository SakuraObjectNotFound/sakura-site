---
title: "Testing NumberUtils.createNumber with contrasting Java inputs"
description: "Two rounds for the same helper. How long does intuition hold up? In Apache Commons Lang 3.17.0, NumberUtils.createNumber(\"0\") returns 0 and NumberUtils.createNumber(\"2.\") returns 2.0."
pubDate: 2026-09-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createNumber(\"0\") 得到 0，NumberUtils.createNumber(\"2.\") 得到 2.0。"
---

`NumberUtils.createNumber("0")` yields `0` and `NumberUtils.createNumber("2.")` yields `2.0`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.createNumber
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
        show(NumberUtils.createNumber("0"));
        show(NumberUtils.createNumber("2."));
        show(NumberUtils.createNumber("0.0"));
        show(NumberUtils.createNumber("1"));
    }
}
```

## Read the return values line by line

```text
[0]
[2.0]
[0.0]
[1]
```

The final line is an additional experiment. Changing `NumberUtils.createNumber("0")` to `NumberUtils.createNumber("1")` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.createBigInteger with contrasting Java inputs](/blog/java-api-numberutils-createbiginteger/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`NumberUtils.createNumber("0")` returned `0`. When I tried `NumberUtils.createNumber("")`, it threw `NumberFormatException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `NumberUtils.createNumber` on your own data, which input would need a different downstream action from the case returning `0`?
