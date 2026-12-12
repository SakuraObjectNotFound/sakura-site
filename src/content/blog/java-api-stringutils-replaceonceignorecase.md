---
title: "Testing StringUtils.replaceOnceIgnoreCase with contrasting Java inputs"
description: "Trace StringUtils.replaceOnceIgnoreCase in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.replaceOnceIgnoreCase 忽略大小写替换第一处匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-02-24. First published on 2026-12-12.

Start with two calls. `StringUtils.replaceOnceIgnoreCase("FOO", "F", null)` yields `FOO` and `StringUtils.replaceOnceIgnoreCase("foofoofoo", "foo", "")` yields `foofoo`. Keep the pair together when checking a library upgrade.

## Run StringUtils.replaceOnceIgnoreCase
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
        show(StringUtils.replaceOnceIgnoreCase("FOO", "F", null));
        show(StringUtils.replaceOnceIgnoreCase("foofoofoo", "foo", ""));
        show(StringUtils.replaceOnceIgnoreCase("FoOFoofoo", "foo", ""));
        show(StringUtils.replaceOnceIgnoreCase("FOOx", "F", null));
    }
}
```

## Read the return values line by line

```text
[FOO]
[foofoo]
[Foofoo]
[FOOx]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.replaceOnceIgnoreCase("FOO", "F", null)` to `StringUtils.replaceOnceIgnoreCase("FOOx", "F", null)` gives `FOOx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAllUpperCase with contrasting Java inputs](/blog/java-api-stringutils-isalluppercase/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `FOO`?
