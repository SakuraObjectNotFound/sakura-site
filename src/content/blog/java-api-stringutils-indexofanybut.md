---
title: "Testing StringUtils.indexOfAnyBut with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, StringUtils.indexOfAnyBut(\"\") returns -1 and StringUtils.indexOfAnyBut(\"ab\", \"z\") returns 0."
pubDate: 2026-03-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.indexOfAnyBut(\"\") 得到 -1，StringUtils.indexOfAnyBut(\"ab\", \"z\") 得到 0。"
---

`StringUtils.indexOfAnyBut("")` yields `-1` and `StringUtils.indexOfAnyBut("ab", "z")` yields `0`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.indexOfAnyBut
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
        show(StringUtils.indexOfAnyBut(""));
        show(StringUtils.indexOfAnyBut("ab", "z"));
        show(StringUtils.indexOfAnyBut("", (String) null));
        show(StringUtils.indexOfAnyBut("x"));
    }
}
```

## Read the return values line by line

```text
[-1]
[0]
[-1]
[-1]
```

The final line is an additional experiment. Changing `StringUtils.indexOfAnyBut("")` to `StringUtils.indexOfAnyBut("x")` gives `-1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAnyBlank with contrasting Java inputs](/blog/java-api-stringutils-isanyblank/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I checked the objects passed to `show`. `StringUtils.indexOfAnyBut("ab", "z")` supplied `0` (`Integer`) and `StringUtils.indexOfAnyBut("", "z")` supplied `-1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.indexOfAnyBut` on your own data, which input would need a different downstream action from the case returning `-1`?
