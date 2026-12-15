---
title: "Testing StringUtils.stripStart with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.stripStart(\"  abc  \", \"\") returns \"  abc  \" and StringUtils.stripStart(\"  abc  \", \" \") returns \"abc  \". An empty string walks in. Does the method name explain what follows?"
pubDate: 2026-02-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.stripStart(\"  abc  \", \"\") 得到 \"  abc  \"，StringUtils.stripStart(\"  abc  \", \" \") 得到 \"abc  \"。空字符串往这一站，方法名够解释吗？"
---

`StringUtils.stripStart("  abc  ", "")` yields `"  abc  "` and `StringUtils.stripStart("  abc  ", " ")` yields `"abc  "`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.stripStart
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
        show(StringUtils.stripStart("  abc  ", ""));
        show(StringUtils.stripStart("  abc  ", " "));
        show(StringUtils.stripStart("        ", ""));
        show(StringUtils.stripStart("  abc  x", ""));
    }
}
```

## Read the return values line by line

```text
[  abc  ]
[abc  ]
[        ]
[  abc  x]
```

The final line is an additional experiment. Changing `StringUtils.stripStart("  abc  ", "")` to `StringUtils.stripStart("  abc  x", "")` gives `"  abc  x"`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.reverseDelimited with contrasting Java inputs](/blog/java-api-stringutils-reversedelimited/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`StringUtils.stripStart("  abc  ", "")` returns `"  abc  "` of length 7. Compare `StringUtils.stripStart(" ", "")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.stripStart` on your own data, which input would need a different downstream action from the case returning `"  abc  "`?
