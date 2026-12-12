---
title: "Testing LocaleUtils.toLocale with contrasting Java inputs"
description: "Trace LocaleUtils.toLocale in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 LocaleUtils.toLocale 从地区标识恢复 Locale。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

`LocaleUtils.toLocale("en_001_US_POSIX")` yields `en_001_US_POSIX` and `LocaleUtils.toLocale(Locale.getDefault())` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run LocaleUtils.toLocale
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import java.util.Locale;
import org.apache.commons.lang3.LocaleUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(LocaleUtils.toLocale("en_001_US_POSIX"));
        show(LocaleUtils.toLocale(Locale.getDefault()));
        show(LocaleUtils.toLocale("en_001_US_POSIXx"));
    }
}
```

## Read the return values line by line

```text
[en_001_US_POSIX]
[]
[en_001_US_POSIXx]
```

The final line is an additional experiment. Changing `LocaleUtils.toLocale("en_001_US_POSIX")` to `LocaleUtils.toLocale("en_001_US_POSIXx")` gives `en_001_US_POSIXx`.

## Sources and further reading
- [2024 · Apache Commons Lang · LocaleUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/LocaleUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`LocaleUtils.toLocale("en_001_US_POSIX")` returned `en_001_US_POSIX`. When I tried `LocaleUtils.toLocale("0")`, it threw `IllegalArgumentException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `LocaleUtils.toLocale` on your own data, which input would need a different downstream action from the case returning `en_001_US_POSIX`?
