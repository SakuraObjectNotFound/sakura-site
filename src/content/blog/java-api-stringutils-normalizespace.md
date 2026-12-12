---
title: "Testing StringUtils.normalizeSpace with contrasting Java inputs"
description: "Trace StringUtils.normalizeSpace in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.normalizeSpace 折叠文本中重复的空白。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-01-26. First published on 2026-12-12.

Start with two calls. `StringUtils.normalizeSpace("  a  ")` yields `a` and `StringUtils.normalizeSpace("  a  b   c  ")` yields `a b c`. Keep the pair together when checking a library upgrade.

## Run StringUtils.normalizeSpace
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
        show(StringUtils.normalizeSpace("  a  "));
        show(StringUtils.normalizeSpace("  a  b   c  "));
        show(StringUtils.normalizeSpace(""));
        show(StringUtils.normalizeSpace("  a  x"));
    }
}
```

## Read the return values line by line

```text
[a]
[a b c]
[]
[a x]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.normalizeSpace("  a  ")` to `StringUtils.normalizeSpace("  a  x")` gives `a x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.chomp with contrasting Java inputs](/blog/java-api-stringutils-chomp/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `a`?
