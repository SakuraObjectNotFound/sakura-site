---
title: "Testing FastMath.floorMod with contrasting Java inputs"
description: "Trace FastMath.floorMod in Apache Commons Math 3.6.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 的 FastMath.floorMod 计算与向下整除配套的余数。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`FastMath.floorMod(+4, +3)` yields `1` and `FastMath.floorMod(+4, -3)` yields `-2`. Run both calls again after upgrading the library and check the results against this pair.

## Run FastMath.floorMod
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `FastMath.floorMod(+4, +3)` to `FastMath.floorMod(+5, +3)` gives `2`.

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.floorDiv with contrasting Java inputs](/blog/java-api-fastmath-floordiv/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `1`?
