---
title: "Testing NumberUtils.toInt with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, NumberUtils.toInt(\"\") returns 0 and NumberUtils.toInt(\"\", 5) returns 5."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toInt(\"\") 得到 0，NumberUtils.toInt(\"\", 5) 得到 5。"
---

`NumberUtils.toInt("")` yields `0` and `NumberUtils.toInt("", 5)` yields `5`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toInt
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
        show(NumberUtils.toInt(""));
        show(NumberUtils.toInt("", 5));
        show(NumberUtils.toInt("12345"));
        show(NumberUtils.toInt("x"));
    }
}
```

## Read the return values line by line

```text
[0]
[5]
[12345]
[0]
```

The final line is an additional experiment. Changing `NumberUtils.toInt("")` to `NumberUtils.toInt("x")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.createNumber with contrasting Java inputs](/blog/java-api-numberutils-createnumber/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.toInt("")` supplied `0` (`Integer`) and `NumberUtils.toInt("é", 5)` supplied `5` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.toInt` on your own data, which input would need a different downstream action from the case returning `0`?
