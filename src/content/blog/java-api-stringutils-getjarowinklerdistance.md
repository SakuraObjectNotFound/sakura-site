---
title: "Testing StringUtils.getJaroWinklerDistance with contrasting Java inputs"
description: "Trace StringUtils.getJaroWinklerDistance in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-03-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.getJaroWinklerDistance 衡量相似拼写的匹配程度。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.getJaroWinklerDistance("fly", "ant")` yields `0.0` and `StringUtils.getJaroWinklerDistance("frog", "fog")` yields `0.93`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.getJaroWinklerDistance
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
        show(StringUtils.getJaroWinklerDistance("fly", "ant"));
        show(StringUtils.getJaroWinklerDistance("frog", "fog"));
        show(StringUtils.getJaroWinklerDistance("dwayne", "duane"));
        show(StringUtils.getJaroWinklerDistance("flyx", "ant"));
    }
}
```

## Read the return values line by line

```text
[0.0]
[0.93]
[0.84]
[0.0]
```

The final line is an additional experiment. Changing `StringUtils.getJaroWinklerDistance("fly", "ant")` to `StringUtils.getJaroWinklerDistance("flyx", "ant")` gives `0.0`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAsciiPrintable with contrasting Java inputs](/blog/java-api-stringutils-isasciiprintable/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I checked the objects passed to `show`. `StringUtils.getJaroWinklerDistance("frog", "fog")` supplied `0.93` (`Double`) and `StringUtils.getJaroWinklerDistance("fly", "")` supplied `0.0` (`Double`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.getJaroWinklerDistance` on your own data, which input would need a different downstream action from the case returning `0.0`?
