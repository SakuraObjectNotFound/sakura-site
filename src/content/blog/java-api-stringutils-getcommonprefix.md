---
title: "Testing StringUtils.getCommonPrefix with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.getCommonPrefix(\"abc\") returns abc and StringUtils.getCommonPrefix(\"abc\", \"a\") returns a. A two-minute interview for a Java helper."
pubDate: 2026-10-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.getCommonPrefix(\"abc\") 得到 abc，StringUtils.getCommonPrefix(\"abc\", \"a\") 得到 a。给这位工具类同事做个两分钟面试。"
---

`StringUtils.getCommonPrefix("abc")` yields `abc` and `StringUtils.getCommonPrefix("abc", "a")` yields `a`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.getCommonPrefix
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
        show(StringUtils.getCommonPrefix("abc"));
        show(StringUtils.getCommonPrefix("abc", "a"));
        show(StringUtils.getCommonPrefix("ab", "abxyz"));
        show(StringUtils.getCommonPrefix("abca"));
    }
}
```

## Read the return values line by line

```text
[abc]
[a]
[ab]
[abca]
```

The final line is an additional experiment. Changing `StringUtils.getCommonPrefix("abc")` to `StringUtils.getCommonPrefix("abca")` gives `abca`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.rightPad with contrasting Java inputs](/blog/java-api-stringutils-rightpad/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.getCommonPrefix("abc", "a")` returns `"a"` of length 1. Compare `StringUtils.getCommonPrefix("", "a")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.getCommonPrefix` on your own data, which input would need a different downstream action from the case returning `abc`?
