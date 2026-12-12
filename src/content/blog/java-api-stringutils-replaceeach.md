---
title: "Testing StringUtils.replaceEach with contrasting Java inputs"
description: "Trace StringUtils.replaceEach in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-10-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.replaceEach 应用一组替换规则。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-10-08. First published on 2026-12-12.

Start with two calls. `StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` yields `bcc` and `StringUtils.replaceEach(null, new String[]{"a"}, new String[]{"b"})` yields `null`. Keep the pair together when checking a library upgrade.

## Run StringUtils.replaceEach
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
        show(StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"}));
        show(StringUtils.replaceEach(null, new String[]{"a"}, new String[]{"b"}));
        show(StringUtils.replaceEach("abca", new String[]{"a", "b"}, new String[]{"b", "c"}));
    }
}
```

## Read the return values line by line

```text
[bcc]
[null]
[bccb]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` to `StringUtils.replaceEach("abca", new String[]{"a", "b"}, new String[]{"b", "c"})` gives `bccb`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceEachRepeatedly with contrasting Java inputs](/blog/java-api-stringutils-replaceeachrepeatedly/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `bcc`?
