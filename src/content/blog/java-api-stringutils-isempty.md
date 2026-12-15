---
title: "Testing StringUtils.isEmpty with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, StringUtils.isEmpty(\"\") returns true and StringUtils.isEmpty(\"a\") returns false."
pubDate: 2026-09-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isEmpty(\"\") 得到 true，StringUtils.isEmpty(\"a\") 得到 false。"
---

`StringUtils.isEmpty("")` yields `true` and `StringUtils.isEmpty("a")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isEmpty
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
        show(StringUtils.isEmpty(""));
        show(StringUtils.isEmpty("a"));
        show(StringUtils.isEmpty("  foo  "));
        show(StringUtils.isEmpty("x"));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[false]
[false]
```

The final line is an additional experiment. Changing `StringUtils.isEmpty("")` to `StringUtils.isEmpty("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isMixedCase with contrasting Java inputs](/blog/java-api-stringutils-ismixedcase/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

As an `if` condition, `StringUtils.isEmpty("")` takes the branch and `StringUtils.isEmpty(" ")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isEmpty` on your own data, which input would need a different downstream action from the case returning `true`?
