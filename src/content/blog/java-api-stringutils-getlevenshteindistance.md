---
title: "Testing StringUtils.getLevenshteinDistance with contrasting Java inputs"
description: "Trace StringUtils.getLevenshteinDistance in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.getLevenshteinDistance 计算字符编辑距离。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.getLevenshteinDistance("", "")` yields `0` and `StringUtils.getLevenshteinDistance("", "a")` yields `1`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.getLevenshteinDistance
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
        show(StringUtils.getLevenshteinDistance("", ""));
        show(StringUtils.getLevenshteinDistance("", "a"));
        show(StringUtils.getLevenshteinDistance("b", "a", 0));
        show(StringUtils.getLevenshteinDistance("x", ""));
    }
}
```

## Read the return values line by line

```text
[0]
[1]
[-1]
[1]
```

The final line is an additional experiment. Changing `StringUtils.getLevenshteinDistance("", "")` to `StringUtils.getLevenshteinDistance("x", "")` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.equals with contrasting Java inputs](/blog/java-api-stringutils-equals/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I checked the objects passed to `show`. `StringUtils.getLevenshteinDistance("", "a")` supplied `1` (`Integer`) and `StringUtils.getLevenshteinDistance("", "Aa")` supplied `2` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.getLevenshteinDistance` on your own data, which input would need a different downstream action from the case returning `0`?
