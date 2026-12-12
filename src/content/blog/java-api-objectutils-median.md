---
title: "Testing ObjectUtils.median with contrasting Java inputs"
description: "Trace ObjectUtils.median in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ObjectUtils.median 从可排序输入取中间值。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-01-24. First published on 2026-12-12.

Start with two calls. `ObjectUtils.median("foo")` yields `foo` and `ObjectUtils.median("foo", "bar")` yields `bar`. Keep the pair together when checking a library upgrade.

## Run ObjectUtils.median
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ObjectUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ObjectUtils.median("foo"));
        show(ObjectUtils.median("foo", "bar"));
        show(ObjectUtils.median("foo", "bar", "baz"));
        show(ObjectUtils.median("foox"));
    }
}
```

## Read the return values line by line

```text
[foo]
[bar]
[baz]
[foox]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `ObjectUtils.median("foo")` to `ObjectUtils.median("foox")` gives `foox`.

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `foo`?
