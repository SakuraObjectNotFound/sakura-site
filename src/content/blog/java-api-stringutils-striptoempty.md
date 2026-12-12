---
title: "Testing StringUtils.stripToEmpty with contrasting Java inputs"
description: "Trace StringUtils.stripToEmpty in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-05-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.stripToEmpty 清理后将空值归为空字符串。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.stripToEmpty("  ab c  ")` yields `ab c` and `StringUtils.stripToEmpty("")` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.stripToEmpty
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
        show(StringUtils.stripToEmpty("  ab c  "));
        show(StringUtils.stripToEmpty(""));
        show(StringUtils.stripToEmpty("        "));
        show(StringUtils.stripToEmpty("  ab c  x"));
    }
}
```

## Read the return values line by line

```text
[ab c]
[]
[]
[ab c  x]
```

The final line is an additional experiment. Changing `StringUtils.stripToEmpty("  ab c  ")` to `StringUtils.stripToEmpty("  ab c  x")` gives `ab c  x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNoneBlank with contrasting Java inputs](/blog/java-api-stringutils-isnoneblank/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`StringUtils.stripToEmpty("  ab c  ")` returns `"ab c"` of length 4. Compare `StringUtils.stripToEmpty(" ")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.stripToEmpty` on your own data, which input would need a different downstream action from the case returning `ab c`?
