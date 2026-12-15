---
title: "Testing WordUtils.swapCase with contrasting Java inputs"
description: "In Apache Commons Text 1.13.0, WordUtils.swapCase(\"I\") returns i and WordUtils.swapCase(\"i\") returns I. One method, a revolving cast of arguments."
pubDate: 2026-08-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 试一次，WordUtils.swapCase(\"I\") 得到 i，WordUtils.swapCase(\"i\") 得到 I。方法只点一次名，参数轮流上场。"
---

`WordUtils.swapCase("I")` yields `i` and `WordUtils.swapCase("i")` yields `I`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.swapCase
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
        show(WordUtils.swapCase("I"));
        show(WordUtils.swapCase("i"));
        show(WordUtils.swapCase("  "));
        show(WordUtils.swapCase("Ix"));
    }
}
```

## Read the return values line by line

```text
[i]
[I]
[  ]
[iX]
```

The final line is an additional experiment. Changing `WordUtils.swapCase("I")` to `WordUtils.swapCase("Ix")` gives `iX`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.uncapitalize with contrasting Java inputs](/blog/java-api-wordutils-uncapitalize/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`WordUtils.swapCase("  ")` returns `"  "` of length 2. Compare `WordUtils.swapCase(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `WordUtils.swapCase` on your own data, which input would need a different downstream action from the case returning `i`?
