---
title: "Testing BooleanUtils.toStringYesNo with contrasting Java inputs"
description: "Two rounds for the same helper. How long does intuition hold up? In Apache Commons Lang 3.17.0, BooleanUtils.toStringYesNo(true) returns yes and BooleanUtils.toStringYesNo(false) returns no."
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toStringYesNo(true) 得到 yes，BooleanUtils.toStringYesNo(false) 得到 no。"
---

`BooleanUtils.toStringYesNo(true)` yields `yes` and `BooleanUtils.toStringYesNo(false)` yields `no`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toStringYesNo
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
        show(BooleanUtils.toStringYesNo(true));
        show(BooleanUtils.toStringYesNo(false));
        show(BooleanUtils.toStringYesNo(null));
    }
}
```

## Read the return values line by line

```text
[yes]
[no]
[null]
```

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toIntegerObject with contrasting Java inputs](/blog/java-api-booleanutils-tointegerobject/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I would keep separate assertions for `BooleanUtils.toStringYesNo(true)` and `BooleanUtils.toStringYesNo(null)`. They return `"yes"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `BooleanUtils.toStringYesNo`.

## A question to consider

When you use `BooleanUtils.toStringYesNo` on your own data, which input would need a different downstream action from the case returning `yes`?
