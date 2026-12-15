---
title: "Testing StringUtils.firstNonEmpty with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.firstNonEmpty(\"abc\") returns abc and StringUtils.firstNonEmpty(null, \"a\") returns a. Curious about null? Give this helper two chances to explain."
pubDate: 2026-07-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.firstNonEmpty(\"abc\") 得到 abc，StringUtils.firstNonEmpty(null, \"a\") 得到 a。看到 null 就绕道？工具类倒可以先试两次。"
---

`StringUtils.firstNonEmpty("abc")` yields `abc` and `StringUtils.firstNonEmpty(null, "a")` yields `a`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.firstNonEmpty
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
        show(StringUtils.firstNonEmpty("abc"));
        show(StringUtils.firstNonEmpty(null, "a"));
        show(StringUtils.firstNonEmpty(null, "zz"));
        show(StringUtils.firstNonEmpty("abca"));
    }
}
```

## Read the return values line by line

```text
[abc]
[a]
[zz]
[abca]
```

The final line is an additional experiment. Changing `StringUtils.firstNonEmpty("abc")` to `StringUtils.firstNonEmpty("abca")` gives `abca`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.wrapIfMissing with contrasting Java inputs](/blog/java-api-stringutils-wrapifmissing/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`StringUtils.firstNonEmpty(null, "a")` returns `"a"` of length 1. Compare `StringUtils.firstNonEmpty(null, " ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.firstNonEmpty` on your own data, which input would need a different downstream action from the case returning `abc`?
