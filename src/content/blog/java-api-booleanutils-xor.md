---
title: "Testing BooleanUtils.xor with contrasting Java inputs"
description: "Here comes null. Which side of the call gets it? In Apache Commons Lang 3.17.0, BooleanUtils.xor(new Boolean[] {null}) returns false and BooleanUtils.xor(new boolean[] { true }) returns true."
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.xor(new Boolean[] {null}) 得到 false，BooleanUtils.xor(new boolean[] { true }) 得到 true。"
---

`BooleanUtils.xor(new Boolean[] {null})` yields `false` and `BooleanUtils.xor(new boolean[] { true })` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.xor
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
        show(BooleanUtils.xor(new Boolean[] {null}));
        show(BooleanUtils.xor(new boolean[] { true }));
        show(BooleanUtils.xor(new Boolean[] { Boolean.FALSE }).booleanValue());
        show(BooleanUtils.xor(new boolean[] { false }));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[false]
```

The final line is an additional experiment. Changing `BooleanUtils.xor(new boolean[] { true })` to `BooleanUtils.xor(new boolean[] { false })` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toStringYesNo with contrasting Java inputs](/blog/java-api-booleanutils-tostringyesno/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

As an `if` condition, `BooleanUtils.xor(new boolean[] { true })` takes the branch and `BooleanUtils.xor(new boolean[] { false })` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `BooleanUtils.xor` on your own data, which input would need a different downstream action from the case returning `false`?
