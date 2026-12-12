---
title: "Testing FastMath.nextAfter with contrasting Java inputs"
description: "Trace FastMath.nextAfter in Apache Commons Math 3.6.1 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 的 FastMath.nextAfter 取得朝目标方向相邻的浮点数。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-12-02. First published on 2026-12-12.

Start with two calls. `FastMath.nextAfter(Float.NaN, 0F)` yields `NaN` and `FastMath.nextAfter(8.0, 2.142222222222222)` yields `7.999999999999999`. Keep the pair together when checking a library upgrade.

## Run FastMath.nextAfter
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
        show(FastMath.nextAfter(Float.NaN, 0F));
        show(FastMath.nextAfter(8.0, 2.142222222222222));
        show(FastMath.nextAfter(8.0, 34.27555555555555));
    }
}
```

## Read the return values line by line

```text
[NaN]
[7.999999999999999]
[8.000000000000002]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.signum with contrasting Java inputs](/blog/java-api-fastmath-signum/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `NaN`?
