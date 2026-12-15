---
title: "Testing CaseUtils.toCamelCase with contrasting Java inputs"
description: "A two-minute interview for a Java helper. In Apache Commons Text 1.13.0, CaseUtils.toCamelCase(\"tocamelcase\", true) returns Tocamelcase and CaseUtils.toCamelCase(\"tocamelcase\", false) returns tocamelcase."
pubDate: 2026-01-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "给这位工具类同事做个两分钟面试。用 Apache Commons Text 1.13.0 试一次，CaseUtils.toCamelCase(\"tocamelcase\", true) 得到 Tocamelcase，CaseUtils.toCamelCase(\"tocamelcase\", false) 得到 tocamelcase。"
---

`CaseUtils.toCamelCase("tocamelcase", true)` yields `Tocamelcase` and `CaseUtils.toCamelCase("tocamelcase", false)` yields `tocamelcase`. Run both calls again after upgrading the library and check the results against this pair.

## Run CaseUtils.toCamelCase
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.CaseUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CaseUtils.toCamelCase("tocamelcase", true));
        show(CaseUtils.toCamelCase("tocamelcase", false));
        show(CaseUtils.toCamelCase("TO CAMEL CASE", true, null));
        show(CaseUtils.toCamelCase("tocamelcasex", true));
    }
}
```

## Read the return values line by line

```text
[Tocamelcase]
[tocamelcase]
[ToCamelCase]
[Tocamelcasex]
```

The final line is an additional experiment. Changing `CaseUtils.toCamelCase("tocamelcase", true)` to `CaseUtils.toCamelCase("tocamelcasex", true)` gives `Tocamelcasex`.

## Sources and further reading
- [2024 · Apache Commons Text · CaseUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/CaseUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`CaseUtils.toCamelCase("tocamelcase", false)` returns `"tocamelcase"` of length 11. Compare `CaseUtils.toCamelCase("", false)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `CaseUtils.toCamelCase` on your own data, which input would need a different downstream action from the case returning `Tocamelcase`?
