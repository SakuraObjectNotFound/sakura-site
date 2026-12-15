---
title: "Testing StringUtils.isAllUpperCase with contrasting Java inputs"
description: "Save a seat for null at the test table. In Apache Commons Lang 3.17.0, StringUtils.isAllUpperCase(null) returns false and StringUtils.isAllUpperCase(\"ABC\") returns true."
pubDate: 2026-02-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "null 也来参加测试了，给它留个座。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAllUpperCase(null) 得到 false，StringUtils.isAllUpperCase(\"ABC\") 得到 true。"
---

`StringUtils.isAllUpperCase(null)` yields `false` and `StringUtils.isAllUpperCase("ABC")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAllUpperCase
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
        show(StringUtils.isAllUpperCase(null));
        show(StringUtils.isAllUpperCase("ABC"));
        show(StringUtils.isAllUpperCase(StringUtils.EMPTY));
        show(StringUtils.isAllUpperCase("ABCa"));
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

The final line is an additional experiment. Changing `StringUtils.isAllUpperCase("ABC")` to `StringUtils.isAllUpperCase("ABCa")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.ordinalIndexOf with contrasting Java inputs](/blog/java-api-stringutils-ordinalindexof/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

As an `if` condition, `StringUtils.isAllUpperCase("ABC")` takes the branch and `StringUtils.isAllUpperCase("Aa")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isAllUpperCase` on your own data, which input would need a different downstream action from the case returning `false`?
