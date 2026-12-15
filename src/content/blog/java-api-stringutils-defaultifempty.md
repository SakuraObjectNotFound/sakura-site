---
title: "Testing StringUtils.defaultIfEmpty with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.defaultIfEmpty(\"\", \"NULL\") returns NULL and StringUtils.defaultIfEmpty(\"abc\", \"NULL\") returns abc. The zero-length string gets a speaking part."
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.defaultIfEmpty(\"\", \"NULL\") 得到 NULL，StringUtils.defaultIfEmpty(\"abc\", \"NULL\") 得到 abc。长度为零的字符串也有戏份。"
---

`StringUtils.defaultIfEmpty("", "NULL")` yields `NULL` and `StringUtils.defaultIfEmpty("abc", "NULL")` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.defaultIfEmpty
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
        show(StringUtils.defaultIfEmpty("", "NULL"));
        show(StringUtils.defaultIfEmpty("abc", "NULL"));
        show(StringUtils.defaultIfEmpty("", (String) null));
        show(StringUtils.defaultIfEmpty("x", "NULL"));
    }
}
```

## Read the return values line by line

```text
[NULL]
[abc]
[null]
[x]
```

The final line is an additional experiment. Changing `StringUtils.defaultIfEmpty("", "NULL")` to `StringUtils.defaultIfEmpty("x", "NULL")` gives `x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.upperCase with contrasting Java inputs](/blog/java-api-stringutils-uppercase/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`StringUtils.defaultIfEmpty("", "NULL")` returns `"NULL"` of length 4. Compare `StringUtils.defaultIfEmpty(" ", "NULL")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.defaultIfEmpty` on your own data, which input would need a different downstream action from the case returning `NULL`?
