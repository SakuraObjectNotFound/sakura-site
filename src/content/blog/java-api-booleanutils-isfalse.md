---
title: "Testing BooleanUtils.isFalse with contrasting Java inputs"
description: "Curious about null? Give this helper two chances to explain. In Apache Commons Lang 3.17.0, BooleanUtils.isFalse(null) returns false and BooleanUtils.isFalse(Boolean.FALSE) returns true."
pubDate: 2026-02-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "看到 null 就绕道？工具类倒可以先试两次。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.isFalse(null) 得到 false，BooleanUtils.isFalse(Boolean.FALSE) 得到 true。"
---

`BooleanUtils.isFalse(null)` yields `false` and `BooleanUtils.isFalse(Boolean.FALSE)` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.isFalse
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
        show(BooleanUtils.isFalse(null));
        show(BooleanUtils.isFalse(Boolean.FALSE));
        show(BooleanUtils.isFalse(Boolean.TRUE));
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
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

As an `if` condition, `BooleanUtils.isFalse(Boolean.FALSE)` takes the branch and `BooleanUtils.isFalse(Boolean.TRUE)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `BooleanUtils.isFalse` on your own data, which input would need a different downstream action from the case returning `false`?
