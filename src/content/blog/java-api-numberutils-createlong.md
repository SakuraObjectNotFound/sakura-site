---
title: "Testing NumberUtils.createLong with contrasting Java inputs"
description: "Trace NumberUtils.createLong in Apache Commons Lang 3.17.0 across 3 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 NumberUtils.createLong 解析长整数值。比较 3 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-04-03. First published on 2026-12-12.

Start with two calls. `NumberUtils.createLong("12345")` yields `12345` and `NumberUtils.createLong("+0xFFFFFFFF")` yields `4294967295`. Keep the pair together when checking a library upgrade.

## Run NumberUtils.createLong
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.createLong("12345"));
        show(NumberUtils.createLong("+0xFFFFFFFF"));
        show(NumberUtils.createLong("12346"));
    }
}
```

## Read the return values line by line

```text
[12345]
[4294967295]
[12346]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `NumberUtils.createLong("12345")` to `NumberUtils.createLong("12346")` gives `12346`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.toFloat with contrasting Java inputs](/blog/java-api-numberutils-tofloat/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `12345`?
