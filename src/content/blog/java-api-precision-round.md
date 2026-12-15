---
title: "Testing Precision.round with contrasting Java inputs"
description: "In Apache Commons Math 3.6.1, Precision.round(0.0, 2) returns 0.0 and Precision.round(39.245, 2) returns 39.25. An open-book quiz with the answer beside each call."
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 试一次，Precision.round(0.0, 2) 得到 0.0，Precision.round(39.245, 2) 得到 39.25。这道题允许开卷，答案就在调用旁边。"
---

`Precision.round(0.0, 2)` yields `0.0` and `Precision.round(39.245, 2)` yields `39.25`. Run both calls again after upgrading the library and check the results against this pair.

## Run Precision.round
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.Precision;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Precision.round(0.0, 2));
        show(Precision.round(39.245, 2));
        show(Precision.round(30.095d, 2));
        show(Precision.round(0.0, 3));
    }
}
```

## Read the return values line by line

```text
[0.0]
[39.25]
[30.1]
[0.0]
```

The final line is an additional experiment. Changing `Precision.round(0.0, 2)` to `Precision.round(0.0, 3)` gives `0.0`.

## Sources and further reading
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing Precision.equalsIncludingNaN with contrasting Java inputs](/blog/java-api-precision-equalsincludingnan/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

From `30.1` alone I cannot tell whether the caller ran `Precision.round(30.095d, 2)` or `Precision.round(30.095d, 1)`. To trace where the distinction disappears, I would start with separate test cases just before the call to `Precision.round`.

## A question to consider

When you use `Precision.round` on your own data, which input would need a different downstream action from the case returning `0.0`?
