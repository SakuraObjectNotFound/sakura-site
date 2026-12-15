---
title: "Testing ObjectUtils.isNotEmpty with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, ObjectUtils.isNotEmpty(\"\") returns false and ObjectUtils.isNotEmpty(\"ab\") returns true."
pubDate: 2026-09-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.isNotEmpty(\"\") 得到 false，ObjectUtils.isNotEmpty(\"ab\") 得到 true。"
---

`ObjectUtils.isNotEmpty("")` yields `false` and `ObjectUtils.isNotEmpty("ab")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run ObjectUtils.isNotEmpty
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
        show(ObjectUtils.isNotEmpty(""));
        show(ObjectUtils.isNotEmpty("ab"));
        show(ObjectUtils.isNotEmpty(new int[] {}));
        show(ObjectUtils.isNotEmpty("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[true]
```

The final line is an additional experiment. Changing `ObjectUtils.isNotEmpty("")` to `ObjectUtils.isNotEmpty("x")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ObjectUtils.isArray with contrasting Java inputs](/blog/java-api-objectutils-isarray/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

As an `if` condition, `ObjectUtils.isNotEmpty(" ")` takes the branch and `ObjectUtils.isNotEmpty("")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `ObjectUtils.isNotEmpty` on your own data, which input would need a different downstream action from the case returning `false`?
