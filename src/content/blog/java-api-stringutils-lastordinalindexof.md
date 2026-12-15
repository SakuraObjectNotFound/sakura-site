---
title: "Testing StringUtils.lastOrdinalIndexOf with contrasting Java inputs"
description: "One guest arrived without quotation marks. Meet null. In Apache Commons Lang 3.17.0, StringUtils.lastOrdinalIndexOf(\"\", \"\", 42) returns 0 and StringUtils.lastOrdinalIndexOf(null, \"*\", 42) returns -1."
pubDate: 2026-04-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，StringUtils.lastOrdinalIndexOf(\"\", \"\", 42) 得到 0，StringUtils.lastOrdinalIndexOf(null, \"*\", 42) 得到 -1。"
---

`StringUtils.lastOrdinalIndexOf("", "", 42)` yields `0` and `StringUtils.lastOrdinalIndexOf(null, "*", 42)` yields `-1`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.lastOrdinalIndexOf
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
        show(StringUtils.lastOrdinalIndexOf("", "", 42));
        show(StringUtils.lastOrdinalIndexOf(null, "*", 42));
        show(StringUtils.lastOrdinalIndexOf("aabaabaa", "", 2));
        show(StringUtils.lastOrdinalIndexOf("x", "", 42));
    }
}
```

## Read the return values line by line

```text
[0]
[-1]
[8]
[1]
```

The final line is an additional experiment. Changing `StringUtils.lastOrdinalIndexOf("", "", 42)` to `StringUtils.lastOrdinalIndexOf("x", "", 42)` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.containsWhitespace with contrasting Java inputs](/blog/java-api-stringutils-containswhitespace/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I checked the objects passed to `show`. `StringUtils.lastOrdinalIndexOf("", "", 42)` supplied `0` (`Integer`) and `StringUtils.lastOrdinalIndexOf(" ", "", 42)` supplied `1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.lastOrdinalIndexOf` on your own data, which input would need a different downstream action from the case returning `0`?
