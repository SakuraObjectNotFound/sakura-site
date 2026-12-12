---
title: "Testing NumberUtils.toDouble with contrasting Java inputs"
description: "Trace NumberUtils.toDouble in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 NumberUtils.toDouble 读取浮点字段并观察默认值。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`NumberUtils.toDouble("")` yields `0.0` and `NumberUtils.toDouble("", 5.1d)` yields `5.1`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toDouble
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.toDouble(""));
        show(NumberUtils.toDouble("", 5.1d));
        show(NumberUtils.toDouble("1.2345"));
        show(NumberUtils.toDouble("x"));
    }
}
```

## Read the return values line by line

```text
[0.0]
[5.1]
[1.2345]
[0.0]
```

The final line is an additional experiment. Changing `NumberUtils.toDouble("")` to `NumberUtils.toDouble("x")` gives `0.0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.createLong with contrasting Java inputs](/blog/java-api-numberutils-createlong/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.toDouble("")` supplied `0.0` (`Double`) and `NumberUtils.toDouble("é", 5.1d)` supplied `5.1` (`Double`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.toDouble` on your own data, which input would need a different downstream action from the case returning `0.0`?
