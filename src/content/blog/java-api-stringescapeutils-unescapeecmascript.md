---
title: "Testing StringEscapeUtils.unescapeEcmaScript with contrasting Java inputs"
description: "Trace StringEscapeUtils.unescapeEcmaScript in Apache Commons Text 1.13.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 StringEscapeUtils.unescapeEcmaScript 解开脚本字符串里的转义。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-02-19. First published on 2026-12-12.

Start with two calls. `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` yields `8lvc1u+6B#-I` and `StringEscapeUtils.unescapeEcmaScript(null)` yields `null`. Keep the pair together when checking a library upgrade.

## Run StringEscapeUtils.unescapeEcmaScript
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-I")` to `StringEscapeUtils.unescapeEcmaScript("8lvc1u+6B#-Ix")` gives `8lvc1u+6B#-Ix`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.escapeHtml3 with contrasting Java inputs](/blog/java-api-stringescapeutils-escapehtml3/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
Escaping depends on the format that consumes the text next. Pair the writer with a reader for the same format, then handle any later format boundary separately.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `8lvc1u+6B#-I`?
