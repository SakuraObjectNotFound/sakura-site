---
title: "Testing StringUtils.stripAccents with contrasting Java inputs"
description: "Trace StringUtils.stripAccents in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-08-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.stripAccents 去除字符重音。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.stripAccents("control")` yields `control` and `StringUtils.stripAccents("")` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.stripAccents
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
        show(StringUtils.stripAccents("control"));
        show(StringUtils.stripAccents(""));
        show(StringUtils.stripAccents("controlx"));
    }
}
```

## Read the return values line by line

```text
[control]
[]
[controlx]
```

The final line is an additional experiment. Changing `StringUtils.stripAccents("control")` to `StringUtils.stripAccents("controlx")` gives `controlx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.getDigits with contrasting Java inputs](/blog/java-api-stringutils-getdigits/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringUtils.stripAccents("")` returns `""` of length 0. Compare `StringUtils.stripAccents(" ")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.stripAccents` on your own data, which input would need a different downstream action from the case returning `control`?
