---
title: "Testing StringEscapeUtils.unescapeCsv with contrasting Java inputs"
description: "A boundary case hiding between two quotation marks. In Apache Commons Text 1.13.0, StringEscapeUtils.unescapeCsv(\"foo.bar\") returns foo.bar and StringEscapeUtils.unescapeCsv(\"\\\"foo,bar\\\"\") returns foo,bar."
pubDate: 2026-05-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeCsv(\"foo.bar\") 得到 foo.bar，StringEscapeUtils.unescapeCsv(\"\\\"foo,bar\\\"\") 得到 foo,bar。"
---

`StringEscapeUtils.unescapeCsv("foo.bar")` yields `foo.bar` and `StringEscapeUtils.unescapeCsv("\"foo,bar\"")` yields `foo,bar`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.unescapeCsv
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
        show(StringEscapeUtils.unescapeCsv("foo.bar"));
        show(StringEscapeUtils.unescapeCsv("\"foo,bar\""));
        show(StringEscapeUtils.unescapeCsv("\"foo\"\"bar\""));
        show(StringEscapeUtils.unescapeCsv("foo.barx"));
    }
}
```

## Read the return values line by line

```text
[foo.bar]
[foo,bar]
[foo"bar]
[foo.barx]
```

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeCsv("foo.bar")` to `StringEscapeUtils.unescapeCsv("foo.barx")` gives `foo.barx`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.escapeJson with contrasting Java inputs](/blog/java-api-stringescapeutils-escapejson/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`StringEscapeUtils.unescapeCsv("foo.bar")` returns `"foo.bar"` of length 7. Compare `StringEscapeUtils.unescapeCsv("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.unescapeCsv` on your own data, which input would need a different downstream action from the case returning `foo.bar`?
