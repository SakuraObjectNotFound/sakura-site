---
title: "Testing StringUtils.replaceEachRepeatedly with contrasting Java inputs"
description: "Trace StringUtils.replaceEachRepeatedly in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.replaceEachRepeatedly 多轮应用成组替换规则。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.replaceEachRepeatedly("aba", null, null)` yields `aba` and `StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""})` yields `b`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceEachRepeatedly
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
        show(StringUtils.replaceEachRepeatedly("aba", null, null));
        show(StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""}));
        show(StringUtils.replaceEachRepeatedly("blllaan", new String[]{"llaan"}, new String[]{"laan"}));
        show(StringUtils.replaceEachRepeatedly("abaa", null, null));
    }
}
```

## Read the return values line by line

```text
[aba]
[b]
[blaan]
[abaa]
```

The final line is an additional experiment. Changing `StringUtils.replaceEachRepeatedly("aba", null, null)` to `StringUtils.replaceEachRepeatedly("abaa", null, null)` gives `abaa`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.substringAfterLast with contrasting Java inputs](/blog/java-api-stringutils-substringafterlast/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I compared `"aba"` from `StringUtils.replaceEachRepeatedly("aba", null, null)` with `"b"` from `StringUtils.replaceEachRepeatedly("aba", new String[]{"a"}, new String[]{""})`. Counting from one, the first difference is at position 1. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `StringUtils.replaceEachRepeatedly` on your own data, which input would need a different downstream action from the case returning `aba`?
