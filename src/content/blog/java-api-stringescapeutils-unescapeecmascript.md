---
title: "Testing StringEscapeUtils.unescapeEcmaScript with contrasting Java inputs"
description: "Spot the null. Is it coming or going? In Apache Commons Text 1.13.0, StringEscapeUtils.unescapeEcmaScript(\"8lvc1u+6B#-I\") returns 8lvc1u+6B#-I and StringEscapeUtils.unescapeEcmaScript(null) returns null."
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeEcmaScript(\"8lvc1u+6B#-I\") 得到 8lvc1u+6B#-I，StringEscapeUtils.unescapeEcmaScript(null) 得到 null。"
---

`StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` yields `8lvc1u+6B#-I` and `StringEscapeUtils.unescapeEcmaScript(null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.unescapeEcmaScript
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
        show(StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I"));
        show(StringEscapeUtils.unescapeEcmaScript(null));
        show(StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-Ix"));
    }
}
```

## Read the return values line by line

```text
[8lvc1u+6B#-I]
[null]
[8lvc1u+6B#-Ix]
```

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` to `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-Ix")` gives `8lvc1u+6B#-Ix`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.escapeHtml3 with contrasting Java inputs](/blog/java-api-stringescapeutils-escapehtml3/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` returns `"8lvc1u+6B#-I"` of length 12. Compare `StringEscapeUtils.unescapeEcmaScript("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.unescapeEcmaScript` on your own data, which input would need a different downstream action from the case returning `8lvc1u+6B#-I`?
