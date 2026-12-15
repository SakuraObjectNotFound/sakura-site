---
title: "Testing BooleanUtils.isNotFalse with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, BooleanUtils.isNotFalse(null) returns true and BooleanUtils.isNotFalse(Boolean.FALSE) returns false. Curious about null? Give this helper two chances to explain."
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.isNotFalse(null) 得到 true，BooleanUtils.isNotFalse(Boolean.FALSE) 得到 false。看到 null 就绕道？工具类倒可以先试两次。"
---

`BooleanUtils.isNotFalse(null)` yields `true` and `BooleanUtils.isNotFalse(Boolean.FALSE)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.isNotFalse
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
        show(BooleanUtils.isNotFalse(null));
        show(BooleanUtils.isNotFalse(Boolean.FALSE));
        show(BooleanUtils.isNotFalse(Boolean.TRUE));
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
- [Testing BooleanUtils.toString with contrasting Java inputs](/blog/java-api-booleanutils-tostring/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

As an `if` condition, `BooleanUtils.isNotFalse(Boolean.TRUE)` takes the branch and `BooleanUtils.isNotFalse(Boolean.FALSE)` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `BooleanUtils.isNotFalse` on your own data, which input would need a different downstream action from the case returning `true`?
