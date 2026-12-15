---
title: "Testing StringEscapeUtils.unescapeHtml4 with contrasting Java inputs"
description: "Different outfits on the input. Can you recognise the results? In Apache Commons Text 1.13.0, StringEscapeUtils.unescapeHtml4(\"&zzzz;\") returns &zzzz; and StringEscapeUtils.unescapeHtml4(\"&Beta;\") returns Β."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "输入换了身衣服，认得出返回值吗？用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeHtml4(\"&zzzz;\") 得到 &zzzz;，StringEscapeUtils.unescapeHtml4(\"&Beta;\") 得到 Β。"
---

`StringEscapeUtils.unescapeHtml4("&zzzz;")` yields `&zzzz;` and `StringEscapeUtils.unescapeHtml4("&Beta;")` yields `Β`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.unescapeHtml4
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
        show(StringEscapeUtils.unescapeHtml4("&zzzz;"));
        show(StringEscapeUtils.unescapeHtml4("&Beta;"));
        show(StringEscapeUtils.unescapeHtml4("& &amp;"));
        show(StringEscapeUtils.unescapeHtml4("&zzzz;x"));
    }
}
```

## Read the return values line by line

```text
[&zzzz;]
[Β]
[& &]
[&zzzz;x]
```

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeHtml4("&zzzz;")` to `StringEscapeUtils.unescapeHtml4("&zzzz;x")` gives `&zzzz;x`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.escapeEcmaScript with contrasting Java inputs](/blog/java-api-stringescapeutils-escapeecmascript/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`StringEscapeUtils.unescapeHtml4("& &amp;")` returns `"& &"` of length 3. Compare `StringEscapeUtils.unescapeHtml4(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.unescapeHtml4` on your own data, which input would need a different downstream action from the case returning `&zzzz;`?
