---
title: "Testing StringUtils.replaceFirst with contrasting Java inputs"
description: "Trace StringUtils.replaceFirst in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-11-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.replaceFirst 仅替换第一处正则匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.replaceFirst("", "", "zzz")` yields `zzz` and `StringUtils.replaceFirst("any", "", null)` yields `any`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceFirst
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
        show(StringUtils.replaceFirst("", "", "zzz"));
        show(StringUtils.replaceFirst("any", "", null));
        show(StringUtils.replaceFirst("abc", "", "ZZ"));
        show(StringUtils.replaceFirst("x", "", "zzz"));
    }
}
```

## Read the return values line by line

```text
[zzz]
[any]
[ZZabc]
[zzzx]
```

The final line is an additional experiment. Changing `StringUtils.replaceFirst("", "", "zzz")` to `StringUtils.replaceFirst("x", "", "zzz")` gives `zzzx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.removeIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-removeignorecase/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I compared `"zzz"` from `StringUtils.replaceFirst("", "", "zzz")` with `"zzzx"` from `StringUtils.replaceFirst("x", "", "zzz")`. Counting from one, the first difference is at position 4. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `StringUtils.replaceFirst` on your own data, which input would need a different downstream action from the case returning `zzz`?
