---
title: "Testing StringUtils.isAnyBlank with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, StringUtils.isAnyBlank(\"\", \"bar\") returns true and StringUtils.isAnyBlank(\"foo\", \"bar\") returns false."
pubDate: 2026-03-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAnyBlank(\"\", \"bar\") 得到 true，StringUtils.isAnyBlank(\"foo\", \"bar\") 得到 false。"
---

`StringUtils.isAnyBlank("", "bar")` yields `true` and `StringUtils.isAnyBlank("foo", "bar")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAnyBlank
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
        show(StringUtils.isAnyBlank("", "bar"));
        show(StringUtils.isAnyBlank("foo", "bar"));
        show(StringUtils.isAnyBlank("  bob  ", null));
        show(StringUtils.isAnyBlank("x", "bar"));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
[false]
```

The final line is an additional experiment. Changing `StringUtils.isAnyBlank("", "bar")` to `StringUtils.isAnyBlank("x", "bar")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceOnceIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-replaceonceignorecase/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

As an `if` condition, `StringUtils.isAnyBlank("", "bar")` takes the branch and `StringUtils.isAnyBlank("é", "bar")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isAnyBlank` on your own data, which input would need a different downstream action from the case returning `true`?
