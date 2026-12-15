---
title: "Testing StringUtils.replaceOnceIgnoreCase with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.replaceOnceIgnoreCase(\"FOO\", \"F\", null) returns FOO and StringUtils.replaceOnceIgnoreCase(\"foofoofoo\", \"foo\", \"\") returns foofoo. Save a seat for null at the test table."
pubDate: 2026-02-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceOnceIgnoreCase(\"FOO\", \"F\", null) 得到 FOO，StringUtils.replaceOnceIgnoreCase(\"foofoofoo\", \"foo\", \"\") 得到 foofoo。null 也来参加测试了，给它留个座。"
---

`StringUtils.replaceOnceIgnoreCase("FOO", "F", null)` yields `FOO` and `StringUtils.replaceOnceIgnoreCase("foofoofoo", "foo", "")` yields `foofoo`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceOnceIgnoreCase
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
        show(StringUtils.replaceOnceIgnoreCase("FOO", "F", null));
        show(StringUtils.replaceOnceIgnoreCase("foofoofoo", "foo", ""));
        show(StringUtils.replaceOnceIgnoreCase("FoOFoofoo", "foo", ""));
        show(StringUtils.replaceOnceIgnoreCase("FOOx", "F", null));
    }
}
```

## Read the return values line by line

```text
[FOO]
[foofoo]
[Foofoo]
[FOOx]
```

The final line is an additional experiment. Changing `StringUtils.replaceOnceIgnoreCase("FOO", "F", null)` to `StringUtils.replaceOnceIgnoreCase("FOOx", "F", null)` gives `FOOx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAllUpperCase with contrasting Java inputs](/blog/java-api-stringutils-isalluppercase/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`StringUtils.replaceOnceIgnoreCase("FOO", "F", null)` returns `"FOO"` of length 3. Compare `StringUtils.replaceOnceIgnoreCase("", "F", null)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.replaceOnceIgnoreCase` on your own data, which input would need a different downstream action from the case returning `FOO`?
