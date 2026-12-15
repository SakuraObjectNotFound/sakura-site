---
title: "Testing StringUtils.substringBeforeLast with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, StringUtils.substringBeforeLast(\"a\", \"\") returns a and StringUtils.substringBeforeLast(\"foo\", \"b\") returns foo."
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.substringBeforeLast(\"a\", \"\") 得到 a，StringUtils.substringBeforeLast(\"foo\", \"b\") 得到 foo。"
---

`StringUtils.substringBeforeLast("a", "")` yields `a` and `StringUtils.substringBeforeLast("foo", "b")` yields `foo`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.substringBeforeLast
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
        show(StringUtils.substringBeforeLast("a", ""));
        show(StringUtils.substringBeforeLast("foo", "b"));
        show(StringUtils.substringBeforeLast("foo", "o"));
        show(StringUtils.substringBeforeLast("ax", ""));
    }
}
```

## Read the return values line by line

```text
[a]
[foo]
[fo]
[ax]
```

The final line is an additional experiment. Changing `StringUtils.substringBeforeLast("a", "")` to `StringUtils.substringBeforeLast("ax", "")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.leftPad with contrasting Java inputs](/blog/java-api-stringutils-leftpad/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.substringBeforeLast("a", "")` returns `"a"` of length 1. Compare `StringUtils.substringBeforeLast("a", "a")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.substringBeforeLast` on your own data, which input would need a different downstream action from the case returning `a`?
