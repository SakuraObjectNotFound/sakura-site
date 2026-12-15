---
title: "Testing FastMath.copySign with contrasting Java inputs"
description: "Put the calls side by side and give the signature flashcards a rest. In Apache Commons Math 3.6.1, FastMath.copySign(1d, 2.0) returns 1.0 and FastMath.copySign(1d, -2.0) returns -1.0."
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "两个调用放到一起，比背签名管用。用 Apache Commons Math 3.6.1 试一次，FastMath.copySign(1d, 2.0) 得到 1.0，FastMath.copySign(1d, -2.0) 得到 -1.0。"
---

`FastMath.copySign(1d, 2.0)` yields `1.0` and `FastMath.copySign(1d, -2.0)` yields `-1.0`. Run both calls again after upgrading the library and check the results against this pair.

## Run FastMath.copySign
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
        show(FastMath.copySign(1d, 2.0));
        show(FastMath.copySign(1d, -2.0));
        show(FastMath.copySign(1d, Double.NaN));
    }
}
```

## Read the return values line by line

```text
[1.0]
[-1.0]
[1.0]
```

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.scalb with contrasting Java inputs](/blog/java-api-fastmath-scalb/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

From `1.0` alone I cannot tell whether the caller ran `FastMath.copySign(1d, 2.0)` or `FastMath.copySign(1d, Double.NaN)`. To trace where the distinction disappears, I would start with separate test cases just before the call to `FastMath.copySign`.

## A question to consider

When you use `FastMath.copySign` on your own data, which input would need a different downstream action from the case returning `1.0`?
