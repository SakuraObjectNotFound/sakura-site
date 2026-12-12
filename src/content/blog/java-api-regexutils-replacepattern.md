---
title: "Testing RegExUtils.replacePattern with contrasting Java inputs"
description: "Trace RegExUtils.replacePattern in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-05-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 RegExUtils.replacePattern 替换可跨行的正则匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-05-09. First published on 2026-12-12.

Start with two calls. `RegExUtils.replacePattern("", "", "zzz")` yields `zzz` and `RegExUtils.replacePattern("any", "", null)` yields `any`. Keep the pair together when checking a library upgrade.

## Run RegExUtils.replacePattern
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.RegExUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(RegExUtils.replacePattern("", "", "zzz"));
        show(RegExUtils.replacePattern("any", "", null));
        show(RegExUtils.replacePattern("ABCabc123", "[a-z]", "_"));
        show(RegExUtils.replacePattern("x", "", "zzz"));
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

The final line is an additional experiment. Changing `RegExUtils.replacePattern("", "", "zzz")` to `RegExUtils.replacePattern("x", "", "zzz")` gives `zzzxzzz`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing RegExUtils.removePattern with contrasting Java inputs](/blog/java-api-regexutils-removepattern/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `zzz`?
