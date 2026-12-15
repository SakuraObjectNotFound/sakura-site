---
title: "Testing StringEscapeUtils.escapeJson with contrasting Java inputs"
description: "In Apache Commons Text 1.13.0, StringEscapeUtils.escapeJson(\"He didn't say, \\\"stop!\\\"\") returns He didn't say, \\\"stop!\\\" and StringEscapeUtils.escapeJson(null) returns null. Spot the null. Is it coming or going?"
pubDate: 2026-05-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.escapeJson(\"He didn't say, \\\"stop!\\\"\") 得到 He didn't say, \\\"stop!\\\"，StringEscapeUtils.escapeJson(null) 得到 null。有个 null 混在队伍里，猜猜它站在哪一头。"
---

`StringEscapeUtils.escapeJson("He didn't say, \"stop!\"")` yields `He didn't say, \"stop!\"` and `StringEscapeUtils.escapeJson(null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.escapeJson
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
        show(StringEscapeUtils.escapeJson("He didn't say, \"stop!\""));
        show(StringEscapeUtils.escapeJson(null));
        show(StringEscapeUtils.escapeJson("He didn't say, \"stop!\"x"));
    }
}
```

## Read the return values line by line

```text
[He didn't say, \"stop!\"]
[null]
[He didn't say, \"stop!\"x]
```

The final line is an additional experiment. Changing `StringEscapeUtils.escapeJson("He didn't say, \"stop!\"")` to `StringEscapeUtils.escapeJson("He didn't say, \"stop!\"x")` gives `He didn't say, \"stop!\"x`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.escapeCsv with contrasting Java inputs](/blog/java-api-stringescapeutils-escapecsv/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`StringEscapeUtils.escapeJson("He didn't say, \"stop!\"")` returns `"He didn't say, \\\"stop!\\\""` of length 24. Compare `StringEscapeUtils.escapeJson(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.escapeJson` on your own data, which input would need a different downstream action from the case returning `He didn't say, \"stop!\"`?
