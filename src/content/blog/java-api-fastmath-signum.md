---
title: "Testing FastMath.signum with contrasting Java inputs"
description: "In Apache Commons Math 3.6.1, FastMath.signum(0.0) returns 0.0 and FastMath.signum(2.0) returns 1.0. At review time, which line earns a place in the regression suite?"
pubDate: 2026-11-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 试一次，FastMath.signum(0.0) 得到 0.0，FastMath.signum(2.0) 得到 1.0。代码评审现场，哪一行更值得留作回归测试？"
---

`FastMath.signum(0.0)` yields `0.0` and `FastMath.signum(2.0)` yields `1.0`. Run both calls again after upgrading the library and check the results against this pair.

## Run FastMath.signum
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
        show(FastMath.signum(0.0));
        show(FastMath.signum(2.0));
        show(FastMath.signum(-2.0));
    }
}
```

## Read the return values line by line

```text
[0.0]
[1.0]
[-1.0]
```

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.log with contrasting Java inputs](/blog/java-api-fastmath-log/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I checked the objects passed to `show`. `FastMath.signum(2.0)` supplied `1.0` (`Double`) and `FastMath.signum(-2.0)` supplied `-1.0` (`Double`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `FastMath.signum` on your own data, which input would need a different downstream action from the case returning `0.0`?
