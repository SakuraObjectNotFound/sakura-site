---
title: "Testing StringUtils.isMixedCase with contrasting Java inputs"
description: "Take a family photo for the next library upgrade. In Apache Commons Lang 3.17.0, StringUtils.isMixedCase(\"/\") returns false and StringUtils.isMixedCase(\"aBc\") returns true."
pubDate: 2026-09-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "给旧代码留张合影，升级后照着认人。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isMixedCase(\"/\") 得到 false，StringUtils.isMixedCase(\"aBc\") 得到 true。"
---

`StringUtils.isMixedCase("/")` yields `false` and `StringUtils.isMixedCase("aBc")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isMixedCase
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
        show(StringUtils.isMixedCase("/"));
        show(StringUtils.isMixedCase("aBc"));
        show(StringUtils.isMixedCase("aBc "));
        show(StringUtils.isMixedCase("/x"));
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

The final line is an additional experiment. Changing `StringUtils.isMixedCase("/")` to `StringUtils.isMixedCase("/x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.repeat with contrasting Java inputs](/blog/java-api-stringutils-repeat/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

As an `if` condition, `StringUtils.isMixedCase("aBc")` takes the branch and `StringUtils.isMixedCase("a")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isMixedCase` on your own data, which input would need a different downstream action from the case returning `false`?
