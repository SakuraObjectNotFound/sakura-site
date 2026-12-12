---
title: "Testing StringEscapeUtils.escapeHtml3 with contrasting Java inputs"
description: "Trace StringEscapeUtils.escapeHtml3 in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.escapeHtml3 为 HTML 3 内容转义。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringEscapeUtils.escapeHtml3("a")` yields `a` and `StringEscapeUtils.escapeHtml3("<b>a")` yields `&lt;b&gt;a`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.escapeHtml3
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
        show(StringEscapeUtils.escapeHtml3("a"));
        show(StringEscapeUtils.escapeHtml3("<b>a"));
        show(StringEscapeUtils.escapeHtml3(null));
        show(StringEscapeUtils.escapeHtml3("ax"));
    }
}
```

## Read the return values line by line

```text
[a]
[&lt;b&gt;a]
[null]
[ax]
```

The final line is an additional experiment. Changing `StringEscapeUtils.escapeHtml3("a")` to `StringEscapeUtils.escapeHtml3("ax")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`StringEscapeUtils.escapeHtml3("a")` returns `"a"` of length 1. Compare `StringEscapeUtils.escapeHtml3("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.escapeHtml3` on your own data, which input would need a different downstream action from the case returning `a`?
