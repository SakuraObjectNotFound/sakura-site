---
title: "Testing StringUtils.remove with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, StringUtils.remove(\"a\", \"\") returns a and StringUtils.remove(\"queued\", 'z') returns queued."
pubDate: 2026-05-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.remove(\"a\", \"\") 得到 a，StringUtils.remove(\"queued\", 'z') 得到 queued。"
---

`StringUtils.remove("a", "")` yields `a` and `StringUtils.remove("queued", 'z')` yields `queued`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.remove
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
        show(StringUtils.remove("a", ""));
        show(StringUtils.remove("queued", 'z'));
        show(StringUtils.remove("queued", 'u'));
        show(StringUtils.remove("ax", ""));
    }
}
```

## Read the return values line by line

```text
[a]
[queued]
[qeed]
[ax]
```

The final line is an additional experiment. Changing `StringUtils.remove("a", "")` to `StringUtils.remove("ax", "")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNoneBlank with contrasting Java inputs](/blog/java-api-stringutils-isnoneblank/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`StringUtils.remove("a", "")` returns `"a"` of length 1. Compare `StringUtils.remove("a", "a")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.remove` on your own data, which input would need a different downstream action from the case returning `a`?
