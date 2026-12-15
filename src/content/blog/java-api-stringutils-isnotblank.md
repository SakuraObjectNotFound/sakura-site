---
title: "Testing StringUtils.isNotBlank with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.isNotBlank(\"\") returns false and StringUtils.isNotBlank(\"a\") returns true. The zero-length string gets a speaking part."
pubDate: 2026-02-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.isNotBlank(\"\") 得到 false，StringUtils.isNotBlank(\"a\") 得到 true。长度为零的字符串也有戏份。"
---

`StringUtils.isNotBlank("")` yields `false` and `StringUtils.isNotBlank("a")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isNotBlank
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
        show(StringUtils.isNotBlank(""));
        show(StringUtils.isNotBlank("a"));
        show(StringUtils.isNotBlank("  foo  "));
        show(StringUtils.isNotBlank("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[true]
```

The final line is an additional experiment. Changing `StringUtils.isNotBlank("")` to `StringUtils.isNotBlank("x")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.stripStart with contrasting Java inputs](/blog/java-api-stringutils-stripstart/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

As an `if` condition, `StringUtils.isNotBlank("é")` takes the branch and `StringUtils.isNotBlank("")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isNotBlank` on your own data, which input would need a different downstream action from the case returning `false`?
