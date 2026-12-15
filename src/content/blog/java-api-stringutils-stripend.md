---
title: "Testing StringUtils.stripEnd with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, StringUtils.stripEnd(\"  abc  \", \"\") returns \"  abc  \" and StringUtils.stripEnd(\"        \", \"\") returns \"        \"."
pubDate: 2026-01-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.stripEnd(\"  abc  \", \"\") 得到 \"  abc  \"，StringUtils.stripEnd(\"        \", \"\") 得到 \"        \"。"
---

`StringUtils.stripEnd("  abc  ", "")` yields `"  abc  "` and `StringUtils.stripEnd("        ", "")` yields `"        "`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.stripEnd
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
        show(StringUtils.stripEnd("  abc  ", ""));
        show(StringUtils.stripEnd("        ", ""));
        show(StringUtils.stripEnd("  abc  ", " "));
        show(StringUtils.stripEnd("  abc  x", ""));
    }
}
```

## Read the return values line by line

```text
[  abc  ]
[        ]
[  abc]
[  abc  x]
```

The final line is an additional experiment. Changing `StringUtils.stripEnd("  abc  ", "")` to `StringUtils.stripEnd("  abc  x", "")` gives `"  abc  x"`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isBlank with contrasting Java inputs](/blog/java-api-stringutils-isblank/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`StringUtils.stripEnd("  abc  ", "")` returns `"  abc  "` of length 7. Compare `StringUtils.stripEnd(" ", "")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.stripEnd` on your own data, which input would need a different downstream action from the case returning `"  abc  "`?
