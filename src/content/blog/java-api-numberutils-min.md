---
title: "Testing NumberUtils.min with contrasting Java inputs"
description: "An open-book quiz with the answer beside each call. In Apache Commons Lang 3.17.0, NumberUtils.min(5) returns 5 and NumberUtils.min(5.12) returns 5.12."
pubDate: 2026-05-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "这道题允许开卷，答案就在调用旁边。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.min(5) 得到 5，NumberUtils.min(5.12) 得到 5.12。"
---

`NumberUtils.min(5)` yields `5` and `NumberUtils.min(5.12)` yields `5.12`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.min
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
        show(NumberUtils.min(5));
        show(NumberUtils.min(5.12));
        show(NumberUtils.min(5.9f));
        show(NumberUtils.min(6));
    }
}
```

## Read the return values line by line

```text
[5]
[5.12]
[5.9]
[6]
```

The final line is an additional experiment. Changing `NumberUtils.min(5)` to `NumberUtils.min(6)` gives `6`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.toDouble with contrasting Java inputs](/blog/java-api-numberutils-todouble/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.min(5)` supplied `5` (`Integer`) and `NumberUtils.min(0)` supplied `0` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.min` on your own data, which input would need a different downstream action from the case returning `5`?
