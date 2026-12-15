---
title: "Testing StringUtils.normalizeSpace with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.normalizeSpace(\"  a  \") returns a and StringUtils.normalizeSpace(\"  a  b   c  \") returns a b c. These calls look like twins. Do their results?"
pubDate: 2026-01-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.normalizeSpace(\"  a  \") 得到 a，StringUtils.normalizeSpace(\"  a  b   c  \") 得到 a b c。这两个调用看着像双胞胎，返回值也像吗？"
---

`StringUtils.normalizeSpace("  a  ")` yields `a` and `StringUtils.normalizeSpace("  a  b   c  ")` yields `a b c`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.normalizeSpace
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
        show(StringUtils.normalizeSpace("  a  "));
        show(StringUtils.normalizeSpace("  a  b   c  "));
        show(StringUtils.normalizeSpace(""));
        show(StringUtils.normalizeSpace("  a  x"));
    }
}
```

## Read the return values line by line

```text
[a]
[a b c]
[]
[a x]
```

The final line is an additional experiment. Changing `StringUtils.normalizeSpace("  a  ")` to `StringUtils.normalizeSpace("  a  x")` gives `a x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.chomp with contrasting Java inputs](/blog/java-api-stringutils-chomp/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`StringUtils.normalizeSpace("  a  ")` returns `"a"` of length 1. Compare `StringUtils.normalizeSpace(" ")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.normalizeSpace` on your own data, which input would need a different downstream action from the case returning `a`?
