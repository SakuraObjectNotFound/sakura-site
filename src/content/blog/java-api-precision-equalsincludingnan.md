---
title: "Testing Precision.equalsIncludingNaN with contrasting Java inputs"
description: "Eyes on the arguments. No peeking at the answers yet. In Apache Commons Math 3.6.1, Precision.equalsIncludingNaN(0.0, -0.0, 1) returns true and Precision.equalsIncludingNaN(152.9374, 153.0000, .0625) returns false."
pubDate: 2026-03-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "看一眼输入，先别偷看答案。用 Apache Commons Math 3.6.1 试一次，Precision.equalsIncludingNaN(0.0, -0.0, 1) 得到 true，Precision.equalsIncludingNaN(152.9374, 153.0000, .0625) 得到 false。"
---

`Precision.equalsIncludingNaN(0.0, -0.0, 1)` yields `true` and `Precision.equalsIncludingNaN(152.9374, 153.0000, .0625)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run Precision.equalsIncludingNaN
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.FastMath;
import org.apache.commons.math3.util.Precision;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Precision.equalsIncludingNaN(0.0, -0.0, 1));
        show(Precision.equalsIncludingNaN(152.9374, 153.0000, .0625));
        show(Precision.equalsIncludingNaN(1.0, 1 + FastMath.ulp(1d), 1));
        show(Precision.equalsIncludingNaN(0.0, -0.0, 2));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
[true]
```

The final line is an additional experiment. Changing `Precision.equalsIncludingNaN(0.0, -0.0, 1)` to `Precision.equalsIncludingNaN(0.0, -0.0, 2)` gives `true`.

## Sources and further reading
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

As an `if` condition, `Precision.equalsIncludingNaN(1.0, 1 + FastMath.ulp(1d), 1)` takes the branch and `Precision.equalsIncludingNaN(1.0, 0 + FastMath.ulp(1d), 1)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `Precision.equalsIncludingNaN` on your own data, which input would need a different downstream action from the case returning `true`?
