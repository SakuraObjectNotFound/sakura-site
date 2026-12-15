---
title: "Testing StringEscapeUtils.unescapeJson with contrasting Java inputs"
description: "Cover the results and test your muscle memory. In Apache Commons Text 1.13.0, StringEscapeUtils.unescapeJson(\" \") returns \" \" and StringEscapeUtils.unescapeJson(\"a:b\") returns a:b."
pubDate: 2026-08-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "先遮住等号右边，考考肌肉记忆。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeJson(\" \") 得到 \" \"，StringEscapeUtils.unescapeJson(\"a:b\") 得到 a:b。"
---

`StringEscapeUtils.unescapeJson(" ")` yields `" "` and `StringEscapeUtils.unescapeJson("a:b")` yields `a:b`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.unescapeJson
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
        show(StringEscapeUtils.unescapeJson(" "));
        show(StringEscapeUtils.unescapeJson("a:b"));
        show(StringEscapeUtils.unescapeJson(""));
        show(StringEscapeUtils.unescapeJson(" x"));
    }
}
```

## Read the return values line by line

```text
[ ]
[a:b]
[]
[ x]
```

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeJson(" ")` to `StringEscapeUtils.unescapeJson(" x")` gives `" x"`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.unescapeHtml3 with contrasting Java inputs](/blog/java-api-stringescapeutils-unescapehtml3/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringEscapeUtils.unescapeJson("")` returns `""` of length 0. Compare `StringEscapeUtils.unescapeJson("é")`, which returns `"é"` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.unescapeJson` on your own data, which input would need a different downstream action from the case returning `" "`?
