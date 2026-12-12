---
title: "Testing StringUtils.trim with contrasting Java inputs"
description: "Trace StringUtils.trim in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-05-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.trim 删除两端可裁剪字符。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.trim("")` yields `""` and `StringUtils.trim(null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.trim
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
        show(StringUtils.trim(""));
        show(StringUtils.trim(null));
        show(StringUtils.trim("x"));
    }
}
```

## Read the return values line by line

```text
[]
[null]
[x]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.trim("")` to `StringUtils.trim("x")` gives `x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.newStringUsAscii with contrasting Java inputs](/blog/java-api-stringutils-newstringusascii/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `""`?
