---
title: "Testing NumberUtils.toLong with contrasting Java inputs"
description: "Trace NumberUtils.toLong in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 NumberUtils.toLong 从文本读取长整数。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`NumberUtils.toLong("")` yields `0` and `NumberUtils.toLong("", 5L)` yields `5`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toLong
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
        show(NumberUtils.toLong(""));
        show(NumberUtils.toLong("", 5L));
        show(NumberUtils.toLong("12345"));
        show(NumberUtils.toLong("x"));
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

The final line is an additional experiment. Changing `NumberUtils.toLong("")` to `NumberUtils.toLong("x")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.max with contrasting Java inputs](/blog/java-api-numberutils-max/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.toLong("")` supplied `0` (`Long`) and `NumberUtils.toLong("é", 5L)` supplied `5` (`Long`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.toLong` on your own data, which input would need a different downstream action from the case returning `0`?
