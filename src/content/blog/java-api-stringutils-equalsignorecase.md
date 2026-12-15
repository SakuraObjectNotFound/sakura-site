---
title: "Testing StringUtils.equalsIgnoreCase with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, StringUtils.equalsIgnoreCase(\"\", \"\") returns true and StringUtils.equalsIgnoreCase(\"abcd\", \"abcd \") returns false."
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.equalsIgnoreCase(\"\", \"\") 得到 true，StringUtils.equalsIgnoreCase(\"abcd\", \"abcd \") 得到 false。"
---

`StringUtils.equalsIgnoreCase("", "")` yields `true` and `StringUtils.equalsIgnoreCase("abcd", "abcd ")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.equalsIgnoreCase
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
        show(StringUtils.equalsIgnoreCase("", ""));
        show(StringUtils.equalsIgnoreCase("abcd", "abcd "));
        show(StringUtils.equalsIgnoreCase(null, null));
        show(StringUtils.equalsIgnoreCase("x", ""));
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

The final line is an additional experiment. Changing `StringUtils.equalsIgnoreCase("", "")` to `StringUtils.equalsIgnoreCase("x", "")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.trim with contrasting Java inputs](/blog/java-api-stringutils-trim/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

As an `if` condition, `StringUtils.equalsIgnoreCase("", "")` takes the branch and `StringUtils.equalsIgnoreCase(" ", "")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.equalsIgnoreCase` on your own data, which input would need a different downstream action from the case returning `true`?
