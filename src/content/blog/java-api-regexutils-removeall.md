---
title: "Testing RegExUtils.removeAll with contrasting Java inputs"
description: "Trace RegExUtils.removeAll in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-07-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 RegExUtils.removeAll 去除全部正则匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-07-17. First published on 2026-12-12.

Start with two calls. `RegExUtils.removeAll("any", "")` yields `any` and `RegExUtils.removeAll("ABCabc123abc", "[a-z]")` yields `ABC123`. Keep the pair together when checking a library upgrade.

## Run RegExUtils.removeAll
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.RegExUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(RegExUtils.removeAll("any", ""));
        show(RegExUtils.removeAll("ABCabc123abc", "[a-z]"));
        show(RegExUtils.removeAll(null, ""));
        show(RegExUtils.removeAll("anyx", ""));
    }
}
```

## Read the return values line by line

```text
[any]
[ABC123]
[null]
[anyx]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `RegExUtils.removeAll("any", "")` to `RegExUtils.removeAll("anyx", "")` gives `anyx`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing RegExUtils.replacePattern with contrasting Java inputs](/blog/java-api-regexutils-replacepattern/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `any`?
