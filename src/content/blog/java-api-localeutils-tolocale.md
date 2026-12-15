---
title: "Testing LocaleUtils.toLocale with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, LocaleUtils.toLocale(\"en_001_US_POSIX\") returns en_001_US_POSIX and LocaleUtils.toLocale(Locale.getDefault()) returns \"\"."
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，LocaleUtils.toLocale(\"en_001_US_POSIX\") 得到 en_001_US_POSIX，LocaleUtils.toLocale(Locale.getDefault()) 得到 \"\"。"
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
