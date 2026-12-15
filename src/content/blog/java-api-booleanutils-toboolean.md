---
title: "Testing BooleanUtils.toBoolean with contrasting Java inputs"
description: "Can two examples upend your first impression of a method name? In Apache Commons Lang 3.17.0, BooleanUtils.toBoolean(0) returns false and BooleanUtils.toBoolean(1) returns true."
pubDate: 2026-05-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两条样例，够不够戳破对方法名的第一印象？用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toBoolean(0) 得到 false，BooleanUtils.toBoolean(1) 得到 true。"
---

`BooleanUtils.toBoolean(0)` yields `false` and `BooleanUtils.toBoolean(1)` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toBoolean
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
        show(BooleanUtils.toBoolean(0));
        show(BooleanUtils.toBoolean(1));
        show(BooleanUtils.toBoolean("YEs"));
        show(BooleanUtils.toBoolean(2));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[true]
```

The final line is an additional experiment. Changing `BooleanUtils.toBoolean(1)` to `BooleanUtils.toBoolean(2)` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toBooleanDefaultIfNull with contrasting Java inputs](/blog/java-api-booleanutils-tobooleandefaultifnull/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

As an `if` condition, `BooleanUtils.toBoolean(3)` takes the branch and `BooleanUtils.toBoolean(0)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `BooleanUtils.toBoolean` on your own data, which input would need a different downstream action from the case returning `false`?
