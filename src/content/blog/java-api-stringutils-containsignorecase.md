---
title: "Testing StringUtils.containsIgnoreCase with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.containsIgnoreCase(\"\", \"\") returns true and StringUtils.containsIgnoreCase(\"\", \"a\") returns false. Those empty quotes are doing real work."
pubDate: 2026-08-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsIgnoreCase(\"\", \"\") 得到 true，StringUtils.containsIgnoreCase(\"\", \"a\") 得到 false。别把那对空引号当成排版失误。"
---

`StringUtils.containsIgnoreCase("", "")` yields `true` and `StringUtils.containsIgnoreCase("", "a")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.containsIgnoreCase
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
        show(StringUtils.containsIgnoreCase("", ""));
        show(StringUtils.containsIgnoreCase("", "a"));
        show(StringUtils.containsIgnoreCase("a", "ABC"));
        show(StringUtils.containsIgnoreCase("x", ""));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[false]
[true]
```

The final line is an additional experiment. Changing `StringUtils.containsIgnoreCase("", "")` to `StringUtils.containsIgnoreCase("x", "")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.stripAccents with contrasting Java inputs](/blog/java-api-stringutils-stripaccents/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

As an `if` condition, `StringUtils.containsIgnoreCase("", "")` takes the branch and `StringUtils.containsIgnoreCase("", " ")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.containsIgnoreCase` on your own data, which input would need a different downstream action from the case returning `true`?
