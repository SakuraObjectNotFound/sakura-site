---
title: "Testing BooleanUtils.isTrue with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, BooleanUtils.isTrue(null) returns false and BooleanUtils.isTrue(Boolean.TRUE) returns true. Spot the null. Is it coming or going?"
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.isTrue(null) 得到 false，BooleanUtils.isTrue(Boolean.TRUE) 得到 true。有个 null 混在队伍里，猜猜它站在哪一头。"
---

`BooleanUtils.isTrue(null)` yields `false` and `BooleanUtils.isTrue(Boolean.TRUE)` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.isTrue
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
        show(BooleanUtils.isTrue(null));
        show(BooleanUtils.isTrue(Boolean.TRUE));
        show(BooleanUtils.isTrue(Boolean.FALSE));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
```

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.isFalse with contrasting Java inputs](/blog/java-api-booleanutils-isfalse/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

As an `if` condition, `BooleanUtils.isTrue(Boolean.TRUE)` takes the branch and `BooleanUtils.isTrue(Boolean.FALSE)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `BooleanUtils.isTrue` on your own data, which input would need a different downstream action from the case returning `false`?
