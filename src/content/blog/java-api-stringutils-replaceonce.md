---
title: "Testing StringUtils.replaceOnce with contrasting Java inputs"
description: "Trace StringUtils.replaceOnce in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.replaceOnce 只替换第一处字面匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.replaceOnce("FOO", "", "any")` yields `FOO` and `StringUtils.replaceOnce("foofoofoo", "foo", "")` yields `foofoo`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceOnce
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
        show(StringUtils.replaceOnce("FOO", "", "any"));
        show(StringUtils.replaceOnce("foofoofoo", "foo", ""));
        show(StringUtils.replaceOnce("", null, null));
        show(StringUtils.replaceOnce("FOOx", "", "any"));
    }
}
```

## Read the return values line by line

```text
[FOO]
[foofoo]
[]
[FOOx]
```

The final line is an additional experiment. Changing `StringUtils.replaceOnce("FOO", "", "any")` to `StringUtils.replaceOnce("FOOx", "", "any")` gives `FOOx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.firstNonBlank with contrasting Java inputs](/blog/java-api-stringutils-firstnonblank/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`StringUtils.replaceOnce("FOO", "", "any")` returns `"FOO"` of length 3. Compare `StringUtils.replaceOnce("", "", "any")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.replaceOnce` on your own data, which input would need a different downstream action from the case returning `FOO`?
