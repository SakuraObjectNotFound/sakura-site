---
title: "Testing StringEscapeUtils.unescapeHtml4 with contrasting Java inputs"
description: "Trace StringEscapeUtils.unescapeHtml4 in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.unescapeHtml4 还原 HTML 4 实体。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringEscapeUtils.unescapeHtml4("&zzzz;")` yields `&zzzz;` and `StringEscapeUtils.unescapeHtml4("&Beta;")` yields `Β`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.unescapeHtml4
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeHtml4("&zzzz;")` to `StringEscapeUtils.unescapeHtml4("&zzzz;x")` gives `&zzzz;x`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.escapeEcmaScript with contrasting Java inputs](/blog/java-api-stringescapeutils-escapeecmascript/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
Escaping depends on the format that consumes the text next. Pair the writer with a reader for the same format, then handle any later format boundary separately.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `&zzzz;`?
