---
title: "Testing FastMath.floorMod with contrasting Java inputs"
description: "One method, a revolving cast of arguments. In Apache Commons Math 3.6.1, FastMath.floorMod(+4, +3) returns 1 and FastMath.floorMod(+4, -3) returns -2."
pubDate: 2026-06-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "方法只点一次名，参数轮流上场。用 Apache Commons Math 3.6.1 试一次，FastMath.floorMod(+4, +3) 得到 1，FastMath.floorMod(+4, -3) 得到 -2。"
---

`FastMath.floorMod(+4, +3)` yields `1` and `FastMath.floorMod(+4, -3)` yields `-2`. Run both calls again after upgrading the library and check the results against this pair.

## Run FastMath.floorMod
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
        show(FastMath.floorMod(+4, +3));
        show(FastMath.floorMod(+4, -3));
        show(FastMath.floorMod(-4, +3));
        show(FastMath.floorMod(+5, +3));
    }
}
```

## Read the return values line by line

```text
[1]
[-2]
[2]
[2]
```

The final line is an additional experiment. Changing `FastMath.floorMod(+4, +3)` to `FastMath.floorMod(+5, +3)` gives `2`.

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.floorDiv with contrasting Java inputs](/blog/java-api-fastmath-floordiv/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`FastMath.floorMod(+4, +3)` returned `1`. When I tried `FastMath.floorMod(+4, +0)`, it threw `MathArithmeticException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `FastMath.floorMod` on your own data, which input would need a different downstream action from the case returning `1`?
