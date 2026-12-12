---
title: "Testing StringUtils.equalsIgnoreCase with contrasting Java inputs"
description: "Trace StringUtils.equalsIgnoreCase in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.equalsIgnoreCase 忽略大小写比较文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-06-01. First published on 2026-12-12.

Start with two calls. `StringUtils.equalsIgnoreCase("", "")` yields `true` and `StringUtils.equalsIgnoreCase("abcd", "abcd ")` yields `false`. Keep the pair together when checking a library upgrade.

## Run StringUtils.equalsIgnoreCase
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
        show(StringUtils.equalsIgnoreCase("", ""));
        show(StringUtils.equalsIgnoreCase("abcd", "abcd "));
        show(StringUtils.equalsIgnoreCase(null, null));
        show(StringUtils.equalsIgnoreCase("x", ""));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
[false]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.equalsIgnoreCase("", "")` to `StringUtils.equalsIgnoreCase("x", "")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.trim with contrasting Java inputs](/blog/java-api-stringutils-trim/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `true`?
