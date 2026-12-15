---
title: "Testing StringEscapeUtils.unescapeHtml3 with contrasting Java inputs"
description: "In Apache Commons Text 1.13.0, StringEscapeUtils.unescapeHtml3(\"Hello&;World\") returns Hello&;World and StringEscapeUtils.unescapeHtml3(\"Hello&#;World\") returns Hello&#;World. Two inputs finish the story the method name started."
pubDate: 2026-06-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeHtml3(\"Hello&;World\") 得到 Hello&;World，StringEscapeUtils.unescapeHtml3(\"Hello&#;World\") 得到 Hello&#;World。方法名没讲完的故事，让两个输入接着讲。"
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
