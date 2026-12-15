---
title: "Testing StringUtils.removeIgnoreCase with contrasting Java inputs"
description: "A boundary case hiding between two quotation marks. In Apache Commons Lang 3.17.0, StringUtils.removeIgnoreCase(\"a\", \"\") returns a and StringUtils.removeIgnoreCase(\"queued\", \"zZ\") returns queued."
pubDate: 2026-11-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.removeIgnoreCase(\"a\", \"\") 得到 a，StringUtils.removeIgnoreCase(\"queued\", \"zZ\") 得到 queued。"
---

`StringUtils.removeIgnoreCase("a", "")` yields `a` and `StringUtils.removeIgnoreCase("queued", "zZ")` yields `queued`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.removeIgnoreCase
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
        show(StringUtils.removeIgnoreCase("a", ""));
        show(StringUtils.removeIgnoreCase("queued", "zZ"));
        show(StringUtils.removeIgnoreCase("queued", "ue"));
        show(StringUtils.removeIgnoreCase("ax", ""));
    }
}
```

## Read the return values line by line

```text
[a]
[queued]
[qd]
[ax]
```

The final line is an additional experiment. Changing `StringUtils.removeIgnoreCase("a", "")` to `StringUtils.removeIgnoreCase("ax", "")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNumericSpace with contrasting Java inputs](/blog/java-api-stringutils-isnumericspace/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`StringUtils.removeIgnoreCase("a", "")` returns `"a"` of length 1. Compare `StringUtils.removeIgnoreCase("a", "a")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.removeIgnoreCase` on your own data, which input would need a different downstream action from the case returning `a`?
