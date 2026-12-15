---
title: "Testing BooleanUtils.toInteger with contrasting Java inputs"
description: "Two rounds for the same helper. How long does intuition hold up? In Apache Commons Lang 3.17.0, BooleanUtils.toInteger(true) returns 1 and BooleanUtils.toInteger(false) returns 0."
pubDate: 2026-02-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toInteger(true) 得到 1，BooleanUtils.toInteger(false) 得到 0。"
---

`BooleanUtils.toInteger(true)` yields `1` and `BooleanUtils.toInteger(false)` yields `0`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toInteger
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.BooleanUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(BooleanUtils.toInteger(true));
        show(BooleanUtils.toInteger(false));
        show(BooleanUtils.toInteger(true, 6, 7));
        show(BooleanUtils.toInteger(true, 7, 7));
    }
}
```

## Read the return values line by line

```text
[1]
[0]
[6]
[7]
```

The final line is an additional experiment. Changing `BooleanUtils.toInteger(true, 6, 7)` to `BooleanUtils.toInteger(true, 7, 7)` gives `7`.

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.isTrue with contrasting Java inputs](/blog/java-api-booleanutils-istrue/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

From `6` alone I cannot tell whether the caller ran `BooleanUtils.toInteger(true, 6, 7)` or `BooleanUtils.toInteger(true, 6, 0)`. To trace where the distinction disappears, I would start with separate test cases just before the call to `BooleanUtils.toInteger`.

## A question to consider

When you use `BooleanUtils.toInteger` on your own data, which input would need a different downstream action from the case returning `1`?
