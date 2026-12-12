---
title: "Testing FastMath.log with contrasting Java inputs"
description: "Trace FastMath.log in Apache Commons Math 3.6.1 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 的 FastMath.log 计算对数。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-09-11. First published on 2026-12-12.

Start with two calls. `FastMath.log(2, 4)` yields `2.0` and `FastMath.log(2, 8)` yields `3.0`. Keep the pair together when checking a library upgrade.

## Run FastMath.log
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
        show(FastMath.log(2, 4));
        show(FastMath.log(2, 8));
        show(FastMath.log(3, 4));
    }
}
```

## Read the return values line by line

```text
[2.0]
[3.0]
[1.2618595071429148]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `FastMath.log(2, 4)` to `FastMath.log(3, 4)` gives `1.2618595071429148`.

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.copySign with contrasting Java inputs](/blog/java-api-fastmath-copysign/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `2.0`?
