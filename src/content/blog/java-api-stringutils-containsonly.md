---
title: "Testing StringUtils.containsOnly with contrasting Java inputs"
description: "Curious about null? Give this helper two chances to explain. In Apache Commons Lang 3.17.0, StringUtils.containsOnly(\"\", \"\") returns true and StringUtils.containsOnly(null, \"\") returns false."
pubDate: 2026-07-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "看到 null 就绕道？工具类倒可以先试两次。用 Apache Commons Lang 3.17.0 试一次，StringUtils.containsOnly(\"\", \"\") 得到 true，StringUtils.containsOnly(null, \"\") 得到 false。"
---

`StringUtils.containsOnly("", "")` yields `true` and `StringUtils.containsOnly(null, "")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.containsOnly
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
        show(StringUtils.containsOnly("", ""));
        show(StringUtils.containsOnly(null, ""));
        show(StringUtils.containsOnly(null, (String) null));
        show(StringUtils.containsOnly("x", ""));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[false]
[false]
```

The final line is an additional experiment. Changing `StringUtils.containsOnly("", "")` to `StringUtils.containsOnly("x", "")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.abbreviate with contrasting Java inputs](/blog/java-api-stringutils-abbreviate/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

As an `if` condition, `StringUtils.containsOnly("", "")` takes the branch and `StringUtils.containsOnly(" ", "")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.containsOnly` on your own data, which input would need a different downstream action from the case returning `true`?
