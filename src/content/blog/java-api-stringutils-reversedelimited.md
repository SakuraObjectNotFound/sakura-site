---
title: "Testing StringUtils.reverseDelimited with contrasting Java inputs"
description: "Trace StringUtils.reverseDelimited in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-02-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.reverseDelimited 按分隔符反转字段顺序。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-02-08. First published on 2026-12-12.

Start with two calls. `StringUtils.reverseDelimited("a b c", '.')` yields `a b c` and `StringUtils.reverseDelimited("a.b.c", '.')` yields `c.b.a`. Keep the pair together when checking a library upgrade.

## Run StringUtils.reverseDelimited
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
        show(StringUtils.reverseDelimited("a b c", '.'));
        show(StringUtils.reverseDelimited("a.b.c", '.'));
        show(StringUtils.reverseDelimited("", '.'));
        show(StringUtils.reverseDelimited("a b cx", '.'));
    }
}
```

## Read the return values line by line

```text
[a b c]
[c.b.a]
[]
[a b cx]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.reverseDelimited("a b c", '.')` to `StringUtils.reverseDelimited("a b cx", '.')` gives `a b cx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.abbreviateMiddle with contrasting Java inputs](/blog/java-api-stringutils-abbreviatemiddle/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `a b c`?
