---
title: "Testing WordUtils.wrap with contrasting Java inputs"
description: "In Apache Commons Text 1.13.0, WordUtils.wrap(\"\", 20) returns \"\" and WordUtils.wrap(null, -1) returns null. Curious about null? Give this helper two chances to explain."
pubDate: 2026-09-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 试一次，WordUtils.wrap(\"\", 20) 得到 \"\"，WordUtils.wrap(null, -1) 得到 null。看到 null 就绕道？工具类倒可以先试两次。"
---

`WordUtils.wrap("", 20)` yields `""` and `WordUtils.wrap(null, -1)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.wrap
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.wrap("", 20));
        show(WordUtils.wrap(null, -1));
        show(WordUtils.wrap(null, -1, null, false));
        show(WordUtils.wrap("x", 20));
    }
}
```

## Read the return values line by line

```text
[]
[null]
[null]
[x]
```

The final line is an additional experiment. Changing `WordUtils.wrap("", 20)` to `WordUtils.wrap("x", 20)` gives `x`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.swapCase with contrasting Java inputs](/blog/java-api-wordutils-swapcase/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`WordUtils.wrap("x", 20)` returns `"x"` of length 1. Compare `WordUtils.wrap(" ", 20)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `WordUtils.wrap` on your own data, which input would need a different downstream action from the case returning `""`?
