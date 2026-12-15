---
title: "Testing StringUtils.isAlpha with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.isAlpha(\"\") returns false and StringUtils.isAlpha(\"A\") returns true. Nothing between the quotes. Plenty to test."
pubDate: 2026-06-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAlpha(\"\") 得到 false，StringUtils.isAlpha(\"A\") 得到 true。引号里空空如也，测试倒是有了看头。"
---

`StringUtils.isAlpha("")` yields `false` and `StringUtils.isAlpha("A")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAlpha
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
        show(StringUtils.isAlpha(""));
        show(StringUtils.isAlpha("A"));
        show(StringUtils.isAlpha("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isAlpha("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[true]
```

The final line is an additional experiment. Changing `StringUtils.isAlpha("")` to `StringUtils.isAlpha("x")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNotEmpty with contrasting Java inputs](/blog/java-api-stringutils-isnotempty/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

As an `if` condition, `StringUtils.isAlpha("é")` takes the branch and `StringUtils.isAlpha("")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isAlpha` on your own data, which input would need a different downstream action from the case returning `false`?
