---
title: "Testing ArithmeticUtils.pow with contrasting Java inputs"
description: "Save these two calls and spare your future self a puzzled afternoon. In Apache Commons Math 3.6.1, ArithmeticUtils.pow(21, 0) returns 1 and ArithmeticUtils.pow(21, 7) returns 1801088541."
pubDate: 2026-10-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "把这两行塞进测试，给未来的自己省一次挠头。用 Apache Commons Math 3.6.1 试一次，ArithmeticUtils.pow(21, 0) 得到 1，ArithmeticUtils.pow(21, 7) 得到 1801088541。"
---

`ArithmeticUtils.pow(21, 0)` yields `1` and `ArithmeticUtils.pow(21, 7)` yields `1801088541`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArithmeticUtils.pow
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
        show(ArithmeticUtils.pow(21, 0));
        show(ArithmeticUtils.pow(21, 7));
        show(ArithmeticUtils.pow(21l, 7l));
    }
}
```

## Read the return values line by line

```text
[1]
[1801088541]
[1801088541]
```

## Sources and further reading
- [2016 · Apache Commons Math · ArithmeticUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/ArithmeticUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArithmeticUtils.addAndCheck with contrasting Java inputs](/blog/java-api-arithmeticutils-addandcheck/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`ArithmeticUtils.pow(21, 7)` and `ArithmeticUtils.pow(21l, 7l)` both print `1801088541`. Inside `show`, `value.getClass().getSimpleName()` reveals a `Integer` in the first call and a `Long` in the second. A text comparison would miss that difference.

## A question to consider

When you use `ArithmeticUtils.pow` on your own data, which input would need a different downstream action from the case returning `1`?
