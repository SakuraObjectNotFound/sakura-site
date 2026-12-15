---
title: "Testing FastMath.scalb with contrasting Java inputs"
description: "Take a family photo for the next library upgrade. In Apache Commons Math 3.6.1, FastMath.scalb(-1.1e-7f,         151) returns -3.139945E38 and FastMath.scalb(1.1754944e-38f,    -1) returns 5.877472E-39."
pubDate: 2026-08-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "给旧代码留张合影，升级后照着认人。用 Apache Commons Math 3.6.1 试一次，FastMath.scalb(-1.1e-7f,         151) 得到 -3.139945E38，FastMath.scalb(1.1754944e-38f,    -1) 得到 5.877472E-39。"
---

`FastMath.scalb(-1.1e-7f,         151)` yields `-3.139945E38` and `FastMath.scalb(1.1754944e-38f,    -1)` yields `5.877472E-39`. Run both calls again after upgrading the library and check the results against this pair.

## Run FastMath.scalb
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.FastMath;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(FastMath.scalb(-1.1e-7f,         151));
        show(FastMath.scalb(1.1754944e-38f,    -1));
        show(FastMath.scalb(2.2250738585072014E-308, 442));
        show(FastMath.scalb(1.1754944e-38f,    -2));
    }
}
```

## Read the return values line by line

```text
[-3.139945E38]
[5.877472E-39]
[2.5269841324701218E-175]
[2.938736E-39]
```

The final line is an additional experiment. Changing `FastMath.scalb(1.1754944e-38f,    -1)` to `FastMath.scalb(1.1754944e-38f,    -2)` gives `2.938736E-39`.

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.floorMod with contrasting Java inputs](/blog/java-api-fastmath-floormod/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I checked the objects passed to `show`. `FastMath.scalb(2.2250738585072014E-308, 442)` supplied `2.5269841324701218E-175` (`Double`) and `FastMath.scalb(2.2250738585072014E-0, 442)` supplied `2.526984132470122E133` (`Double`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `FastMath.scalb` on your own data, which input would need a different downstream action from the case returning `-3.139945E38`?
