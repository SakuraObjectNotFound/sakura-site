---
title: "Testing Range.of with contrasting Java inputs"
description: "Trace Range.of in Apache Commons Lang 3.17.0 across 2 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 Range.of 建立取值范围。比较 2 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-04-27. First published on 2026-12-12.

Start with two calls. `Range.of(-20, -10).toString()` yields `[-20..-10]` and `Range.of(-20d, -10d).toString()` yields `[-20.0..-10.0]`. Keep the pair together when checking a library upgrade.

## Run Range.of
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.Range;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Range.of(-20, -10).toString());
        show(Range.of(-20d, -10d).toString());
    }
}
```

## Read the return values line by line

```text
[[-20..-10]]
[[-20.0..-10.0]]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

## Sources and further reading
- [2024 · Apache Commons Lang · LongRangeTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/LongRangeTest.java)
- [2024 · Apache Commons Lang · DoubleRangeTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/DoubleRangeTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `[-20..-10]`?
