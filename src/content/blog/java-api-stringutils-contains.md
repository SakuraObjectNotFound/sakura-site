---
title: "Testing StringUtils.contains with contrasting Java inputs"
description: "Trace StringUtils.contains in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.contains 检查子串是否出现。比较 4 组实际调用，分清返回值怎样随输入改变。"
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
