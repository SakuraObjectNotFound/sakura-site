---
title: "Testing StringUtils.defaultIfBlank with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, StringUtils.defaultIfBlank(\"\", \"NULL\") returns NULL and StringUtils.defaultIfBlank(\"abc\", \"NULL\") returns abc."
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.defaultIfBlank(\"\", \"NULL\") 得到 NULL，StringUtils.defaultIfBlank(\"abc\", \"NULL\") 得到 abc。"
---

`StringUtils.defaultIfBlank("", "NULL")` yields `NULL` and `StringUtils.defaultIfBlank("abc", "NULL")` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.defaultIfBlank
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
        show(StringUtils.defaultIfBlank("", "NULL"));
        show(StringUtils.defaultIfBlank("abc", "NULL"));
        show(StringUtils.defaultIfBlank("", (String) null));
        show(StringUtils.defaultIfBlank("x", "NULL"));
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

The final line is an additional experiment. Changing `StringUtils.defaultIfBlank("", "NULL")` to `StringUtils.defaultIfBlank("x", "NULL")` gives `x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.removeAll with contrasting Java inputs](/blog/java-api-stringutils-removeall/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`StringUtils.defaultIfBlank("", "NULL")` returns `"NULL"` of length 4. Compare `StringUtils.defaultIfBlank("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.defaultIfBlank` on your own data, which input would need a different downstream action from the case returning `NULL`?
