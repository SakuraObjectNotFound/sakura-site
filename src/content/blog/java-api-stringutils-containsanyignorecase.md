---
title: "Testing StringUtils.containsAnyIgnoreCase with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.containsAnyIgnoreCase(\"\", new String[0]) returns false and StringUtils.containsAnyIgnoreCase(\"abc\", \"d\", \"abc\") returns true. A boundary case hiding between two quotation marks."
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsAnyIgnoreCase(\"\", new String[0]) 得到 false，StringUtils.containsAnyIgnoreCase(\"abc\", \"d\", \"abc\") 得到 true。两枚引号中间，藏着一个值得测的边界。"
---

`StringUtils.containsAnyIgnoreCase("", new String[0])` yields `false` and `StringUtils.containsAnyIgnoreCase("abc", "d", "abc")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.containsAnyIgnoreCase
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
        show(StringUtils.containsAnyIgnoreCase("", new String[0]));
        show(StringUtils.containsAnyIgnoreCase("abc", "d", "abc"));
        show(StringUtils.containsAnyIgnoreCase("hello, goodbye", new String[] { "Hello", "Goodbye" }));
        show(StringUtils.containsAnyIgnoreCase("x", new String[0]));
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

The final line is an additional experiment. Changing `StringUtils.containsAnyIgnoreCase("", new String[0])` to `StringUtils.containsAnyIgnoreCase("x", new String[0])` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.indexOfAnyBut with contrasting Java inputs](/blog/java-api-stringutils-indexofanybut/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

As an `if` condition, `StringUtils.containsAnyIgnoreCase("abc", "d", "abc")` takes the branch and `StringUtils.containsAnyIgnoreCase("", "d", "abc")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.containsAnyIgnoreCase` on your own data, which input would need a different downstream action from the case returning `false`?
