---
title: "Testing ArithmeticUtils.addAndCheck with contrasting Java inputs"
description: "Keep this cheat sheet handy for upgrade day. In Apache Commons Math 3.6.1, ArithmeticUtils.addAndCheck(2L, -1L) returns 1 and ArithmeticUtils.addAndCheck(-2L, -1L) returns -3."
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "升级那天，把这份小抄翻出来。用 Apache Commons Math 3.6.1 试一次，ArithmeticUtils.addAndCheck(2L, -1L) 得到 1，ArithmeticUtils.addAndCheck(-2L, -1L) 得到 -3。"
---

`ArithmeticUtils.addAndCheck(2L, -1L)` yields `1` and `ArithmeticUtils.addAndCheck(-2L, -1L)` yields `-3`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArithmeticUtils.addAndCheck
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
        show(ArithmeticUtils.addAndCheck(2L, -1L));
        show(ArithmeticUtils.addAndCheck(-2L, -1L));
        show(ArithmeticUtils.addAndCheck(-1L, 2L));
    }
}
```

## Read the return values line by line

```text
[1]
[-3]
[1]
```

## Sources and further reading
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArithmeticUtils.gcd with contrasting Java inputs](/blog/java-api-arithmeticutils-gcd/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

From `1` alone I cannot tell whether the caller ran `ArithmeticUtils.addAndCheck(2L, -1L)` or `ArithmeticUtils.addAndCheck(-1L, 2L)`. To trace where the distinction disappears, I would start with separate test cases just before the call to `ArithmeticUtils.addAndCheck`.

## A question to consider

When you use `ArithmeticUtils.addAndCheck` on your own data, which input would need a different downstream action from the case returning `1`?
