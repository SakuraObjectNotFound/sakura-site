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

`ArithmeticUtils.gcd(0, 0)` yields `0` and `ArithmeticUtils.gcd(60247241209L, 153092023L)` yields `1`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArithmeticUtils.gcd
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

The final line is an additional experiment. Changing `ArithmeticUtils.gcd(3 * (1<<20), 9 * (1<<15))` to `ArithmeticUtils.gcd(4 * (1<<20), 9 * (1<<15))` gives `32768`.

## Sources and further reading
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`ArithmeticUtils.gcd(60247241209L, 153092023L)` and `ArithmeticUtils.gcd(1, 0)` both print `1`. Inside `show`, `value.getClass().getSimpleName()` reveals a `Long` in the first call and a `Integer` in the second. A text comparison would miss that difference.

## A question to consider

When you use `ArithmeticUtils.gcd` on your own data, which input would need a different downstream action from the case returning `0`?
