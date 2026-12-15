---
title: "Testing ClassPathUtils.packageToPath with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, ClassPathUtils.packageToPath(\"a\") returns a and ClassPathUtils.packageToPath(\"a.b\") returns a/b. Can two examples upend your first impression of a method name?"
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，ClassPathUtils.packageToPath(\"a\") 得到 a，ClassPathUtils.packageToPath(\"a.b\") 得到 a/b。两条样例，够不够戳破对方法名的第一印象？"
---

`ClassPathUtils.packageToPath("a")` yields `a` and `ClassPathUtils.packageToPath("a.b")` yields `a/b`. Run both calls again after upgrading the library and check the results against this pair.

## Run ClassPathUtils.packageToPath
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
        show(ClassPathUtils.packageToPath("a"));
        show(ClassPathUtils.packageToPath("a.b"));
        show(ClassPathUtils.packageToPath("a.b.c"));
        show(ClassPathUtils.packageToPath("ax"));
    }
}
```

## Read the return values line by line

```text
[a]
[a/b]
[a/b/c]
[ax]
```

The final line is an additional experiment. Changing `ClassPathUtils.packageToPath("a")` to `ClassPathUtils.packageToPath("ax")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · ClassPathUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ClassPathUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ClassPathUtils.pathToPackage with contrasting Java inputs](/blog/java-api-classpathutils-pathtopackage/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`ClassPathUtils.packageToPath("a")` returns `"a"` of length 1. Compare `ClassPathUtils.packageToPath("")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `ClassPathUtils.packageToPath` on your own data, which input would need a different downstream action from the case returning `a`?
