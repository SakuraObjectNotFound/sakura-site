---
title: "Testing StringUtils.substringBetween with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, StringUtils.substringBetween(\"abca\", \"a\") returns bc and StringUtils.substringBetween(\"\", \"\") returns \"\"."
pubDate: 2026-10-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringBetween(\"abca\", \"a\") 得到 bc，StringUtils.substringBetween(\"\", \"\") 得到 \"\"。"
---

`StringUtils.substringBetween("abca", "a")` yields `bc` and `StringUtils.substringBetween("", "")` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.substringBetween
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
        show(StringUtils.substringBetween("abca", "a"));
        show(StringUtils.substringBetween("", ""));
        show(StringUtils.substringBetween("", "abc"));
        show(StringUtils.substringBetween("abcaa", "a"));
    }
}
```

## Read the return values line by line

```text
[bc]
[]
[null]
[bc]
```

The final line is an additional experiment. Changing `StringUtils.substringBetween("abca", "a")` to `StringUtils.substringBetween("abcaa", "a")` gives `bc`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceAll with contrasting Java inputs](/blog/java-api-stringutils-replaceall/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.substringBetween("abca", "a")` returns `"bc"` of length 2. Compare `StringUtils.substringBetween("abca", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.substringBetween` on your own data, which input would need a different downstream action from the case returning `bc`?
