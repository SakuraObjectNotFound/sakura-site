---
title: "Testing NumberUtils.toFloat with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, NumberUtils.toFloat(\"\") returns 0.0 and NumberUtils.toFloat(\"\", 5.0f) returns 5.0."
pubDate: 2026-01-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toFloat(\"\") 得到 0.0，NumberUtils.toFloat(\"\", 5.0f) 得到 5.0。"
---

`NumberUtils.toFloat("")` yields `0.0` and `NumberUtils.toFloat("", 5.0f)` yields `5.0`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toFloat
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
        show(NumberUtils.toFloat(""));
        show(NumberUtils.toFloat("", 5.0f));
        show(NumberUtils.toFloat("1.2345"));
        show(NumberUtils.toFloat("x"));
    }
}
```

## Read the return values line by line

```text
[0.0]
[5.0]
[1.2345]
[0.0]
```

The final line is an additional experiment. Changing `NumberUtils.toFloat("")` to `NumberUtils.toFloat("x")` gives `0.0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.createInteger with contrasting Java inputs](/blog/java-api-numberutils-createinteger/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.toFloat("")` supplied `0.0` (`Float`) and `NumberUtils.toFloat("é", 5.0f)` supplied `5.0` (`Float`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.toFloat` on your own data, which input would need a different downstream action from the case returning `0.0`?
