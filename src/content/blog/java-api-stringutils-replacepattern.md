---
title: "Testing StringUtils.replacePattern with contrasting Java inputs"
description: "Trace StringUtils.replacePattern in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-10-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.replacePattern 替换可跨行的正则匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.replacePattern("", "", "zzz")` yields `zzz` and `StringUtils.replacePattern("any", "", null)` yields `any`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replacePattern
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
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
        show(StringUtils.replacePattern("", "", "zzz"));
        show(StringUtils.replacePattern("any", "", null));
        show(StringUtils.replacePattern("ABCabc123", "[a-z]", "_"));
        show(StringUtils.replacePattern("x", "", "zzz"));
    }
}
```

## Read the return values line by line

```text
[zzz]
[any]
[ABC___123]
[zzzxzzz]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.replacePattern("", "", "zzz")` to `StringUtils.replacePattern("x", "", "zzz")` gives `zzzxzzz`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceEachRepeatedly with contrasting Java inputs](/blog/java-api-stringutils-replaceeachrepeatedly/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `zzz`?
