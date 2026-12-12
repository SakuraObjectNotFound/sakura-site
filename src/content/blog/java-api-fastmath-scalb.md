---
title: "Testing FastMath.scalb with contrasting Java inputs"
description: "Trace FastMath.scalb in Apache Commons Math 3.6.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-08-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 的 FastMath.scalb 作二的幂次缩放。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-08-10. First published on 2026-12-12.

Start with two calls. `FastMath.scalb(-1.1e-7f,         151)` yields `-3.139945E38` and `FastMath.scalb(1.1754944e-38f,    -1)` yields `5.877472E-39`. Keep the pair together when checking a library upgrade.

## Run FastMath.scalb
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `FastMath.scalb(1.1754944e-38f,    -1)` to `FastMath.scalb(1.1754944e-38f,    -2)` gives `2.938736E-39`.

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.floorMod with contrasting Java inputs](/blog/java-api-fastmath-floormod/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `-3.139945E38`?
