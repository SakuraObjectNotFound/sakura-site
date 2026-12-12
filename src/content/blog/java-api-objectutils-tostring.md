---
title: "Testing ObjectUtils.toString with contrasting Java inputs"
description: "Trace ObjectUtils.toString in Apache Commons Lang 3.17.0 across 2 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-07-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ObjectUtils.toString 将值转为文本。比较 2 组实际调用，分清返回值怎样随输入改变。"
---

`ObjectUtils.toString(Boolean.TRUE)` yields `true` and `ObjectUtils.toString(null)` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run ObjectUtils.toString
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
        show(ObjectUtils.toString(Boolean.TRUE));
        show(ObjectUtils.toString(null));
    }
}
```

## Read the return values line by line

```text
[true]
[]
```

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ObjectUtils.median with contrasting Java inputs](/blog/java-api-objectutils-median/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`ObjectUtils.toString(Boolean.TRUE)` returns `"true"` of length 4. Compare `ObjectUtils.toString(null)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `ObjectUtils.toString` on your own data, which input would need a different downstream action from the case returning `true`?
