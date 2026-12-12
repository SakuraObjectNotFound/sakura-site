---
title: "Testing ObjectUtils.isEmpty with contrasting Java inputs"
description: "Trace ObjectUtils.isEmpty in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ObjectUtils.isEmpty 确认空值与长度为零的边界。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-12-09. First published on 2026-12-12.

Start with two calls. `ObjectUtils.isEmpty("")` yields `true` and `ObjectUtils.isEmpty("  ")` yields `false`. Keep the pair together when checking a library upgrade.

## Run ObjectUtils.isEmpty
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
        show(ObjectUtils.isEmpty(""));
        show(ObjectUtils.isEmpty("  "));
        show(ObjectUtils.isEmpty(new int[] {}));
        show(ObjectUtils.isEmpty("x"));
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

The final line is an additional experiment. Changing `ObjectUtils.isEmpty("")` to `ObjectUtils.isEmpty("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ObjectUtils.mode with contrasting Java inputs](/blog/java-api-objectutils-mode/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
Record a missing field, an empty string and an explicitly supplied value separately at the API boundary. If those states are collapsed early, their original intent cannot be recovered.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `true`?
