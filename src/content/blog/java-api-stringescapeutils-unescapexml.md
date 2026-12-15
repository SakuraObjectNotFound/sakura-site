---
title: "Testing StringEscapeUtils.unescapeXml with contrasting Java inputs"
description: "A two-minute interview for a Java helper. In Apache Commons Text 1.13.0, StringEscapeUtils.unescapeXml(\"&#144308;\") returns 𣎴 and StringEscapeUtils.unescapeXml(\"a b c &#144308;\") returns a b c 𣎴."
pubDate: 2026-10-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "给这位工具类同事做个两分钟面试。用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.unescapeXml(\"&#144308;\") 得到 𣎴，StringEscapeUtils.unescapeXml(\"a b c &#144308;\") 得到 a b c 𣎴。"
---

`StringEscapeUtils.unescapeXml("&#144308;")` yields `𣎴` and `StringEscapeUtils.unescapeXml("a b c &#144308;")` yields `a b c 𣎴`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringEscapeUtils.unescapeXml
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
        show(StringEscapeUtils.unescapeXml("&#144308;"));
        show(StringEscapeUtils.unescapeXml("a b c &#144308;"));
        show(StringEscapeUtils.unescapeXml("&#144308;x"));
    }
}
```

## Read the return values line by line

```text
[𣎴]
[a b c 𣎴]
[𣎴x]
```

The final line is an additional experiment. Changing `StringEscapeUtils.unescapeXml("&#144308;")` to `StringEscapeUtils.unescapeXml("&#144308;x")` gives `𣎴x`.

## Sources and further reading
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringEscapeUtils.unescapeJson with contrasting Java inputs](/blog/java-api-stringescapeutils-unescapejson/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringEscapeUtils.unescapeXml("&#144308;")` returns `"𣎴"` of length 2. Compare `StringEscapeUtils.unescapeXml("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringEscapeUtils.unescapeXml` on your own data, which input would need a different downstream action from the case returning `𣎴`?
