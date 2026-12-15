---
title: "Testing StringEscapeUtils.escapeCsv with contrasting Java inputs"
description: "In Apache Commons Text 1.13.0, StringEscapeUtils.escapeCsv(\"foo,bar\") returns \"foo,bar\" and StringEscapeUtils.escapeCsv(\"foo.bar\") returns foo.bar. These calls look like twins. Do their results?"
pubDate: 2026-02-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.escapeCsv(\"foo,bar\") 得到 \"foo,bar\"，StringEscapeUtils.escapeCsv(\"foo.bar\") 得到 foo.bar。这两个调用看着像双胞胎，返回值也像吗？"
---

`StringEscapeUtils.escapeCsv("foo,bar")` yields `"foo,bar"` and `StringEscapeUtils.escapeCsv("foo.bar")` yields `foo.bar`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.escapeCsv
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
        show(StringEscapeUtils.escapeCsv("foo,bar"));
        show(StringEscapeUtils.escapeCsv("foo.bar"));
        show(StringEscapeUtils.escapeCsv("foo\"bar"));
        show(StringEscapeUtils.escapeCsv("foo,barx"));
    }
}
```

## Read the return values line by line

```text
["foo,bar"]
[foo.bar]
["foo""bar"]
["foo,barx"]
```

The final line is an additional experiment. Changing `StringEscapeUtils.escapeCsv("foo,bar")` to `StringEscapeUtils.escapeCsv("foo,barx")` gives `"foo,barx"`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.unescapeEcmaScript with contrasting Java inputs](/blog/java-api-stringescapeutils-unescapeecmascript/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`StringEscapeUtils.escapeCsv("foo,bar")` returns `"\"foo,bar\""` of length 9. Compare `StringEscapeUtils.escapeCsv("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.escapeCsv` on your own data, which input would need a different downstream action from the case returning `"foo,bar"`?
