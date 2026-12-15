---
title: "Testing FastMath.nextAfter with contrasting Java inputs"
description: "Put the calls side by side and give the signature flashcards a rest. In Apache Commons Math 3.6.1, FastMath.nextAfter(Float.NaN, 0F) returns NaN and FastMath.nextAfter(8.0, 2.142222222222222) returns 7.999999999999999."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "两个调用放到一起，比背签名管用。用 Apache Commons Math 3.6.1 试一次，FastMath.nextAfter(Float.NaN, 0F) 得到 NaN，FastMath.nextAfter(8.0, 2.142222222222222) 得到 7.999999999999999。"
---

`FastMath.nextAfter(Float.NaN, 0F)` yields `NaN` and `FastMath.nextAfter(8.0, 2.142222222222222)` yields `7.999999999999999`. Run both calls again after upgrading the library and check the results against this pair.

## Run FastMath.nextAfter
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
        show(FastMath.nextAfter(Float.NaN, 0F));
        show(FastMath.nextAfter(8.0, 2.142222222222222));
        show(FastMath.nextAfter(8.0, 34.27555555555555));
    }
}
```

## Read the return values line by line

```text
[NaN]
[7.999999999999999]
[8.000000000000002]
```

## Sources and further reading
- [2016 · Apache Commons Math · FastMathTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/FastMathTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing FastMath.signum with contrasting Java inputs](/blog/java-api-fastmath-signum/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I checked the objects passed to `show`. `FastMath.nextAfter(8.0, 2.142222222222222)` supplied `7.999999999999999` (`Double`) and `FastMath.nextAfter(8.0, 34.27555555555555)` supplied `8.000000000000002` (`Double`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `FastMath.nextAfter` on your own data, which input would need a different downstream action from the case returning `NaN`?
