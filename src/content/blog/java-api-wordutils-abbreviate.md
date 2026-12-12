---
title: "Testing WordUtils.abbreviate with contrasting Java inputs"
description: "Trace WordUtils.abbreviate in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 WordUtils.abbreviate 限宽显示长文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`WordUtils.abbreviate("0123456789", 0, 5, "")` yields `01234` and `WordUtils.abbreviate("0123456789", 0, -1, "")` yields `0123456789`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.abbreviate
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.abbreviate("0123456789", 0, 5, ""));
        show(WordUtils.abbreviate("0123456789", 0, -1, ""));
        show(WordUtils.abbreviate("012 3456789", 2, 5, ""));
        show(WordUtils.abbreviate("123456790", 0, 5, ""));
    }
}
```

## Read the return values line by line

```text
[01234]
[0123456789]
[012]
[12345]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `WordUtils.abbreviate("0123456789", 0, 5, "")` to `WordUtils.abbreviate("123456790", 0, 5, "")` gives `12345`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.capitalize with contrasting Java inputs](/blog/java-api-wordutils-capitalize/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `01234`?
