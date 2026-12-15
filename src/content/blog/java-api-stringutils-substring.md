---
title: "Testing StringUtils.substring with contrasting Java inputs"
description: "Different outfits on the input. Can you recognise the results? In Apache Commons Lang 3.17.0, StringUtils.substring(\"abc\", 2) returns c and StringUtils.substring(\"abc\", 0) returns abc."
pubDate: 2026-07-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "输入换了身衣服，认得出返回值吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.substring(\"abc\", 2) 得到 c，StringUtils.substring(\"abc\", 0) 得到 abc。"
---

`StringUtils.substring("abc", 2)` yields `c` and `StringUtils.substring("abc", 0)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.substring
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
        show(StringUtils.substring("abc", 2));
        show(StringUtils.substring("abc", 0));
        show(StringUtils.substring("abc", 1));
        show(StringUtils.substring("abca", 2));
    }
}
```

## Read the return values line by line

```text
[c]
[abc]
[bc]
[ca]
```

The final line is an additional experiment. Changing `StringUtils.substring("abc", 2)` to `StringUtils.substring("abca", 2)` gives `ca`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.containsOnly with contrasting Java inputs](/blog/java-api-stringutils-containsonly/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`StringUtils.substring("abc", 2)` returns `"c"` of length 1. Compare `StringUtils.substring("ab", 2)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.substring` on your own data, which input would need a different downstream action from the case returning `c`?
