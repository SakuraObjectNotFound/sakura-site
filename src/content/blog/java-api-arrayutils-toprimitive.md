---
title: "Testing ArrayUtils.toPrimitive with contrasting Java inputs"
description: "Trace ArrayUtils.toPrimitive in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-09-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ArrayUtils.toPrimitive 把包装类型数组转为基本类型。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`ArrayUtils.toPrimitive(new Byte[]{1})` yields `[1]` and `ArrayUtils.toPrimitive(new Short[]{2})` yields `[2]`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArrayUtils.toPrimitive
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ArrayUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ArrayUtils.toPrimitive(new Byte[]{1}));
        show(ArrayUtils.toPrimitive(new Short[]{2}));
        show(ArrayUtils.toPrimitive(new Float[]{3.14f}));
        show(ArrayUtils.toPrimitive(new Byte[]{2}));
    }
}
```

## Read the return values line by line

```text
[[1]]
[[2]]
[[3.14]]
[[2]]
```

The final line is an additional experiment. Changing `ArrayUtils.toPrimitive(new Byte[]{1})` to `ArrayUtils.toPrimitive(new Byte[]{2})` gives `[2]`.

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArrayUtils.toStringArray with contrasting Java inputs](/blog/java-api-arrayutils-tostringarray/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`ArrayUtils.toPrimitive(new Byte[]{1})` and `ArrayUtils.toPrimitive(new Short[]{1})` both print `[1]`. Inside `show`, `value.getClass().getSimpleName()` reveals a `byte[]` in the first call and a `short[]` in the second. A text comparison would miss that difference.

## A question to consider

When you use `ArrayUtils.toPrimitive` on your own data, which input would need a different downstream action from the case returning `[1]`?
