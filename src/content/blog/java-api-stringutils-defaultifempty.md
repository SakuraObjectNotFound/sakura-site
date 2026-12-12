---
title: "Testing StringUtils.defaultIfEmpty with contrasting Java inputs"
description: "Trace StringUtils.defaultIfEmpty in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.defaultIfEmpty 为空字符串选择备用值。比较 4 组实际调用，分清返回值怎样随输入改变。"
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
