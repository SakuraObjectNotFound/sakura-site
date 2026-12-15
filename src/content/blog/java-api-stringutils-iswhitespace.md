---
title: "Testing StringUtils.isWhitespace with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, StringUtils.isWhitespace(\"\") returns true and StringUtils.isWhitespace(\"a\") returns false."
pubDate: 2026-06-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isWhitespace(\"\") 得到 true，StringUtils.isWhitespace(\"a\") 得到 false。"
---

`StringUtils.isWhitespace("")` yields `true` and `StringUtils.isWhitespace("a")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isWhitespace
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
        show(StringUtils.isWhitespace(""));
        show(StringUtils.isWhitespace("a"));
        show(StringUtils.isWhitespace(" a "));
        show(StringUtils.isWhitespace("x"));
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

The final line is an additional experiment. Changing `StringUtils.isWhitespace("")` to `StringUtils.isWhitespace("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.defaultIfEmpty with contrasting Java inputs](/blog/java-api-stringutils-defaultifempty/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

As an `if` condition, `StringUtils.isWhitespace("")` takes the branch and `StringUtils.isWhitespace("é")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isWhitespace` on your own data, which input would need a different downstream action from the case returning `true`?
