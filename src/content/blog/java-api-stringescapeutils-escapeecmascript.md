---
title: "Testing StringEscapeUtils.escapeEcmaScript with contrasting Java inputs"
description: "Trace StringEscapeUtils.escapeEcmaScript in Apache Commons Text 1.13.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.escapeEcmaScript 为脚本字符串转义字符。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-11-13. First published on 2026-12-12.

Start with two calls. `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` yields `He didn\'t say, \"stop!\"` and `StringEscapeUtils.escapeEcmaScript(null)` yields `null`. Keep the pair together when checking a library upgrade.

## Run StringEscapeUtils.escapeEcmaScript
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
        show(StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\""));
        show(StringEscapeUtils.escapeEcmaScript(null));
        show(StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"x"));
    }
}
```

## Read the return values line by line

```text
[He didn\'t say, \"stop!\"]
[null]
[He didn\'t say, \"stop!\"x]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"")` to `StringEscapeUtils.escapeEcmaScript("He didn't say, \"stop!\"x")` gives `He didn\'t say, \"stop!\"x`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.unescapeXml with contrasting Java inputs](/blog/java-api-stringescapeutils-unescapexml/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
Escaping depends on the format that consumes the text next. Pair the writer with a reader for the same format, then handle any later format boundary separately.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `He didn\'t say, \"stop!\"`?
