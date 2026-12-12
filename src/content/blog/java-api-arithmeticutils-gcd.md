---
title: "Testing ArithmeticUtils.gcd with contrasting Java inputs"
description: "Trace ArithmeticUtils.gcd in Apache Commons Math 3.6.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 的 ArithmeticUtils.gcd 计算两个整数的最大公约数。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-01-06. First published on 2026-12-12.

Start with two calls. `ArithmeticUtils.gcd(0, 0)` yields `0` and `ArithmeticUtils.gcd(60247241209L, 153092023L)` yields `1`. Keep the pair together when checking a library upgrade.

## Run ArithmeticUtils.gcd
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.ArithmeticUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ArithmeticUtils.gcd(0, 0));
        show(ArithmeticUtils.gcd(60247241209L, 153092023L));
        show(ArithmeticUtils.gcd(3 * (1<<20), 9 * (1<<15)));
        show(ArithmeticUtils.gcd(4 * (1<<20), 9 * (1<<15)));
    }
}
```

## Read the return values line by line

```text
[0]
[1]
[98304]
[32768]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `ArithmeticUtils.gcd(3 * (1<<20), 9 * (1<<15))` to `ArithmeticUtils.gcd(4 * (1<<20), 9 * (1<<15))` gives `32768`.

## Sources and further reading
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `0`?
