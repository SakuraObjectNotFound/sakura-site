---
title: "Testing StringUtils.substringBeforeLast with contrasting Java inputs"
description: "Trace StringUtils.substringBeforeLast in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.substringBeforeLast 取最后一个分隔符之前的文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-10-22. First published on 2026-12-12.

Start with two calls. `StringUtils.substringBeforeLast("a", "")` yields `a` and `StringUtils.substringBeforeLast("foo", "b")` yields `foo`. Keep the pair together when checking a library upgrade.

## Run StringUtils.substringBeforeLast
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
        show(StringUtils.substringBeforeLast("a", ""));
        show(StringUtils.substringBeforeLast("foo", "b"));
        show(StringUtils.substringBeforeLast("foo", "o"));
        show(StringUtils.substringBeforeLast("ax", ""));
    }
}
```

## Read the return values line by line

```text
[a]
[foo]
[fo]
[ax]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.substringBeforeLast("a", "")` to `StringUtils.substringBeforeLast("ax", "")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.leftPad with contrasting Java inputs](/blog/java-api-stringutils-leftpad/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Add adjacent matches and keep the original positions. A caller that slices or highlights text also needs to handle a missing match explicitly.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `a`?
