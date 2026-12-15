---
title: "Testing StringUtils.overlay with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, StringUtils.overlay(\"\", \"zzzz\", 0, 0) returns zzzz and StringUtils.overlay(\"abcdef\", \"\", 4, 2) returns abef."
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.overlay(\"\", \"zzzz\", 0, 0) 得到 zzzz，StringUtils.overlay(\"abcdef\", \"\", 4, 2) 得到 abef。"
---

`StringUtils.overlay("", "zzzz", 0, 0)` yields `zzzz` and `StringUtils.overlay("abcdef", "", 4, 2)` yields `abef`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.overlay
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
        show(StringUtils.overlay("", "zzzz", 0, 0));
        show(StringUtils.overlay("abcdef", "", 4, 2));
        show(StringUtils.overlay("abcdef", "zzzz", 4, 2));
        show(StringUtils.overlay("x", "zzzz", 0, 0));
    }
}
```

## Read the return values line by line

```text
[zzzz]
[abef]
[abzzzzef]
[zzzzx]
```

The final line is an additional experiment. Changing `StringUtils.overlay("", "zzzz", 0, 0)` to `StringUtils.overlay("x", "zzzz", 0, 0)` gives `zzzzx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.reverse with contrasting Java inputs](/blog/java-api-stringutils-reverse/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`StringUtils.overlay("", "zzzz", 0, 0)` returns `"zzzz"` of length 4. Compare `StringUtils.overlay("", "", 0, 0)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.overlay` on your own data, which input would need a different downstream action from the case returning `zzzz`?
