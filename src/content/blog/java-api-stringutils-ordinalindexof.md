---
title: "Testing StringUtils.ordinalIndexOf with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, StringUtils.ordinalIndexOf(\"\", \"\", 2) returns 0 and StringUtils.ordinalIndexOf(\"\", \"\", 0) returns -1."
pubDate: 2026-02-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.ordinalIndexOf(\"\", \"\", 2) 得到 0，StringUtils.ordinalIndexOf(\"\", \"\", 0) 得到 -1。"
---

`StringUtils.ordinalIndexOf("", "", 2)` yields `0` and `StringUtils.ordinalIndexOf("", "", 0)` yields `-1`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.ordinalIndexOf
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
        show(StringUtils.ordinalIndexOf("", "", 2));
        show(StringUtils.ordinalIndexOf("", "", 0));
        show(StringUtils.ordinalIndexOf("aaaaaa", "aa", 1));
        show(StringUtils.ordinalIndexOf("x", "", 2));
    }
}
```

## Read the return values line by line

```text
[0]
[-1]
[0]
[0]
```

The final line is an additional experiment. Changing `StringUtils.ordinalIndexOf("", "", 2)` to `StringUtils.ordinalIndexOf("x", "", 2)` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNotBlank with contrasting Java inputs](/blog/java-api-stringutils-isnotblank/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

I checked the objects passed to `show`. `StringUtils.ordinalIndexOf("", "", 2)` supplied `0` (`Integer`) and `StringUtils.ordinalIndexOf("", " ", 2)` supplied `-1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.ordinalIndexOf` on your own data, which input would need a different downstream action from the case returning `0`?
