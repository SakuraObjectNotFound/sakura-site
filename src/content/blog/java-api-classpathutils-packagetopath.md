---
title: "Testing ClassPathUtils.packageToPath with contrasting Java inputs"
description: "Trace ClassPathUtils.packageToPath in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 ClassPathUtils.packageToPath 把 Java 包名映射为目录。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-11-25. First published on 2026-12-12.

Start with two calls. `ClassPathUtils.packageToPath("a")` yields `a` and `ClassPathUtils.packageToPath("a.b")` yields `a/b`. Keep the pair together when checking a library upgrade.

## Run ClassPathUtils.packageToPath
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `ClassPathUtils.packageToPath("a")` to `ClassPathUtils.packageToPath("ax")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · ClassPathUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ClassPathUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ClassPathUtils.pathToPackage with contrasting Java inputs](/blog/java-api-classpathutils-pathtopackage/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
Keep these calls and their expected values at the boundary that reads or writes the data. Replaying the same inputs after an upgrade identifies the step whose behaviour changed.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `a`?
