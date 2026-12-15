---
title: "Testing StringUtils.defaultString with contrasting Java inputs"
description: "Curious about null? Give this helper two chances to explain. In Apache Commons Lang 3.17.0, StringUtils.defaultString(\"abc\") returns abc and StringUtils.defaultString(null, \"NULL\") returns NULL."
pubDate: 2026-01-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "看到 null 就绕道？工具类倒可以先试两次。用 Apache Commons Lang 3.17.0 试一次，StringUtils.defaultString(\"abc\") 得到 abc，StringUtils.defaultString(null, \"NULL\") 得到 NULL。"
---

`StringUtils.defaultString("abc")` yields `abc` and `StringUtils.defaultString(null, "NULL")` yields `NULL`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.defaultString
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
        show(StringUtils.defaultString("abc"));
        show(StringUtils.defaultString(null, "NULL"));
        show(StringUtils.defaultString(""));
        show(StringUtils.defaultString("abca"));
    }
}
```

## Read the return values line by line

```text
[abc]
[NULL]
[]
[abca]
```

The final line is an additional experiment. Changing `StringUtils.defaultString("abc")` to `StringUtils.defaultString("abca")` gives `abca`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isBlank with contrasting Java inputs](/blog/java-api-stringutils-isblank/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`StringUtils.defaultString("")` returns `""` of length 0. Compare `StringUtils.defaultString(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.defaultString` on your own data, which input would need a different downstream action from the case returning `abc`?
