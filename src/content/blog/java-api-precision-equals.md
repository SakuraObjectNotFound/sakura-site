---
title: "Testing Precision.equals with contrasting Java inputs"
description: "Make a prediction and let Java grade it. In Apache Commons Math 3.6.1, Precision.equals(2.0, -2.0, 1) returns false and Precision.equals(0.0, -0.0, 0) returns true."
pubDate: 2026-08-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "猜完再跑，Java 会给几分？用 Apache Commons Math 3.6.1 试一次，Precision.equals(2.0, -2.0, 1) 得到 false，Precision.equals(0.0, -0.0, 0) 得到 true。"
---

`Precision.equals(2.0, -2.0, 1)` yields `false` and `Precision.equals(0.0, -0.0, 0)` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run Precision.equals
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
        show(Precision.equals(2.0, -2.0, 1));
        show(Precision.equals(0.0, -0.0, 0));
        show(Precision.equals(0.0, -FastMath.ulp(0d), 1));
        show(Precision.equals(2.0, -2.0, 2));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[false]
```

The final line is an additional experiment. Changing `Precision.equals(2.0, -2.0, 1)` to `Precision.equals(2.0, -2.0, 2)` gives `false`.

## Sources and further reading
- [2016 · Apache Commons Math · PrecisionTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/PrecisionTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing Precision.round with contrasting Java inputs](/blog/java-api-precision-round/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

As an `if` condition, `Precision.equals(0.0, -FastMath.ulp(0d), 1)` takes the branch and `Precision.equals(0.0, -FastMath.ulp(0d), 0)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `Precision.equals` on your own data, which input would need a different downstream action from the case returning `false`?
