---
title: "Testing BooleanUtils.toStringTrueFalse with contrasting Java inputs"
description: "One method, a revolving cast of arguments. In Apache Commons Lang 3.17.0, BooleanUtils.toStringTrueFalse(true) returns true and BooleanUtils.toStringTrueFalse(false) returns false."
pubDate: 2026-03-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "方法只点一次名，参数轮流上场。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toStringTrueFalse(true) 得到 true，BooleanUtils.toStringTrueFalse(false) 得到 false。"
---

`BooleanUtils.toStringTrueFalse(true)` yields `true` and `BooleanUtils.toStringTrueFalse(false)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toStringTrueFalse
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
        show(BooleanUtils.toStringTrueFalse(true));
        show(BooleanUtils.toStringTrueFalse(false));
        show(BooleanUtils.toStringTrueFalse(null));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[null]
```

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toInteger with contrasting Java inputs](/blog/java-api-booleanutils-tointeger/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I would keep separate assertions for `BooleanUtils.toStringTrueFalse(true)` and `BooleanUtils.toStringTrueFalse(null)`. They return `"true"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `BooleanUtils.toStringTrueFalse`.

## A question to consider

When you use `BooleanUtils.toStringTrueFalse` on your own data, which input would need a different downstream action from the case returning `true`?
