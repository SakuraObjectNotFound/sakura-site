---
title: "Testing WordUtils.capitalize with contrasting Java inputs"
description: "Trace WordUtils.capitalize in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 WordUtils.capitalize 把首字符改为大写。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`WordUtils.capitalize("I")` yields `I` and `WordUtils.capitalize("  ")` yields `"  "`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.capitalize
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
        show(WordUtils.capitalize("I"));
        show(WordUtils.capitalize("  "));
        show(WordUtils.capitalize("i am HERE 123"));
        show(WordUtils.capitalize("Ix"));
    }
}
```

## Read the return values line by line

```text
[I]
[  ]
[I Am HERE 123]
[Ix]
```

The final line is an additional experiment. Changing `WordUtils.capitalize("I")` to `WordUtils.capitalize("Ix")` gives `Ix`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`WordUtils.capitalize("  ")` returns `"  "` of length 2. Compare `WordUtils.capitalize(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `WordUtils.capitalize` on your own data, which input would need a different downstream action from the case returning `I`?
