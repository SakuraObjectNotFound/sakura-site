---
title: "Testing WordUtils.uncapitalize with contrasting Java inputs"
description: "Trace WordUtils.uncapitalize in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 WordUtils.uncapitalize 将单词首字母改成小写。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`WordUtils.uncapitalize("i")` yields `i` and `WordUtils.uncapitalize("  ")` yields `"  "`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.uncapitalize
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
        show(WordUtils.uncapitalize("i"));
        show(WordUtils.uncapitalize("  "));
        show(WordUtils.uncapitalize("i am here 123"));
        show(WordUtils.uncapitalize("ix"));
    }
}
```

## Read the return values line by line

```text
[i]
[  ]
[i am here 123]
[ix]
```

The final line is an additional experiment. Changing `WordUtils.uncapitalize("i")` to `WordUtils.uncapitalize("ix")` gives `ix`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.abbreviate with contrasting Java inputs](/blog/java-api-wordutils-abbreviate/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`WordUtils.uncapitalize("  ")` returns `"  "` of length 2. Compare `WordUtils.uncapitalize(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `WordUtils.uncapitalize` on your own data, which input would need a different downstream action from the case returning `i`?
