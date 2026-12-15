---
title: "Testing StringUtils.lastIndexOfIgnoreCase with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.lastIndexOfIgnoreCase(\"\", \"\") returns 0 and StringUtils.lastIndexOfIgnoreCase(\"\", \"a\") returns -1. An empty string walks in. Does the method name explain what follows?"
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.lastIndexOfIgnoreCase(\"\", \"\") 得到 0，StringUtils.lastIndexOfIgnoreCase(\"\", \"a\") 得到 -1。空字符串往这一站，方法名够解释吗？"
---

`StringUtils.lastIndexOfIgnoreCase("", "")` yields `0` and `StringUtils.lastIndexOfIgnoreCase("", "a")` yields `-1`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.lastIndexOfIgnoreCase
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
        show(StringUtils.lastIndexOfIgnoreCase("", ""));
        show(StringUtils.lastIndexOfIgnoreCase("", "a"));
        show(StringUtils.lastIndexOfIgnoreCase("aab", "AAB"));
        show(StringUtils.lastIndexOfIgnoreCase("x", ""));
    }
}
```

## Read the return values line by line

```text
[0]
[-1]
[0]
[1]
```

The final line is an additional experiment. Changing `StringUtils.lastIndexOfIgnoreCase("", "")` to `StringUtils.lastIndexOfIgnoreCase("x", "")` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.substringBetween with contrasting Java inputs](/blog/java-api-stringutils-substringbetween/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I checked the objects passed to `show`. `StringUtils.lastIndexOfIgnoreCase("", "")` supplied `0` (`Integer`) and `StringUtils.lastIndexOfIgnoreCase(" ", "")` supplied `1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.lastIndexOfIgnoreCase` on your own data, which input would need a different downstream action from the case returning `0`?
