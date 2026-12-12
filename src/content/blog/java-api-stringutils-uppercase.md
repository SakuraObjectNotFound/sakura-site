---
title: "Testing StringUtils.upperCase with contrasting Java inputs"
description: "Trace StringUtils.upperCase in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.upperCase 将文本转换为大写。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.upperCase("fOo test THING")` yields `FOO TEST THING` and `StringUtils.upperCase("")` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.upperCase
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
        show(StringUtils.upperCase("fOo test THING"));
        show(StringUtils.upperCase(""));
        show(StringUtils.upperCase(null));
        show(StringUtils.upperCase("fOo test THINGx"));
    }
}
```

## Read the return values line by line

```text
[FOO TEST THING]
[]
[null]
[FOO TEST THINGX]
```

The final line is an additional experiment. Changing `StringUtils.upperCase("fOo test THING")` to `StringUtils.upperCase("fOo test THINGx")` gives `FOO TEST THINGX`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.join with contrasting Java inputs](/blog/java-api-stringutils-join/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`StringUtils.upperCase("")` returns `""` of length 0. Compare `StringUtils.upperCase(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.upperCase` on your own data, which input would need a different downstream action from the case returning `FOO TEST THING`?
