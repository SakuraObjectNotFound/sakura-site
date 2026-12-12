---
title: "Testing CombinatoricsUtils.stirlingS2 with contrasting Java inputs"
description: "Trace CombinatoricsUtils.stirlingS2 in Apache Commons Math 3.6.1 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Math"]
featured: false
draft: false
summaryZh: "用 Apache Commons Math 3.6.1 的 CombinatoricsUtils.stirlingS2 计算集合分组数。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`CombinatoricsUtils.stirlingS2(0, 0)` yields `1` and `CombinatoricsUtils.stirlingS2( 6, 3)` yields `90`. Run both calls again after upgrading the library and check the results against this pair.

## Run CombinatoricsUtils.stirlingS2
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import java.util.Arrays;
import org.apache.commons.math3.util.CombinatoricsUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CombinatoricsUtils.stirlingS2(0, 0));
        show(CombinatoricsUtils.stirlingS2( 6, 3));
        show(CombinatoricsUtils.stirlingS2( 8, 5));
        show(CombinatoricsUtils.stirlingS2( 7, 3));
    }
}
```

## Read the return values line by line

```text
[1]
[90]
[1050]
[301]
```

The final line is an additional experiment. Changing `CombinatoricsUtils.stirlingS2( 6, 3)` to `CombinatoricsUtils.stirlingS2( 7, 3)` gives `301`.

## Sources and further reading
- [2016 · Apache Commons Math · CombinatoricsUtilsTest.java](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/test/java/org/apache/commons/math3/util/CombinatoricsUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I checked the objects passed to `show`. `CombinatoricsUtils.stirlingS2( 6, 3)` supplied `90` (`Long`) and `CombinatoricsUtils.stirlingS2( 7, 3)` supplied `301` (`Long`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `CombinatoricsUtils.stirlingS2` on your own data, which input would need a different downstream action from the case returning `1`?
