---
title: "Testing WordUtils.capitalizeFully with contrasting Java inputs"
description: "At review time, which line earns a place in the regression suite? In Apache Commons Text 1.13.0, WordUtils.capitalizeFully(\"i\") returns I and WordUtils.capitalizeFully(\"  \") returns \"  \"."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "代码评审现场，哪一行更值得留作回归测试？用 Apache Commons Text 1.13.0 试一次，WordUtils.capitalizeFully(\"i\") 得到 I，WordUtils.capitalizeFully(\"  \") 得到 \"  \"。"
---

`WordUtils.capitalizeFully("i")` yields `I` and `WordUtils.capitalizeFully("  ")` yields `"  "`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.capitalizeFully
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
        show(WordUtils.capitalizeFully("i"));
        show(WordUtils.capitalizeFully("  "));
        show(WordUtils.capitalizeFully("alphabet"));
        show(WordUtils.capitalizeFully("ix"));
    }
}
```

## Read the return values line by line

```text
[I]
[  ]
[Alphabet]
[Ix]
```

The final line is an additional experiment. Changing `WordUtils.capitalizeFully("i")` to `WordUtils.capitalizeFully("ix")` gives `Ix`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.initials with contrasting Java inputs](/blog/java-api-wordutils-initials/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`WordUtils.capitalizeFully("  ")` returns `"  "` of length 2. Compare `WordUtils.capitalizeFully(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `WordUtils.capitalizeFully` on your own data, which input would need a different downstream action from the case returning `I`?
