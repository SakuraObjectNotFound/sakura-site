---
title: "Testing StringUtils.endsWithIgnoreCase with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.endsWithIgnoreCase(\"ABCDEF\", \"def\") returns true and StringUtils.endsWithIgnoreCase(\"ABCDEF\", \"cde\") returns false. One method, a revolving cast of arguments."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.endsWithIgnoreCase(\"ABCDEF\", \"def\") 得到 true，StringUtils.endsWithIgnoreCase(\"ABCDEF\", \"cde\") 得到 false。方法只点一次名，参数轮流上场。"
---

`StringUtils.endsWithIgnoreCase("ABCDEF", "def")` yields `true` and `StringUtils.endsWithIgnoreCase("ABCDEF", "cde")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.endsWithIgnoreCase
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
        show(StringUtils.endsWithIgnoreCase("ABCDEF", "def"));
        show(StringUtils.endsWithIgnoreCase("ABCDEF", "cde"));
        show(StringUtils.endsWithIgnoreCase("abcdef", "def"));
        show(StringUtils.endsWithIgnoreCase("ABCDEFa", "def"));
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

The final line is an additional experiment. Changing `StringUtils.endsWithIgnoreCase("ABCDEF", "def")` to `StringUtils.endsWithIgnoreCase("ABCDEFa", "def")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsStartsEndsWithTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsStartsEndsWithTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceChars with contrasting Java inputs](/blog/java-api-stringutils-replacechars/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `StringUtils.endsWithIgnoreCase("ABCDEF", "")` takes the branch and `StringUtils.endsWithIgnoreCase("ABCDEF", "cde")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.endsWithIgnoreCase` on your own data, which input would need a different downstream action from the case returning `true`?
