---
title: "Testing StringEscapeUtils.escapeEcmaScript with contrasting Java inputs"
description: "Curious about null? Give this helper two chances to explain. In Apache Commons Text 1.13.0, StringEscapeUtils.escapeEcmaScript(\"He didn't say, \\\"stop!\\\"\") returns He didn\\'t say, \\\"stop!\\\" and StringEscapeUtils.escapeEcmaScript(null) returns null."
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "看到 null 就绕道？工具类倒可以先试两次。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.escapeEcmaScript(\"He didn't say, \\\"stop!\\\"\") 得到 He didn\\'t say, \\\"stop!\\\"，StringEscapeUtils.escapeEcmaScript(null) 得到 null。"
---

`StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` yields `He didn\'t say, \"stop!\"` and `StringEscapeUtils.escapeEcmaScript(null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.escapeEcmaScript
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.StringEscapeUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\""));
        show(StringEscapeUtils.escapeEcmaScript(null));
        show(StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"x"));
    }
}
```

## Read the return values line by line

```text
[He didn\'t say, \"stop!\"]
[null]
[He didn\'t say, \"stop!\"x]
```

The final line is an additional experiment. Changing `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` to `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"x")` gives `He didn\'t say, \"stop!\"x`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.unescapeXml with contrasting Java inputs](/blog/java-api-stringescapeutils-unescapexml/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` returns `"He didn\\'t say, \\\"stop!\\\""` of length 25. Compare `StringEscapeUtils.escapeEcmaScript(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.escapeEcmaScript` on your own data, which input would need a different downstream action from the case returning `He didn\'t say, \"stop!\"`?
