---
title: "Testing NumberUtils.createBigInteger with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, NumberUtils.createBigInteger(\"0\") returns 0 and NumberUtils.createBigInteger(\"#ff\") returns 255. Two rounds for the same helper. How long does intuition hold up?"
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createBigInteger(\"0\") 得到 0，NumberUtils.createBigInteger(\"#ff\") 得到 255。两个例子轮番上阵，看看直觉能守住几轮。"
---

`NumberUtils.createBigInteger("0")` yields `0` and `NumberUtils.createBigInteger("#ff")` yields `255`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.createBigInteger
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.math.BigInteger;
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.createBigInteger("0"));
        show(NumberUtils.createBigInteger("#ff"));
        show(NumberUtils.createBigInteger("-0377"));
        show(NumberUtils.createBigInteger("1"));
    }
}
```

## Read the return values line by line

```text
[0]
[255]
[-255]
[1]
```

The final line is an additional experiment. Changing `NumberUtils.createBigInteger("0")` to `NumberUtils.createBigInteger("1")` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.toLong with contrasting Java inputs](/blog/java-api-numberutils-tolong/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`NumberUtils.createBigInteger("0")` returned `0`. When I tried `NumberUtils.createBigInteger("")`, it threw `NumberFormatException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `NumberUtils.createBigInteger` on your own data, which input would need a different downstream action from the case returning `0`?
