---
title: "Testing ObjectUtils.isEmpty with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, ObjectUtils.isEmpty(\"\") returns true and ObjectUtils.isEmpty(\"  \") returns false."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.isEmpty(\"\") 得到 true，ObjectUtils.isEmpty(\"  \") 得到 false。"
---

`ObjectUtils.isEmpty("")` yields `true` and `ObjectUtils.isEmpty("  ")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run ObjectUtils.isEmpty
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ObjectUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ObjectUtils.isEmpty(""));
        show(ObjectUtils.isEmpty("  "));
        show(ObjectUtils.isEmpty(new int[] {}));
        show(ObjectUtils.isEmpty("x"));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
[false]
```

The final line is an additional experiment. Changing `ObjectUtils.isEmpty("")` to `ObjectUtils.isEmpty("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ObjectUtils.mode with contrasting Java inputs](/blog/java-api-objectutils-mode/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `ObjectUtils.isEmpty("")` takes the branch and `ObjectUtils.isEmpty(" ")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `ObjectUtils.isEmpty` on your own data, which input would need a different downstream action from the case returning `true`?
