---
title: "Testing ClassPathUtils.pathToPackage with contrasting Java inputs"
description: "Can two examples upend your first impression of a method name? In Apache Commons Lang 3.17.0, ClassPathUtils.pathToPackage(\"a\") returns a and ClassPathUtils.pathToPackage(\"a/b\") returns a.b."
pubDate: 2026-07-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两条样例，够不够戳破对方法名的第一印象？用 Apache Commons Lang 3.17.0 试一次，ClassPathUtils.pathToPackage(\"a\") 得到 a，ClassPathUtils.pathToPackage(\"a/b\") 得到 a.b。"
---

`ClassPathUtils.pathToPackage("a")` yields `a` and `ClassPathUtils.pathToPackage("a/b")` yields `a.b`. Run both calls again after upgrading the library and check the results against this pair.

## Run ClassPathUtils.pathToPackage
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ClassPathUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ClassPathUtils.pathToPackage("a"));
        show(ClassPathUtils.pathToPackage("a/b"));
        show(ClassPathUtils.pathToPackage("a/b/c"));
        show(ClassPathUtils.pathToPackage("ax"));
    }
}
```

## Read the return values line by line

```text
[a]
[a.b]
[a.b.c]
[ax]
```

The final line is an additional experiment. Changing `ClassPathUtils.pathToPackage("a")` to `ClassPathUtils.pathToPackage("ax")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · ClassPathUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ClassPathUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`ClassPathUtils.pathToPackage("a")` returns `"a"` of length 1. Compare `ClassPathUtils.pathToPackage("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `ClassPathUtils.pathToPackage` on your own data, which input would need a different downstream action from the case returning `a`?
