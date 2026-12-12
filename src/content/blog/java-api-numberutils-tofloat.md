---
title: "Testing NumberUtils.toFloat with contrasting Java inputs"
description: "Trace NumberUtils.toFloat in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 NumberUtils.toFloat 解析单精度小数。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`NumberUtils.toFloat("")` yields `0.0` and `NumberUtils.toFloat("", 5.0f)` yields `5.0`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toFloat
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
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
        show(NumberUtils.toFloat(""));
        show(NumberUtils.toFloat("", 5.0f));
        show(NumberUtils.toFloat("1.2345"));
        show(NumberUtils.toFloat("x"));
    }
}
```

## Read the return values line by line

```text
[0.0]
[5.0]
[1.2345]
[0.0]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `NumberUtils.toFloat("")` to `NumberUtils.toFloat("x")` gives `0.0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.createInteger with contrasting Java inputs](/blog/java-api-numberutils-createinteger/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Add an input near a representation boundary and distinguish a normal return, rounding and an exception. Capture those branches at the parser or calculation boundary.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `0.0`?
