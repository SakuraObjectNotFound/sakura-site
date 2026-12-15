---
title: "Testing StringUtils.isAsciiPrintable with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.isAsciiPrintable(\"\") returns true and StringUtils.isAsciiPrintable(null) returns false. Spot the null. Is it coming or going?"
pubDate: 2026-03-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAsciiPrintable(\"\") 得到 true，StringUtils.isAsciiPrintable(null) 得到 false。有个 null 混在队伍里，猜猜它站在哪一头。"
---

`StringUtils.isAsciiPrintable("")` yields `true` and `StringUtils.isAsciiPrintable(null)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAsciiPrintable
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
        show(StringUtils.isAsciiPrintable(""));
        show(StringUtils.isAsciiPrintable(null));
        show(StringUtils.isAsciiPrintable("!ab-c~"));
        show(StringUtils.isAsciiPrintable("x"));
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

The final line is an additional experiment. Changing `StringUtils.isAsciiPrintable("")` to `StringUtils.isAsciiPrintable("x")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.startsWithAny with contrasting Java inputs](/blog/java-api-stringutils-startswithany/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

As an `if` condition, `StringUtils.isAsciiPrintable("")` takes the branch and `StringUtils.isAsciiPrintable("é")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isAsciiPrintable` on your own data, which input would need a different downstream action from the case returning `true`?
