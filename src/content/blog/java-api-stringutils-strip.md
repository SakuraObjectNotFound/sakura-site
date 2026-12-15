---
title: "Testing StringUtils.strip with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, StringUtils.strip(\"  abc  \") returns abc and StringUtils.strip(\"  abc  \", \"\") returns \"  abc  \"."
pubDate: 2026-08-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.strip(\"  abc  \") 得到 abc，StringUtils.strip(\"  abc  \", \"\") 得到 \"  abc  \"。"
---

`StringUtils.strip("  abc  ")` yields `abc` and `StringUtils.strip("  abc  ", "")` yields `"  abc  "`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.strip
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
        show(StringUtils.strip("  abc  "));
        show(StringUtils.strip("  abc  ", ""));
        show(StringUtils.strip("        ", ""));
        show(StringUtils.strip("  abc  x"));
    }
}
```

## Read the return values line by line

```text
[abc]
[  abc  ]
[        ]
[abc  x]
```

The final line is an additional experiment. Changing `StringUtils.strip("  abc  ")` to `StringUtils.strip("  abc  x")` gives `abc  x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.containsIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-containsignorecase/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringUtils.strip("  abc  ", "")` returns `"  abc  "` of length 7. Compare `StringUtils.strip(" ", "")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.strip` on your own data, which input would need a different downstream action from the case returning `abc`?
