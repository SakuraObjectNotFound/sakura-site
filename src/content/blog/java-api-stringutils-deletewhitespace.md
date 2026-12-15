---
title: "Testing StringUtils.deleteWhitespace with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.deleteWhitespace(\"\") returns \"\" and StringUtils.deleteWhitespace(null) returns null. Curious about null? Give this helper two chances to explain."
pubDate: 2026-08-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.deleteWhitespace(\"\") 得到 \"\"，StringUtils.deleteWhitespace(null) 得到 null。看到 null 就绕道？工具类倒可以先试两次。"
---

`StringUtils.deleteWhitespace("")` yields `""` and `StringUtils.deleteWhitespace(null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.deleteWhitespace
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.deleteWhitespace(""));
        show(StringUtils.deleteWhitespace(null));
        show(StringUtils.deleteWhitespace("x"));
    }
}
```

## Read the return values line by line

```text
[]
[null]
[x]
```

The final line is an additional experiment. Changing `StringUtils.deleteWhitespace("")` to `StringUtils.deleteWhitespace("x")` gives `x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAlphaSpace with contrasting Java inputs](/blog/java-api-stringutils-isalphaspace/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringUtils.deleteWhitespace("x")` returns `"x"` of length 1. Compare `StringUtils.deleteWhitespace(" ")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.deleteWhitespace` on your own data, which input would need a different downstream action from the case returning `""`?
