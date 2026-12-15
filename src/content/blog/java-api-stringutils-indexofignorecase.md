---
title: "Testing StringUtils.indexOfIgnoreCase with contrasting Java inputs"
description: "Spot the null. Is it coming or going? In Apache Commons Lang 3.17.0, StringUtils.indexOfIgnoreCase(\"\", \"\") returns 0 and StringUtils.indexOfIgnoreCase(\"\", null) returns -1."
pubDate: 2026-04-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.indexOfIgnoreCase(\"\", \"\") 得到 0，StringUtils.indexOfIgnoreCase(\"\", null) 得到 -1。"
---

`StringUtils.indexOfIgnoreCase("", "")` yields `0` and `StringUtils.indexOfIgnoreCase("", null)` yields `-1`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.indexOfIgnoreCase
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
        show(StringUtils.indexOfIgnoreCase("", ""));
        show(StringUtils.indexOfIgnoreCase("", null));
        show(StringUtils.indexOfIgnoreCase("aab", "AB", 1));
        show(StringUtils.indexOfIgnoreCase("x", ""));
    }
}
```

## Read the return values line by line

```text
[0]
[-1]
[1]
[0]
```

The final line is an additional experiment. Changing `StringUtils.indexOfIgnoreCase("", "")` to `StringUtils.indexOfIgnoreCase("x", "")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.indexOf with contrasting Java inputs](/blog/java-api-stringutils-indexof/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I checked the objects passed to `show`. `StringUtils.indexOfIgnoreCase("", "")` supplied `0` (`Integer`) and `StringUtils.indexOfIgnoreCase("", " ")` supplied `-1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.indexOfIgnoreCase` on your own data, which input would need a different downstream action from the case returning `0`?
