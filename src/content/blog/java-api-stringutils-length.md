---
title: "Testing StringUtils.length with contrasting Java inputs"
description: "Trace StringUtils.length in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.length 计算可空文本的长度。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-04-13. First published on 2026-12-12.

Start with two calls. `StringUtils.length("")` yields `0` and `StringUtils.length(" ")` yields `1`. Keep the pair together when checking a library upgrade.

## Run StringUtils.length
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
        show(StringUtils.length(""));
        show(StringUtils.length(" "));
        show(StringUtils.length("ABCDEFGH"));
        show(StringUtils.length("x"));
    }
}
```

## Read the return values line by line

```text
[0]
[1]
[8]
[1]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.length("")` to `StringUtils.length("x")` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.getFuzzyDistance with contrasting Java inputs](/blog/java-api-stringutils-getfuzzydistance/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `0`?
