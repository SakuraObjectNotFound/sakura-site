---
title: "Testing WordUtils.initials with contrasting Java inputs"
description: "Trace WordUtils.initials in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-11-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 WordUtils.initials 从多词名称提取首字母。比较 4 组实际调用，分清返回值怎样随输入改变。"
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
