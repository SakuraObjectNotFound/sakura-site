---
title: "Testing StringUtils.trim with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.trim(\"\") returns \"\" and StringUtils.trim(null) returns null. One guest arrived without quotation marks. Meet null."
pubDate: 2026-05-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.trim(\"\") 得到 \"\"，StringUtils.trim(null) 得到 null。测试数据来了位连引号都不带的客人，null。"
---

`StringUtils.trim("")` yields `""` and `StringUtils.trim(null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.trim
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
        show(StringUtils.trim(""));
        show(StringUtils.trim(null));
        show(StringUtils.trim("x"));
    }
}
```

## Read the return values line by line

```text
[]
[null]
[x]
```

The final line is an additional experiment. Changing `StringUtils.trim("")` to `StringUtils.trim("x")` gives `x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.newStringUsAscii with contrasting Java inputs](/blog/java-api-stringutils-newstringusascii/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`StringUtils.trim("x")` returns `"x"` of length 1. Compare `StringUtils.trim(" ")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.trim` on your own data, which input would need a different downstream action from the case returning `""`?
