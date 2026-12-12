---
title: "Testing StringUtils.wrapIfMissing with contrasting Java inputs"
description: "Trace StringUtils.wrapIfMissing in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-07-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.wrapIfMissing 仅给缺少边界的文本加包裹。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-07-02. First published on 2026-12-12.

Start with two calls. `StringUtils.wrapIfMissing("x", '/')` yields `/x/` and `StringUtils.wrapIfMissing("/", "/")` yields `/`. Keep the pair together when checking a library upgrade.

## Run StringUtils.wrapIfMissing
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
        show(StringUtils.wrapIfMissing("x", '/'));
        show(StringUtils.wrapIfMissing("/", "/"));
        show(StringUtils.wrapIfMissing("/", "ab"));
        show(StringUtils.wrapIfMissing("xx", '/'));
    }
}
```

## Read the return values line by line

```text
[/x/]
[/]
[ab/ab]
[/xx/]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.wrapIfMissing("x", '/')` to `StringUtils.wrapIfMissing("xx", '/')` gives `/xx/`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.prependIfMissing with contrasting Java inputs](/blog/java-api-stringutils-prependifmissing/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `/x/`?
