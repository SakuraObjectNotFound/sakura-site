---
title: "Testing StringUtils.capitalize with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.capitalize(\"x\") returns X and StringUtils.capitalize(\"cAt\") returns CAt. Keep this cheat sheet handy for upgrade day."
pubDate: 2026-09-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.capitalize(\"x\") 得到 X，StringUtils.capitalize(\"cAt\") 得到 CAt。升级那天，把这份小抄翻出来。"
---

`StringUtils.capitalize("x")` yields `X` and `StringUtils.capitalize("cAt")` yields `CAt`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.capitalize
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
        show(StringUtils.capitalize("x"));
        show(StringUtils.capitalize("cAt"));
        show(StringUtils.capitalize("cat"));
        show(StringUtils.capitalize("xx"));
    }
}
```

## Read the return values line by line

```text
[X]
[CAt]
[Cat]
[Xx]
```

The final line is an additional experiment. Changing `StringUtils.capitalize("x")` to `StringUtils.capitalize("xx")` gives `Xx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAllLowerCase with contrasting Java inputs](/blog/java-api-stringutils-isalllowercase/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`StringUtils.capitalize("x")` returns `"X"` of length 1. Compare `StringUtils.capitalize("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.capitalize` on your own data, which input would need a different downstream action from the case returning `X`?
