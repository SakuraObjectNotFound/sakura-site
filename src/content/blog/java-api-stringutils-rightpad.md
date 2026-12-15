---
title: "Testing StringUtils.rightPad with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, StringUtils.rightPad(\"\", 5) returns \"     \" and StringUtils.rightPad(\"abc\", 2) returns abc."
pubDate: 2026-09-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.rightPad(\"\", 5) 得到 \"     \"，StringUtils.rightPad(\"abc\", 2) 得到 abc。"
---

`StringUtils.rightPad("", 5)` yields `"     "` and `StringUtils.rightPad("abc", 2)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.rightPad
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
        show(StringUtils.rightPad("", 5));
        show(StringUtils.rightPad("abc", 2));
        show(StringUtils.rightPad("abc", 5));
        show(StringUtils.rightPad("x", 5));
    }
}
```

## Read the return values line by line

```text
[     ]
[abc]
[abc  ]
[x    ]
```

The final line is an additional experiment. Changing `StringUtils.rightPad("", 5)` to `StringUtils.rightPad("x", 5)` gives `"x    "`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.capitalize with contrasting Java inputs](/blog/java-api-stringutils-capitalize/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`StringUtils.rightPad("", 5)` returns `"     "` of length 5. Compare `StringUtils.rightPad("x", 5)`, which returns `"x    "` of length 5. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.rightPad` on your own data, which input would need a different downstream action from the case returning `"     "`?
