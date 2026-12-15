---
title: "Testing StringUtils.substringAfter with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, StringUtils.substringAfter(\"abc\", \"\") returns abc and StringUtils.substringAfter(\"abc\", \"a\") returns bc."
pubDate: 2026-10-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringAfter(\"abc\", \"\") 得到 abc，StringUtils.substringAfter(\"abc\", \"a\") 得到 bc。"
---

`StringUtils.substringAfter("abc", "")` yields `abc` and `StringUtils.substringAfter("abc", "a")` yields `bc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.substringAfter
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
        show(StringUtils.substringAfter("abc", ""));
        show(StringUtils.substringAfter("abc", "a"));
        show(StringUtils.substringAfter("", 0));
        show(StringUtils.substringAfter("abca", ""));
    }
}
```

## Read the return values line by line

```text
[abc]
[bc]
[]
[abca]
```

The final line is an additional experiment. Changing `StringUtils.substringAfter("abc", "")` to `StringUtils.substringAfter("abca", "")` gives `abca`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replacePattern with contrasting Java inputs](/blog/java-api-stringutils-replacepattern/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.substringAfter("abc", "")` returns `"abc"` of length 3. Compare `StringUtils.substringAfter("abc", " ")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.substringAfter` on your own data, which input would need a different downstream action from the case returning `abc`?
