---
title: "Testing StringUtils.isNoneEmpty with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, StringUtils.isNoneEmpty(\"a\", \"\") returns false and StringUtils.isNoneEmpty(\" \", \"bar\") returns true."
pubDate: 2026-01-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isNoneEmpty(\"a\", \"\") 得到 false，StringUtils.isNoneEmpty(\" \", \"bar\") 得到 true。"
---

`StringUtils.isNoneEmpty("a", "")` yields `false` and `StringUtils.isNoneEmpty(" ", "bar")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isNoneEmpty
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
        show(StringUtils.isNoneEmpty("a", ""));
        show(StringUtils.isNoneEmpty(" ", "bar"));
        show(StringUtils.isNoneEmpty("  bob  ", null));
        show(StringUtils.isNoneEmpty("ax", ""));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[false]
```

The final line is an additional experiment. Changing `StringUtils.isNoneEmpty("a", "")` to `StringUtils.isNoneEmpty("ax", "")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.stripEnd with contrasting Java inputs](/blog/java-api-stringutils-stripend/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

As an `if` condition, `StringUtils.isNoneEmpty("a", " ")` takes the branch and `StringUtils.isNoneEmpty("a", "")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isNoneEmpty` on your own data, which input would need a different downstream action from the case returning `false`?
