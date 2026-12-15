---
title: "Testing BooleanUtils.toIntegerObject with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, BooleanUtils.toIntegerObject(true) returns 1 and BooleanUtils.toIntegerObject(false) returns 0. Even a familiar helper deserves a two-question pop quiz."
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toIntegerObject(true) 得到 1，BooleanUtils.toIntegerObject(false) 得到 0。再熟悉的工具方法，也值得出两道口算题。"
---

`BooleanUtils.toIntegerObject(true)` yields `1` and `BooleanUtils.toIntegerObject(false)` yields `0`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toIntegerObject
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
        show(BooleanUtils.toIntegerObject(true));
        show(BooleanUtils.toIntegerObject(false));
        show(BooleanUtils.toIntegerObject(null));
    }
}
```

## Read the return values line by line

```text
[1]
[0]
[null]
```

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toBooleanObject with contrasting Java inputs](/blog/java-api-booleanutils-tobooleanobject/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I would keep separate assertions for `BooleanUtils.toIntegerObject(true)` and `BooleanUtils.toIntegerObject(null)`. They return `1` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `BooleanUtils.toIntegerObject`.

## A question to consider

When you use `BooleanUtils.toIntegerObject` on your own data, which input would need a different downstream action from the case returning `1`?
