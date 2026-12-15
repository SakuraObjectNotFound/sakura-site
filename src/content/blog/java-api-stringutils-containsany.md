---
title: "Testing StringUtils.containsAny with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, StringUtils.containsAny(\"\", \"\") returns false and StringUtils.containsAny(\"abc\", \"d\", \"abc\") returns true."
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsAny(\"\", \"\") 得到 false，StringUtils.containsAny(\"abc\", \"d\", \"abc\") 得到 true。"
---

`StringUtils.containsAny("", "")` yields `false` and `StringUtils.containsAny("abc", "d", "abc")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.containsAny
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
        show(StringUtils.containsAny("", ""));
        show(StringUtils.containsAny("abc", "d", "abc"));
        show(StringUtils.containsAny("", (char[]) null));
        show(StringUtils.containsAny("x", ""));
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

The final line is an additional experiment. Changing `StringUtils.containsAny("", "")` to `StringUtils.containsAny("x", "")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAnyEmpty with contrasting Java inputs](/blog/java-api-stringutils-isanyempty/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

As an `if` condition, `StringUtils.containsAny("abc", "d", "abc")` takes the branch and `StringUtils.containsAny("ab", "")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.containsAny` on your own data, which input would need a different downstream action from the case returning `false`?
