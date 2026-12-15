---
title: "Testing BooleanUtils.toBooleanDefaultIfNull with contrasting Java inputs"
description: "One guest arrived without quotation marks. Meet null. In Apache Commons Lang 3.17.0, BooleanUtils.toBooleanDefaultIfNull(null, true) returns true and BooleanUtils.toBooleanDefaultIfNull(null, false) returns false."
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toBooleanDefaultIfNull(null, true) 得到 true，BooleanUtils.toBooleanDefaultIfNull(null, false) 得到 false。"
---

`BooleanUtils.toBooleanDefaultIfNull(null, true)` yields `true` and `BooleanUtils.toBooleanDefaultIfNull(null, false)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toBooleanDefaultIfNull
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
        show(BooleanUtils.toBooleanDefaultIfNull(null, true));
        show(BooleanUtils.toBooleanDefaultIfNull(null, false));
        show(BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, false));
        show(BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, true));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[false]
[false]
```

The final line is an additional experiment. Changing `BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, false)` to `BooleanUtils.toBooleanDefaultIfNull(Boolean.FALSE, true)` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toStringOnOff with contrasting Java inputs](/blog/java-api-booleanutils-tostringonoff/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

As an `if` condition, `BooleanUtils.toBooleanDefaultIfNull(null, true)` takes the branch and `BooleanUtils.toBooleanDefaultIfNull(null, false)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `BooleanUtils.toBooleanDefaultIfNull` on your own data, which input would need a different downstream action from the case returning `true`?
