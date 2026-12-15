---
title: "Testing StringUtils.leftPad with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.leftPad(\"\", 5) returns \"     \" and StringUtils.leftPad(\"abc\", 2) returns abc. An empty string walks in. Does the method name explain what follows?"
pubDate: 2026-10-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.leftPad(\"\", 5) 得到 \"     \"，StringUtils.leftPad(\"abc\", 2) 得到 abc。空字符串往这一站，方法名够解释吗？"
---

`StringUtils.leftPad("", 5)` yields `"     "` and `StringUtils.leftPad("abc", 2)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.leftPad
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
        show(StringUtils.leftPad("", 5));
        show(StringUtils.leftPad("abc", 2));
        show(StringUtils.leftPad("abc", 5));
        show(StringUtils.leftPad("x", 5));
    }
}
```

## Read the return values line by line

```text
[     ]
[abc]
[  abc]
[    x]
```

The final line is an additional experiment. Changing `StringUtils.leftPad("", 5)` to `StringUtils.leftPad("x", 5)` gives `"    x"`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.countMatches with contrasting Java inputs](/blog/java-api-stringutils-countmatches/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.leftPad("", 5)` returns `"     "` of length 5. Compare `StringUtils.leftPad("x", 5)`, which returns `"    x"` of length 5. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.leftPad` on your own data, which input would need a different downstream action from the case returning `"     "`?
