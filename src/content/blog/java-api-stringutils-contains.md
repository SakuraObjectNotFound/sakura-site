---
title: "Testing StringUtils.contains with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.contains(\"\", \"\") returns true and StringUtils.contains(\"\", \"a\") returns false. An empty string walks in. Does the method name explain what follows?"
pubDate: 2026-04-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.contains(\"\", \"\") 得到 true，StringUtils.contains(\"\", \"a\") 得到 false。空字符串往这一站，方法名够解释吗？"
---

`StringUtils.contains("", "")` yields `true` and `StringUtils.contains("", "a")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.contains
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
        show(StringUtils.contains("", ""));
        show(StringUtils.contains("", "a"));
        show(StringUtils.contains("abc", 'c'));
        show(StringUtils.contains("x", ""));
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

The final line is an additional experiment. Changing `StringUtils.contains("", "")` to `StringUtils.contains("x", "")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.getFuzzyDistance with contrasting Java inputs](/blog/java-api-stringutils-getfuzzydistance/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

As an `if` condition, `StringUtils.contains("", "")` takes the branch and `StringUtils.contains("", " ")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.contains` on your own data, which input would need a different downstream action from the case returning `true`?
