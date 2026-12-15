---
title: "Testing StringUtils.containsWhitespace with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, StringUtils.containsWhitespace(\"\") returns false and StringUtils.containsWhitespace(\" \") returns true."
pubDate: 2026-04-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsWhitespace(\"\") 得到 false，StringUtils.containsWhitespace(\" \") 得到 true。"
---

`StringUtils.containsWhitespace("")` yields `false` and `StringUtils.containsWhitespace(" ")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.containsWhitespace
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
        show(StringUtils.containsWhitespace(""));
        show(StringUtils.containsWhitespace(" "));
        show(StringUtils.containsWhitespace("a\t"));
        show(StringUtils.containsWhitespace("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[false]
```

The final line is an additional experiment. Changing `StringUtils.containsWhitespace("")` to `StringUtils.containsWhitespace("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.overlay with contrasting Java inputs](/blog/java-api-stringutils-overlay/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

As an `if` condition, `StringUtils.containsWhitespace("a\t")` takes the branch and `StringUtils.containsWhitespace("a")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.containsWhitespace` on your own data, which input would need a different downstream action from the case returning `false`?
