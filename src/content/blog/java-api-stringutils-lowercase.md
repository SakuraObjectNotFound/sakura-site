---
title: "Testing StringUtils.lowerCase with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, StringUtils.lowerCase(\"fOo test THING\") returns foo test thing and StringUtils.lowerCase(\"\") returns \"\"."
pubDate: 2026-07-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.lowerCase(\"fOo test THING\") 得到 foo test thing，StringUtils.lowerCase(\"\") 得到 \"\"。"
---

`StringUtils.lowerCase("fOo test THING")` yields `foo test thing` and `StringUtils.lowerCase("")` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.lowerCase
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
        show(StringUtils.lowerCase("fOo test THING"));
        show(StringUtils.lowerCase(""));
        show(StringUtils.lowerCase(null));
        show(StringUtils.lowerCase("fOo test THINGx"));
    }
}
```

## Read the return values line by line

```text
[foo test thing]
[]
[null]
[foo test thingx]
```

The final line is an additional experiment. Changing `StringUtils.lowerCase("fOo test THING")` to `StringUtils.lowerCase("fOo test THINGx")` gives `foo test thingx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.firstNonEmpty with contrasting Java inputs](/blog/java-api-stringutils-firstnonempty/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`StringUtils.lowerCase("")` returns `""` of length 0. Compare `StringUtils.lowerCase(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.lowerCase` on your own data, which input would need a different downstream action from the case returning `foo test thing`?
