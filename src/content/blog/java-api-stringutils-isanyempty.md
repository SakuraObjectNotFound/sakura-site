---
title: "Testing StringUtils.isAnyEmpty with contrasting Java inputs"
description: "Nothing between the quotes. Plenty to test. In Apache Commons Lang 3.17.0, StringUtils.isAnyEmpty(\"bob\", \"\") returns true and StringUtils.isAnyEmpty(\" \", \"bar\") returns false."
pubDate: 2026-05-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "引号里空空如也，测试倒是有了看头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAnyEmpty(\"bob\", \"\") 得到 true，StringUtils.isAnyEmpty(\" \", \"bar\") 得到 false。"
---

`StringUtils.isAnyEmpty("bob", "")` yields `true` and `StringUtils.isAnyEmpty(" ", "bar")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAnyEmpty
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
        show(StringUtils.isAnyEmpty("bob", ""));
        show(StringUtils.isAnyEmpty(" ", "bar"));
        show(StringUtils.isAnyEmpty("  bob  ", null));
        show(StringUtils.isAnyEmpty("bobx", ""));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
[true]
```

The final line is an additional experiment. Changing `StringUtils.isAnyEmpty("bob", "")` to `StringUtils.isAnyEmpty("bobx", "")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.center with contrasting Java inputs](/blog/java-api-stringutils-center/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

As an `if` condition, `StringUtils.isAnyEmpty("bob", "")` takes the branch and `StringUtils.isAnyEmpty("bob", " ")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isAnyEmpty` on your own data, which input would need a different downstream action from the case returning `true`?
