---
title: "Testing StringUtils.reverse with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, StringUtils.reverse(\"backwards\") returns sdrawkcab and StringUtils.reverse(\"\") returns \"\"."
pubDate: 2026-04-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.reverse(\"backwards\") 得到 sdrawkcab，StringUtils.reverse(\"\") 得到 \"\"。"
---

`StringUtils.reverse("backwards")` yields `sdrawkcab` and `StringUtils.reverse("")` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.reverse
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
        show(StringUtils.reverse("backwards"));
        show(StringUtils.reverse(""));
        show(StringUtils.reverse(null));
        show(StringUtils.reverse("backwardsx"));
    }
}
```

## Read the return values line by line

```text
[sdrawkcab]
[]
[null]
[xsdrawkcab]
```

The final line is an additional experiment. Changing `StringUtils.reverse("backwards")` to `StringUtils.reverse("backwardsx")` gives `xsdrawkcab`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.length with contrasting Java inputs](/blog/java-api-stringutils-length/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`StringUtils.reverse("")` returns `""` of length 0. Compare `StringUtils.reverse(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.reverse` on your own data, which input would need a different downstream action from the case returning `sdrawkcab`?
