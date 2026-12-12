---
title: "Testing StringUtils.center with contrasting Java inputs"
description: "Trace StringUtils.center in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.center 为居中文本补齐宽度。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.center("", 4)` yields `"    "` and `StringUtils.center("a", 5)` yields `"  a  "`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.center
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.center("", 4));
        show(StringUtils.center("a", 5));
        show(StringUtils.center("a", 4));
        show(StringUtils.center("x", 4));
    }
}
```

## Read the return values line by line

```text
[    ]
[  a  ]
[ a  ]
[ x  ]
```

The final line is an additional experiment. Changing `StringUtils.center("", 4)` to `StringUtils.center("x", 4)` gives `" x  "`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAllBlank with contrasting Java inputs](/blog/java-api-stringutils-isallblank/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`StringUtils.center("a", 5)` returns `"  a  "` of length 5. Compare `StringUtils.center("", 5)`, which returns `"     "` of length 5. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.center` on your own data, which input would need a different downstream action from the case returning `"    "`?
