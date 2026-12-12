---
title: "Testing RegExUtils.removePattern with contrasting Java inputs"
description: "Trace RegExUtils.removePattern in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 RegExUtils.removePattern 清理跨行正则匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-03-21. First published on 2026-12-12.

Start with two calls. `RegExUtils.removePattern("any", (String) null)` yields `any` and `RegExUtils.removePattern("ABCabc123", "[a-z]")` yields `ABC123`. Keep the pair together when checking a library upgrade.

## Run RegExUtils.removePattern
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
        show(RegExUtils.removePattern("any", (String) null));
        show(RegExUtils.removePattern("ABCabc123", "[a-z]"));
        show(RegExUtils.removePattern("", ""));
        show(RegExUtils.removePattern("anyx", (String) null));
    }
}
```

## Read the return values line by line

```text
[any]
[ABC123]
[]
[anyx]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `RegExUtils.removePattern("any", (String) null)` to `RegExUtils.removePattern("anyx", (String) null)` gives `anyx`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing RegExUtils.removeFirst with contrasting Java inputs](/blog/java-api-regexutils-removefirst/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
Pass the first output through the same rule a second time. Check whether another transformation occurs before reusing processed fields in a retried import.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `any`?
