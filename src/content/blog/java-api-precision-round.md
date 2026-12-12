---
title: "Testing Precision.round with contrasting Java inputs"
description: "Trace Precision.round in Apache Commons Math 3.6.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 的 Precision.round 对小数按指定位数舍入。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-07-21. First published on 2026-12-12.

Start with two calls. `Precision.round(0.0, 2)` yields `0.0` and `Precision.round(39.245, 2)` yields `39.25`. Keep the pair together when checking a library upgrade.

## Run Precision.round
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `Precision.round(0.0, 2)` to `Precision.round(0.0, 3)` gives `0.0`.

## Sources and further reading
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing Precision.equalsIncludingNaN with contrasting Java inputs](/blog/java-api-precision-equalsincludingnan/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `0.0`?
