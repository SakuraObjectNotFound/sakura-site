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

Archive date 2026-06-25. First published on 2026-12-12.

Start with two calls. `StringEscapeUtils.unescapeHtml3("Hello&;World")` yields `Hello&;World` and `StringEscapeUtils.unescapeHtml3("Hello&#;World")` yields `Hello&#;World`. Keep the pair together when checking a library upgrade.

## Run StringEscapeUtils.unescapeHtml3
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeHtml3("Hello&;World")` to `StringEscapeUtils.unescapeHtml3("Hello&;Worldx")` gives `Hello&;Worldx`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.unescapeCsv with contrasting Java inputs](/blog/java-api-stringescapeutils-unescapecsv/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
Escaping depends on the format that consumes the text next. Pair the writer with a reader for the same format, then handle any later format boundary separately.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `Hello&;World`?
