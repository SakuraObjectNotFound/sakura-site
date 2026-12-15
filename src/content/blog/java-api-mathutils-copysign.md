---
title: "Testing MathUtils.copySign with contrasting Java inputs"
description: "Cover the results and test your muscle memory. In Apache Commons Math 3.6.1, MathUtils.copySign(1, 0) returns 1 and MathUtils.copySign(1, -2) returns -1."
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "先遮住等号右边，考考肌肉记忆。用 Apache Commons Math 3.6.1 试一次，MathUtils.copySign(1, 0) 得到 1，MathUtils.copySign(1, -2) 得到 -1。"
---

`MathUtils.copySign(1, 0)` yields `1` and `MathUtils.copySign(1, -2)` yields `-1`. Run both calls again after upgrading the library and check the results against this pair.

## Run MathUtils.copySign
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.MathUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(MathUtils.copySign(1, 0));
        show(MathUtils.copySign(1, -2));
        show(MathUtils.copySign(1L, -2L));
        show(MathUtils.copySign(2, 0));
    }
}
```

## Read the return values line by line

```text
[1]
[-1]
[-1]
[2]
```

The final line is an additional experiment. Changing `MathUtils.copySign(1, 0)` to `MathUtils.copySign(2, 0)` gives `2`.

## Sources and further reading
- [2016 · Apache Commons Math · MathUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/MathUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`MathUtils.copySign(1L, -2L)` and `MathUtils.copySign(1, -1)` both print `-1`. Inside `show`, `value.getClass().getSimpleName()` reveals a `Long` in the first call and a `Integer` in the second. A text comparison would miss that difference.

## A question to consider

When you use `MathUtils.copySign` on your own data, which input would need a different downstream action from the case returning `1`?
