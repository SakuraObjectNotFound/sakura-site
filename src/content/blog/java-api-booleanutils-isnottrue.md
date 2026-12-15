---
title: "Testing BooleanUtils.isNotTrue with contrasting Java inputs"
description: "Spot the null. Is it coming or going? In Apache Commons Lang 3.17.0, BooleanUtils.isNotTrue(null) returns true and BooleanUtils.isNotTrue(Boolean.TRUE) returns false."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.isNotTrue(null) 得到 true，BooleanUtils.isNotTrue(Boolean.TRUE) 得到 false。"
---

`BooleanUtils.isNotTrue(null)` yields `true` and `BooleanUtils.isNotTrue(Boolean.TRUE)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.isNotTrue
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
        show(BooleanUtils.isNotTrue(null));
        show(BooleanUtils.isNotTrue(Boolean.TRUE));
        show(BooleanUtils.isNotTrue(Boolean.FALSE));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
```

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.isNotFalse with contrasting Java inputs](/blog/java-api-booleanutils-isnotfalse/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `BooleanUtils.isNotTrue(Boolean.FALSE)` takes the branch and `BooleanUtils.isNotTrue(Boolean.TRUE)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `BooleanUtils.isNotTrue` on your own data, which input would need a different downstream action from the case returning `true`?
