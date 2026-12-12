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

Archive date 2026-08-12. First published on 2026-12-12.

Start with two calls. `StringUtils.stripAccents("control")` yields `control` and `StringUtils.stripAccents("")` yields `""`. Keep the pair together when checking a library upgrade.

## Run StringUtils.stripAccents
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.stripAccents("control")` to `StringUtils.stripAccents("controlx")` gives `controlx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.getDigits with contrasting Java inputs](/blog/java-api-stringutils-getdigits/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `control`?
