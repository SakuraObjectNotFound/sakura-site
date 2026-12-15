---
title: "Testing StringUtils.substringAfterLast with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.substringAfterLast(\"abc\", \"a\") returns bc and StringUtils.substringAfterLast(\"\", 0) returns \"\". The zero-length string gets a speaking part."
pubDate: 2026-10-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringAfterLast(\"abc\", \"a\") 得到 bc，StringUtils.substringAfterLast(\"\", 0) 得到 \"\"。长度为零的字符串也有戏份。"
---

`StringUtils.substringAfterLast("abc", "a")` yields `bc` and `StringUtils.substringAfterLast("", 0)` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.substringAfterLast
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
        show(StringUtils.substringAfterLast("abc", "a"));
        show(StringUtils.substringAfterLast("", 0));
        show(StringUtils.substringAfterLast(null, 0));
        show(StringUtils.substringAfterLast("abca", "a"));
    }
}
```

## Read the return values line by line

```text
[bc]
[]
[null]
[]
```

The final line is an additional experiment. Changing `StringUtils.substringAfterLast("abc", "a")` to `StringUtils.substringAfterLast("abca", "a")` gives `""`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNumeric with contrasting Java inputs](/blog/java-api-stringutils-isnumeric/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.substringAfterLast("abc", "a")` returns `"bc"` of length 2. Compare `StringUtils.substringAfterLast("abc", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.substringAfterLast` on your own data, which input would need a different downstream action from the case returning `bc`?
