---
title: "Testing WordUtils.initials with contrasting Java inputs"
description: "A two-minute interview for a Java helper. In Apache Commons Text 1.13.0, WordUtils.initials(\"i\") returns i and WordUtils.initials(\"I\") returns I."
pubDate: 2026-11-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "给这位工具类同事做个两分钟面试。用 Apache Commons Text 1.13.0 试一次，WordUtils.initials(\"i\") 得到 i，WordUtils.initials(\"I\") 得到 I。"
---

`WordUtils.initials("i")` yields `i` and `WordUtils.initials("I")` yields `I`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.initials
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
        show(WordUtils.initials("i"));
        show(WordUtils.initials("I"));
        show(WordUtils.initials("Ben J.Lee"));
        show(WordUtils.initials("ix"));
    }
}
```

## Read the return values line by line

```text
[i]
[I]
[BJ]
[i]
```

The final line is an additional experiment. Changing `WordUtils.initials("i")` to `WordUtils.initials("ix")` gives `i`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.wrap with contrasting Java inputs](/blog/java-api-wordutils-wrap/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`WordUtils.initials("i")` returns `"i"` of length 1. Compare `WordUtils.initials("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `WordUtils.initials` on your own data, which input would need a different downstream action from the case returning `i`?
