---
title: "Testing NumberUtils.createBigInteger with contrasting Java inputs"
description: "Trace NumberUtils.createBigInteger in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 NumberUtils.createBigInteger 解析任意精度整数文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-07-24. First published on 2026-12-12.

Start with two calls. `NumberUtils.createBigInteger("0")` yields `0` and `NumberUtils.createBigInteger("#ff")` yields `255`. Keep the pair together when checking a library upgrade.

## Run NumberUtils.createBigInteger
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.math.BigInteger;
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.createBigInteger("0"));
        show(NumberUtils.createBigInteger("#ff"));
        show(NumberUtils.createBigInteger("-0377"));
        show(NumberUtils.createBigInteger("1"));
    }
}
```

## Read the return values line by line

```text
[0]
[255]
[-255]
[1]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `NumberUtils.createBigInteger("0")` to `NumberUtils.createBigInteger("1")` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.toLong with contrasting Java inputs](/blog/java-api-numberutils-tolong/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `0`?
