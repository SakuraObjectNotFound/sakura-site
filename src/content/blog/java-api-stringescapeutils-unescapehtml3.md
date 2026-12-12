---
title: "Testing StringEscapeUtils.unescapeHtml3 with contrasting Java inputs"
description: "Trace StringEscapeUtils.unescapeHtml3 in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.unescapeHtml3 还原 HTML 3 字符实体。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringEscapeUtils.unescapeHtml3("Hello&;World")` yields `Hello&;World` and `StringEscapeUtils.unescapeHtml3("Hello&#;World")` yields `Hello&#;World`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.unescapeHtml3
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
        show(StringEscapeUtils.unescapeHtml3("Hello&;World"));
        show(StringEscapeUtils.unescapeHtml3("Hello&#;World"));
        show(StringEscapeUtils.unescapeHtml3("Hello&# ;World"));
        show(StringEscapeUtils.unescapeHtml3("Hello&;Worldx"));
    }
}
```

## Read the return values line by line

```text
[Hello&;World]
[Hello&#;World]
[Hello&# ;World]
[Hello&;Worldx]
```

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeHtml3("Hello&;World")` to `StringEscapeUtils.unescapeHtml3("Hello&;Worldx")` gives `Hello&;Worldx`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.unescapeCsv with contrasting Java inputs](/blog/java-api-stringescapeutils-unescapecsv/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`StringEscapeUtils.unescapeHtml3("Hello&;World")` returns `"Hello&;World"` of length 12. Compare `StringEscapeUtils.unescapeHtml3("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.unescapeHtml3` on your own data, which input would need a different downstream action from the case returning `Hello&;World`?
